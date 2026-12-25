@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if %errorlevel% neq 0 (
  echo Node.js не найден.
  pause
  exit /b
)
echo Запуск OmniBard 2.0 для ПК и телефона (Wi-Fi)...
node server.mjs --lan
pause
