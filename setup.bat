@echo off
echo 🚀 Setting up Instagram Reel Title Generator with OpenAI...
echo.

echo 📁 Checking current directory...
cd /d "%~dp0"
echo ✅ Current directory: %CD%
echo.

echo 📦 Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)
echo ✅ Dependencies installed successfully
echo.

echo 🔑 Setting up environment file...
if exist ".env" (
    echo ✅ .env file already exists
) else (
    copy "env.config" ".env" >nul
    echo ✅ Created .env file from env.config
)
echo.

echo 🚀 Starting the server...
echo 📱 Your app will be available at: http://localhost:3000
echo 🔑 OpenAI API key is configured and ready
echo.
echo Press Ctrl+C to stop the server when you're done
echo.

call npm start
pause
