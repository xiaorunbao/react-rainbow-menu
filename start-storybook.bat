@echo off
echo Starting Storybook...
echo.
echo If you see errors about environment variables, please run this script in CMD instead of PowerShell
echo.

call npm install
if errorlevel 1 (
    echo Failed to install dependencies
    pause
    exit /b 1
)

call npx storybook dev -p 6006
pause