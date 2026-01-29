@echo off
echo ====================================
echo   KIUMA 2026 - Git Repository Setup
echo ====================================
echo.
echo This script will set up Git repository for Kiuma2026
echo and prepare it for GitHub upload.
echo.

pause
echo.
echo Step 1: Navigate to Kiuma2026 directory
cd /d "e:\ALL WEBSITES\xaa\htdocs\kimu-mob-html\Kiuma2026"

echo.
echo Step 2: Initialize Git repository
echo Initializing Git repository...
git init

echo.
echo Step 3: Add remote repository
echo Adding remote repository...
git remote add origin https://github.com/https://github.com/okulloabdulsalam-eng/kiuma_2025.git

echo.
echo Step 4: Set up main branch
echo Setting up main branch...
git branch -M main

echo.
echo Step 5: Add all files to Git
echo Adding Kiuma2026 files to Git...
git add .

echo.
echo Step 6: Initial commit
echo Creating initial commit...
git commit -m "🚀 KIUMA 2026 - Initial commit - Mobile-First Islamic Association Website

📱 Mobile-First Features:
• 19 Complete HTML pages
• Mobile-first design (360px-2026)
• Touch-optimized interface
• Islamic content preserved and enhanced
• PWA-ready implementation
• Production-ready codebase"

echo.
echo ====================================
echo   ✅ Git Repository Ready!
echo ====================================
echo.
echo Next: Run upload-to-github.bat to upload to GitHub
echo.

pause
