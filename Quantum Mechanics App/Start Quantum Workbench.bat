@echo off
title Quantum Workbench
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Opening the app directly instead - you'll be asked to pick the PDF once.
  start "" "%~dp0app\index.html"
  exit /b
)
node "%~dp0app\server.js"
