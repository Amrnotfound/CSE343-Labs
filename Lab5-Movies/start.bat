@echo off
rem Double-click this file to run the lab. Close the window to stop it.
cd /d "%~dp0"
if not exist node_modules call npm.cmd install
call npm.cmd run dev -- --open
pause
