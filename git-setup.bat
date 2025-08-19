@echo off
echo 🚀 Setting up Git for Instagram Reel Title Generator...
echo.

echo 📁 Checking current directory...
cd /d "%~dp0"
echo ✅ Current directory: %CD%
echo.

echo 🔧 Initializing Git repository...
git init
if %errorlevel% neq 0 (
    echo ❌ Failed to initialize Git
    pause
    exit /b 1
)
echo ✅ Git repository initialized
echo.

echo 📝 Adding all files to Git...
git add .
if %errorlevel% neq 0 (
    echo ❌ Failed to add files
    pause
    exit /b 1
)
echo ✅ All files added to Git
echo.

echo 💾 Making initial commit...
git commit -m "Initial commit: AI-powered Instagram Reel Title Generator with OpenAI integration"
if %errorlevel% neq 0 (
    echo ❌ Failed to commit
    pause
    exit /b 1
)
echo ✅ Initial commit created
echo.

echo 🌟 Git setup complete!
echo.
echo 📋 Next steps:
echo 1. Create a new repository on GitHub
echo 2. Copy the repository URL
echo 3. Run: git remote add origin YOUR_REPO_URL
echo 4. Run: git push -u origin main
echo.
echo 🔑 Your OpenAI API key is safely ignored (.env file)
echo 📦 Dependencies are ignored (node_modules/)
echo.
echo Press any key to exit...
pause >nul
