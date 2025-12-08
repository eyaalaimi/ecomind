@echo off
setlocal enabledelayedexpansion

REM Project root from the script location
set "ROOT=%~dp0"

REM Start backend (Spring Boot via Maven) in a new terminal
start "Herotopia Backend" cmd /k "cd /d "%ROOT%backend" && set JAVA_TOOL_OPTIONS=-Dfile.encoding=UTF-8 && mvn -DskipTests spring-boot:run"

REM Give the backend a moment to initialize
timeout /t 5 /nobreak >nul

REM Start frontend (Vite + React) in a new terminal. Install deps if missing.
start "Herotopia Frontend" cmd /k "cd /d "%ROOT%frontend" && if not exist node_modules (echo Installing frontend dependencies... && npm install) && npm run dev"

REM Wait a bit and open the frontend in the default browser
timeout /t 8 /nobreak >nul
start "" http://localhost:5173

endlocal
