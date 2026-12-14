@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required. Install Node.js LTS or run the Python alternative in README.md.
  pause
  exit /b 1
)
start "Siraj local server" cmd /k node serve-preview.mjs
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:4173"
