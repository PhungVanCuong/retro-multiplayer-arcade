@echo off
chcp 65001 >nul
setlocal
title Retro Multiplayer Arcade

cd /d "%~dp0dautri-clone"
if errorlevel 1 (
  echo [LOI] Khong tim thay thu muc dautri-clone.
  pause
  exit /b 1
)

call :run
exit /b %ERRORLEVEL%

:run
where node >nul 2>nul
if errorlevel 1 (
  echo [LOI] May chua cai Node.js. Vui long cai Node.js v20+ tai https://nodejs.org/
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo [SETUP] Dang cai dat thu vien lan dau...
  call npm install
  if errorlevel 1 (
    echo [LOI] npm install that bai.
    pause
    exit /b 1
  )
)

if not exist "client\dist\index.html" (
  echo [BUILD] Dang build giao dien lan dau...
  call npm run build
  if errorlevel 1 (
    echo [LOI] npm run build that bai.
    pause
    exit /b 1
  )
)

set "OPEN_BROWSER=1"
echo ======================================================
echo   Retro Multiplayer Arcade - Local Server
echo   Nhan Ctrl+C hoac tat cua so/terminal VS Code de dung
echo ======================================================
echo.

node server/src/index.js
exit /b %ERRORLEVEL%
