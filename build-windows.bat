@echo off
cd /d "%~dp0"
call npm install
call npm run dist:win
echo.
echo Done. Your installer is in the dist folder.
pause
