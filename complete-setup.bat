@echo off
echo 🚀 Complete Setup: Instagram Reel Title Generator to GitHub...
echo.

echo 📁 Checking current directory...
cd /d "%~dp0"
echo ✅ Current directory: %CD%
echo.

echo 🔧 Initializing Git repository...
git init
if %errorlevel% neq 0 (
    echo ❌ Failed to initialize Git. Make sure Git is installed.
    echo Download Git from: https://git-scm.com/downloads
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
    echo ❌ Failed to commit. Git user not configured.
    echo.
    echo 🔧 Setting up Git user configuration...
    set /p gitname="Enter your Git username (e.g., ArjunanArul): "
    set /p gitemail="Enter your Git email: "
    git config user.name "%gitname%"
    git config user.email "%gitemail%"
    echo.
    echo 💾 Retrying commit...
    git commit -m "Initial commit: AI-powered Instagram Reel Title Generator with OpenAI integration"
    if %errorlevel% neq 0 (
        echo ❌ Still failed to commit
        pause
        exit /b 1
    )
)
echo ✅ Initial commit created
echo.

echo 🌐 Adding GitHub remote origin...
git remote add origin https://github.com/ArjunanArul/instagram-reel-generator.git
if %errorlevel% neq 0 (
    echo ⚠️ Remote already exists, updating...
    git remote set-url origin https://github.com/ArjunanArul/instagram-reel-generator.git
)
echo ✅ GitHub remote configured
echo.

echo 🌿 Setting branch to main...
git branch -M main
echo ✅ Branch set to main
echo.

echo 🚀 Pushing to GitHub...
git push -u origin main
if %errorlevel% neq 0 (
    echo ❌ Failed to push to GitHub
    echo.
    echo 📋 Possible issues:
    echo 1. Check your internet connection
    echo 2. Verify the repository exists at: https://github.com/ArjunanArul/instagram-reel-generator
    echo 3. Make sure you have access to the repository
    echo.
    echo 🔧 You can try manually:
    echo git push -u origin main
    pause
    exit /b 1
)
echo ✅ Successfully pushed to GitHub!
echo.

echo 🎉 Setup Complete!
echo.
echo 🌟 Your project is now live at:
echo https://github.com/ArjunanArul/instagram-reel-generator
echo.
echo 🔑 Your OpenAI API key is safely ignored (.env file)
echo 📦 Dependencies are ignored (node_modules/)
echo.
echo 🚀 Next steps:
echo 1. Visit your GitHub repository
echo 2. Share it on social media
echo 3. Start using your AI-powered app!
echo.
echo Press any key to exit...
pause >nul
