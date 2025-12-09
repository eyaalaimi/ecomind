# PowerShell script to create MySQL database
# Make sure MySQL is in your PATH or update the path below

$mysqlPath = "mysql"  # Try default first
$username = "root"
$password = "root"
$database = "herotopia"

# Try to find MySQL in common locations
$commonPaths = @(
    "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe",
    "C:\Program Files\MySQL\MySQL Server 8.1\bin\mysql.exe",
    "C:\xampp\mysql\bin\mysql.exe",
    "C:\wamp64\bin\mysql\mysql8.0.xx\bin\mysql.exe"
)

foreach ($path in $commonPaths) {
    if (Test-Path $path) {
        $mysqlPath = $path
        Write-Host "Found MySQL at: $path" -ForegroundColor Green
        break
    }
}

Write-Host "Creating database '$database'..." -ForegroundColor Yellow

# Create database
& $mysqlPath -u $username -p$password -e "CREATE DATABASE IF NOT EXISTS $database;"

if ($LASTEXITCODE -eq 0) {
    Write-Host "Database '$database' created successfully!" -ForegroundColor Green
    
    # Run schema
    Write-Host "Running schema.sql..." -ForegroundColor Yellow
    & $mysqlPath -u $username -p$password $database -e "source database/schema.sql"
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Schema loaded successfully!" -ForegroundColor Green
    } else {
        Write-Host "Error loading schema. Please run manually:" -ForegroundColor Red
        Write-Host "mysql -u root -proot herotopia < database/schema.sql" -ForegroundColor Yellow
    }
} else {
    Write-Host "Error creating database. Please check:" -ForegroundColor Red
    Write-Host "1. MySQL is running" -ForegroundColor Yellow
    Write-Host "2. Username and password are correct" -ForegroundColor Yellow
    Write-Host "3. MySQL is in your PATH or update the path in this script" -ForegroundColor Yellow
}

