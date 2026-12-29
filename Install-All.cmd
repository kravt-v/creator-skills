@echo off
setlocal
where.exe node.exe >nul 2>nul
if errorlevel 1 (
  echo This installer needs Node.js 22 or later. Get it from https://nodejs.org/
  if not defined CREATOR_SKILLS_TEST pause
  exit /b 1
)
node.exe "%~dp0install.mjs" --all
set "result=%errorlevel%"
if not defined CREATOR_SKILLS_TEST pause
exit /b %result%
