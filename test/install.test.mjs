import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = fileURLToPath(new URL('../', import.meta.url));
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8'));
const temp = fs.realpathSync(os.tmpdir());

function fresh(t) {
  const home = fs.mkdtempSync(path.join(temp, 'creator-skills-test-'));
  const dest = path.join(home, '.agents', 'skills');
  const env = {...process.env, HOME: home, USERPROFILE: home, CODEX_HOME: path.join(home,'.codex'), CREATOR_SKILLS_TEST: '1'};
  const probe = spawnSync(process.execPath, ['-p', 'require("node:os").homedir()'], {env,encoding:'utf8'});
  assert.equal(probe.stdout.trim(), home, 'Test profile isolation failed');
  t.after(() => {
    if (path.dirname(home) !== temp || fs.realpathSync(home) !== home ||
        !path.basename(home).startsWith('creator-skills-test-')) throw Error('Unexpected temporary folder');
    fs.rmSync(home, { recursive: true, force: true });
  });
  const call = (args, dir=root) => spawnSync(process.execPath, [path.join(dir, 'install.mjs'), ...args], {env, cwd: home, encoding:'utf8'});
  return {home, dest, env, call};
}
const ok = result => assert.equal(result.status, 0, String(result.stderr || result.error || result.stdout));
function verifyCopies(dest, skills) {
  assert.deepEqual(fs.readdirSync(dest).sort(), skills.map(s=>s.name).sort());
  for (const s of skills) for (const [k,digest] of Object.entries(s.files)) {
    const data=fs.readFileSync(path.join(dest,s.name,k));
    assert.equal(createHash('sha256').update(data).digest('hex'), digest);
  }
}
test('catalog, notices, listing and preview do not install', t => {
  const {call, dest} = fresh(t);
  ok(call(['--check']));
  ok(call(['--list']));
  ok(call(['--all','--dry-run']));
  assert.ok(!fs.existsSync(dest));
});
test('all folders, every checksum and safe repeat', t => {
  const {call, dest} = fresh(t);
  ok(call(['--all']));
  verifyCopies(dest,catalog.skills);
  const local=path.join(dest, 'camera-systems', 'SKILL.md');
  fs.writeFileSync(local,'Personal draft');
  const repeat = call(['--all']);
  ok(repeat);
  assert.match(repeat.stdout,/Installed 0,/);
  assert.equal(fs.readFileSync(local,'utf8'),'Personal draft');
});
test('all groups work in projects with spaces and Unicode', t => {
  const {call, home, dest} = fresh(t);
  for (const g of new Set(catalog.skills.map(s => s.group))) {
    const project=path.join(home, 'Мій проєкт ' + g);
    fs.mkdirSync(project);
    ok(call([g,'--project',project]));
    verifyCopies(path.join(project,'.agents','skills'),catalog.skills.filter(s=>s.group===g));
  }
  assert.ok(!fs.existsSync(dest));
});
test('single skills include their listed dependencies',t=>{
  const {call,dest}=fresh(t);
  ok(call(['blender-game-optimization','blender-core']));
  verifyCopies(dest,catalog.skills.filter(s=>['blender-game-optimization','blender-core','blender-asset-qa'].includes(s.name)));
});
test('do not shadow existing personal or plugin skills',t=>{
  const {home,call,dest}=fresh(t);
  for (const f of ['.codex/skills/frontend-design','.gemini/config/skills/blender-core','.gemini/config/plugins/obsidian/skills/json-canvas']) {
    fs.mkdirSync(path.join(home,f), {recursive:true});
  }
  ok(call(['frontend-design','blender-core','json-canvas']));
  assert.ok(!fs.existsSync(dest));
});
test('invalid selectors and missing project paths fail before writes',t=>{
  const {home,call,dest}=fresh(t);
  for (const args of [['--all','../escape'],['design','missing'],['--project'],['--dry-run'],['games','--project',path.join(home,'missing')]]) {
    assert.equal(call(args).status,1);
  }
  assert.ok(!fs.existsSync(dest));
});
test('reject modified sources before installing any selected skills',t=>{
  const {home,call,dest}=fresh(t);
  const copy = path.join(home,'bad archive');
  fs.mkdirSync(copy);
  for (const f of ['catalog.json','install.mjs','skills/phaser-core','skills/camera-systems']) {
    fs.cpSync(path.join(root,f),path.join(copy,f),{recursive:true});
  }
  fs.appendFileSync(path.join(copy,'skills/camera-systems/SKILL.md'),'Edited');
  const result=call(['phaser-core','camera-systems'],copy);
  assert.equal(result.status,1);
  assert.match(result.stderr,/modified file/);
  assert.ok(!fs.existsSync(dest));
});
test('refuse a redirected installation root',t=>{
  const {home,call}=fresh(t);
  const elsewhere = path.join(home,'elsewhere');
  fs.mkdirSync(elsewhere);
  fs.symlinkSync(elsewhere,path.join(home,'.agents'),process.platform==='win32'?'junction':'dir');
  assert.equal(call(['games']).status,1);
  assert.deepEqual(fs.readdirSync(elsewhere),[]);
});
test('Windows launcher writes to the isolated home only', {skip: process.platform!=='win32'},t=>{
  const {env,dest}=fresh(t);
  ok(spawnSync(process.env.ComSpec,['/d','/c','Install-All.cmd'],{cwd:root,env,encoding:'utf8',windowsHide:true}));
  verifyCopies(dest,catalog.skills);
});
