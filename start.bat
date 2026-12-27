@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Get it from https://nodejs.org and run this again. & pause & exit /b 1)
if not exist node_modules\next (echo Installing, this happens once... & call npm install || (pause & exit /b 1))
start "" cmd /c "timeout /t 6 >nul & start http://localhost:3000"
call npm run dev
pause
