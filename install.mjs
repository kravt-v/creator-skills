import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8'));
const index = new Map(catalog.skills.map(s => [s.name, s]));
const info = file => fs.lstatSync(file, { throwIfNoEntry: false });
const sha = data => createHash('sha256').update(data).digest('hex');
const help = [
  'Creator Skills | Codex + Antigravity',
  'node install.mjs --list',
  'node install.mjs --check',
  'node install.mjs --all [--dry-run]',
  'node install.mjs games diagrams [--project <existing folder>]',
  'node install.mjs camera-systems [--dry-run]',
  'Choose groups, names or both. Existing folders are never replaced.'
].join('\n');

function checkFolder(dir, expected) {
  if (!info(dir)?.isDirectory()) throw Error('Expected a real directory at ' + dir);
  const seen = new Set();
  function visit(base, prefix) {
    for (const entry of fs.readdirSync(base, { withFileTypes: true })) {
      const file = path.join(base, entry.name);
      const key = prefix + entry.name;
      if (entry.isDirectory()) { visit(file, key + '/'); continue; }
      if (!entry.isFile() || !Object.hasOwn(expected, key) ||
          sha(fs.readFileSync(file)) !== expected[key]) {
        throw Error('Unexpected or modified file ' + file);
      }
      seen.add(key);
    }
  }
  visit(dir, '');
  for (const key of Object.keys(expected)) {
    if (!seen.has(key)) throw Error('Missing file ' + path.join(dir, key));
  }
}

function verify(skill) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(skill.name)) throw Error('Invalid skill name');
  const folder = path.join(root, 'skills', skill.name);
  checkFolder(folder, skill.files);
  const raw = fs.readFileSync(path.join(folder, 'SKILL.md'), 'utf8');
  const meta = raw.split(/^---\s*$/m)[1] || '';
  if (meta.match(/^name: +([^\s]+)\s*$/m)?.[1] !== skill.name || !/^description: +\S/m.test(meta)) {
    throw Error('Invalid front matter in ' + skill.name);
  }
  return folder;
}

function run(args) {
  if (!args.length || args.includes('--help')) return console.log(help);
  const groups = [...new Set(catalog.skills.map(s => s.group))];
  if (args.length === 1 && args[0] === '--list') {
    for (const group of groups) {
      console.log('\n' + group.toUpperCase());
      for (const s of catalog.skills.filter(item => item.group === group)) {
        console.log('  ' + s.name.padEnd(30) + s.task);
      }
    }
    return;
  }
  if (index.size !== catalog.skills.length || !index.size) throw Error('Empty or duplicate catalog');
  if (args.length === 1 && args[0] === '--check') {
    for (const s of index.values()) {
      verify(s);
      for (const name of s.requires) if (!index.has(name)) throw Error('Missing dependency ' + name);
    }
    checkFolder(path.join(root, 'licenses'), catalog.licenses);
    console.log('Verified ' + index.size + ' skill folders and upstream licenses.');
    return;
  }
  const names = new Set();
  let project, preview = false;
  function add(name) {
    if (names.has(name)) return;
    if (!index.has(name)) throw Error('Unknown skill or group ' + name + '. Try --list.');
    names.add(name);
    for (const dep of index.get(name).requires) add(dep);
  }
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--dry-run') { preview = true; continue; }
    if (arg === '--project') {
      const dest = args[++i];
      if (project || !dest || dest.startsWith('--') || !info(dest)?.isDirectory()) {
        throw Error('Use --project with one existing directory.');
      }
      project = path.resolve(dest);
      continue;
    }
    if (arg === '--all' || groups.includes(arg)) {
      for (const s of index.values()) if (arg === '--all' || arg === s.group) add(s.name);
    } else add(arg);
  }
  if (!names.size) throw Error('Choose a group, a skill or --all.');
  const home = os.homedir();
  const base = project || home;
  const dest = path.join(base, '.agents', 'skills');
  for (const dir of [path.dirname(dest), dest]) {
    const st = info(dir);
    if (st && !st.isDirectory()) throw Error('Refusing to follow a link or file at ' + dir);
  }
  const other = project ? [] : [
    path.join(process.env.CODEX_HOME || path.join(home, '.codex'), 'skills'),
    path.join(home, '.gemini', 'config', 'skills'),
    path.join(home, '.gemini', 'antigravity', 'skills'),
    path.join(home, '.gemini', 'config', 'plugins', 'obsidian', 'skills')
  ];
  const pending = [];
  console.log((preview ? 'Preview' : 'Destination') + ' | ' + dest);
  for (const s of index.values()) {
    if (!names.has(s.name)) continue;
    const source = verify(s);
    const conflict = [dest, ...other].map(p => path.join(p, s.name)).find(p => info(p));
    if (conflict) { console.log('SKIP    ' + conflict); continue; }
    pending.push({s, source});
  }
  if (preview) {
    for (const {s} of pending) console.log('WOULD ADD  ' + s.name);
  } else if (pending.length) {
    fs.mkdirSync(dest, {recursive: true});
    for (const {s, source} of pending) {
      const target = path.join(dest, s.name);
      fs.mkdirSync(target); // Exclusive. Never merge with a pre-existing directory.
      // Keep the entry point last so an interrupted copy is not auto-discovered.
      const keys = Object.keys(s.files).filter(k => k !== 'SKILL.md').concat('SKILL.md');
      for (const key of keys) {
        const file = path.join(target, key);
        fs.mkdirSync(path.dirname(file), {recursive: true});
        fs.copyFileSync(path.join(source, key), file, fs.constants.COPYFILE_EXCL);
      }
      checkFolder(target, s.files);
      console.log('ADDED   ' + s.name);
    }
  }
  console.log((preview ? 'Planned ' : 'Installed ') + pending.length + ', skipped ' + (names.size - pending.length) + '.');
  if (!preview && pending.length) console.log('Open a new session in your agent to try the skills.');
}

try { run(process.argv.slice(2)); }
catch (error) { console.error(error.message); process.exitCode = 1; }
