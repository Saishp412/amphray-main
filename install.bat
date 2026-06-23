@echo off
echo Installing frontend dependencies...
cd frontend
call npm install
echo.
echo Installing backend dependencies...
cd ..\backend
call npm install
echo.
echo Installation complete!
echo.
echo To start the servers:
echo 1. Backend: cd backend && npm run dev
echo 2. Frontend: cd frontend && npm run dev
pause
