@echo off
echo ========================================
echo   ML VMD AI - Backend Server
echo ========================================
echo.
echo Starting Flask backend on port 5000...
echo.
cd /d "%~dp0"
python app.py
pause
