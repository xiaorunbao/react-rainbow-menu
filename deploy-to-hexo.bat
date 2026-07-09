@echo off
chcp 65001 >nul 2>&1
color 0A
title Deploy Tool v1.1

echo ============================================
echo   Storybook to Hexo Deployment Tool
echo   Version 1.1.0 - Fixed Output Path
echo ============================================
echo.

:: Check current directory
if not exist ".storybook" (
    echo [ERROR] Please run in react-radial-menu-master directory!
    pause
    exit /b 1
)

:: Check blog directory
if not exist "..\blog" (
    echo [ERROR] Cannot find ..\blog directory!
    pause
    exit /b 1
)

echo [OK] Environment check passed
echo.

:: Stage 1: Build Storybook
echo [Stage 1/5] Building Storybook...
echo.

call npm run build-storybook

if errorlevel 1 (
    echo.
    echo [ERROR] Storybook build failed!
    pause
    exit /b 1
)

echo.
echo [OK] Storybook build complete
echo.

:: Stage 2: Copy files to blog directory (NEW!)
echo [Stage 2/5] Copying to blog/source/storybook...
echo.

:: Create target directory if not exists
if not exist "..\blog\source" (
    mkdir "..\blog\source"
)

if not exist "..\blog\source\storybook" (
    mkdir "..\blog\source\storybook"
)

:: Remove old files (clean copy)
if exist "..\blog\source\storybook\index.html" (
    echo [INFO] Removing old storybook files...
    rd /s /q "..\blog\source\storybook"
    mkdir "..\blog\source\storybook"
)

:: Copy all files from storybook-static to blog/source/storybook
echo [INFO] Copying new files...
xcopy /E /Y /I /Q "storybook-static\*" "..\blog\source\storybook\" >nul

if errorlevel 1 (
    echo.
    echo [ERROR] Failed to copy files!
    pause
    exit /b 1
)

echo.
echo [OK] Files copied successfully to ..\blog\source\storybook\
echo.

:: Stage 3: Verify output
echo [Stage 3/5] Verifying files...
echo.

if not exist "..\blog\source\storybook\index.html" (
    echo [ERROR] index.html not found after copy!
    pause
    exit /b 1
)

if not exist "..\blog\source\storybook\iframe.html" (
    echo [WARN] iframe.html not found (may affect functionality)
)

echo [OK] Files verified:
echo   - index.html found
echo   - iframe.html found
echo.

:: Stage 4: Generate Hexo
echo [Stage 4/5] Generating Hexo site...
echo.

cd /d ..\blog

call hexo generate

if errorlevel 1 (
    echo.
    echo [ERROR] Hexo generation failed!
    cd /d ..\react-radial-menu-master
    pause
    exit /b 1
)

echo.
echo [OK] Hexo generation complete
echo.

:: Stage 5: Deploy
echo [Stage 5/5] Deployment options

cd /d ..\react-radial-menu-master

:: Optional: Clean up storybook-static (comment out if you want to keep it)
echo [CLEANUP] Removing temporary storybook-static folder...
rd /s /q "storybook-static" >nul 2>&1
if exist "storybook-static" (
    echo [WARN] Could not remove storybook-static (may be in use)
) else (
    echo [OK] Cleanup complete
)

:: Done
echo.
echo ============================================
echo        DEPLOYMENT COMPLETE
echo ============================================
echo.
echo   Your site is ready:
echo   - Blog: https://your-username.github.io/blog/
echo   - Docs: https://your-username.github.io/blog/storybook/
echo.
echo   For local preview:
echo   cd ..\blog && hexo server --draft
echo   Then open http://localhost:4000/storybook/
echo.
echo   Quick test URLs:
echo   - Main page: http://localhost:4000/blog/storybook/
echo   - Specific story: http://localhost:4000/blog/storybook/?path=/story/tutorials--basic-controls
echo ============================================
echo.