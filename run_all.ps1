# Runs backend (Spring Boot) and frontend (Vite) and opens the app in the browser
param(
  [switch]$SkipInstall
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

# Start backend in new PowerShell window
Start-Process PowerShell -ArgumentList @(
  '-NoExit',
  '-Command',
  "Set-Location '$root/backend'; $env:JAVA_TOOL_OPTIONS='-Dfile.encoding=UTF-8'; mvn -DskipTests spring-boot:run"
) -WorkingDirectory "$root/backend" -WindowStyle Normal -Verb Open

Start-Sleep -Seconds 5

# Start frontend in new PowerShell window, install dependencies if missing
$frontendPath = Join-Path $root 'frontend'
if (-not $SkipInstall -and -not (Test-Path (Join-Path $frontendPath 'node_modules'))) {
  Write-Host 'Installing frontend dependencies...' -ForegroundColor Yellow
  Push-Location $frontendPath
  npm install
  Pop-Location
}
Start-Process PowerShell -ArgumentList @(
  '-NoExit',
  '-Command',
  "Set-Location '$root/frontend'; npm run dev"
) -WorkingDirectory "$root/frontend" -WindowStyle Normal -Verb Open

Start-Sleep -Seconds 8
Start-Process 'http://localhost:5173'
