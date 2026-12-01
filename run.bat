@echo off
cd /d "%~dp0"
title David Buyoya - Dynamic Portfolio & Admin Server
echo ========================================================
echo   Starting David Buyoya Dynamic Portfolio Server...
echo ========================================================
echo.
echo Local Website:    http://localhost:8000
echo Admin Dashboard:  http://localhost:8000/admin.html
echo Default Password: admin
echo.
echo Opening browser in 2 seconds...
start "" "http://localhost:8000"
python server.py
pause
