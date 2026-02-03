@echo off
echo ========================================
echo ExpertFinder - Quick Start Setup
echo ========================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
npm --version
echo.

if not exist "package.json" (
    echo [ERROR] package.json not found!
    echo Make sure you're in the correct directory.
    pause
    exit /b 1
)

echo Installing dependencies...
call npm install

if %errorlevel% neq 0 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo [OK] Dependencies installed successfully!
echo.
echo ========================================
echo Starting the server...
echo ========================================
echo.
echo Your application will be available at:
echo http://localhost:3000
echo.
echo Default login credentials:
echo Username: adminfarda
echo Password: tehranprague
echo.
echo Press Ctrl+C to stop the server
echo.

call npm start
pause
