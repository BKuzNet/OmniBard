@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if %errorlevel% neq 0 (
  echo Node.js не найден. Открываю OmniBard.html напрямую в автономном режиме...
  start "" "%~dp0OmniBard.html"
  exit /b
)
echo Запуск OmniBard 2.0 (полный режим Web Audio API)...
node server.mjs
pause
