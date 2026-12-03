@echo off
title LIVING TOMORROW - localhost:3000
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Node.js is not installed. Download the LTS version from https://nodejs.org , install it, then run this file again.
  echo.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing dependencies - first run only...
  call npm install
)
echo Starting LIVING TOMORROW on http://localhost:3000 ...
call npm run dev
pause
