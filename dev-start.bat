@echo off
echo ========================================
echo ProcessPilot Development Environment
echo ========================================
echo.

echo Cleaning cache and build directories...
rmdir /s /q .next build 2>nul

echo Starting development server...
echo Access your app at http://localhost:3000
echo.
pnpm run dev