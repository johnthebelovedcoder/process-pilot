@echo off
echo =================================
echo ProcessPilot Clean Restart Script
echo =================================
echo.

echo Stopping any running processes...
taskkill /f /im node.exe 2>nul

echo Cleaning cache and build directories...
rmdir /s /q .next build node_modules 2>nul

echo Clearing pnpm store...
pnpm store prune

echo Reinstalling dependencies...
pnpm install

echo Starting development server...
pnpm run dev