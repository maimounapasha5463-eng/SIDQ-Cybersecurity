@echo off
cd /d "%~dp0"
echo Starting SIDQ website at http://localhost:3000 ...
node server.js
if errorlevel 1 (
 echo.
 echo Could not start the SIDQ website. Check that Node.js 18+ is installed.
)
pause
