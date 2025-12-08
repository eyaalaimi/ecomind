# Maven Setup Guide for Windows

## Quick Maven Installation

If Maven is not installed or not in your PATH, follow these steps:

### Option 1: Install Maven via Chocolatey (Recommended)

1. **Install Chocolatey** (if not already installed):
   - Open PowerShell as Administrator
   - Run:
   ```powershell
   Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
   ```

2. **Install Maven**:
   ```powershell
   choco install maven -y
   ```

3. **Verify Installation**:
   ```powershell
   mvn --version
   ```

### Option 2: Manual Installation

1. **Download Maven**:
   - Go to: https://maven.apache.org/download.cgi
   - Download `apache-maven-3.9.x-bin.zip`

2. **Extract**:
   - Extract to `C:\Program Files\Apache\maven`

3. **Set Environment Variables**:
   - Open System Properties → Advanced → Environment Variables
   - Add to System Variables:
     - Variable: `MAVEN_HOME`
     - Value: `C:\Program Files\Apache\maven`
   - Edit `Path` variable, add:
     - `%MAVEN_HOME%\bin`

4. **Verify**:
   - Open new PowerShell/CMD
   - Run: `mvn --version`

### Option 3: Use Maven Wrapper (No Installation Needed)

If you don't want to install Maven globally, use the Maven Wrapper:

1. **Generate Wrapper** (one-time setup):
   ```powershell
   cd backend
   # If you have Maven installed anywhere:
   mvn wrapper:wrapper
   ```

2. **Use Wrapper** (instead of `mvn`):
   ```powershell
   # Windows
   .\mvnw.cmd clean install
   .\mvnw.cmd spring-boot:run
   
   # PowerShell
   ./mvnw clean install
   ./mvnw spring-boot:run
   ```

## Building the Herotopia Backend

Once Maven is set up:

```powershell
cd c:\Users\eyaal\Desktop\herotopia\backend
mvn clean install
```

This will:
- Download all dependencies (first time only)
- Compile all Java files
- Run tests
- Package the application

## Running the Backend

```powershell
mvn spring-boot:run
```

Or run the JAR directly:
```powershell
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

## Troubleshooting

### "mvn is not recognized"
- Maven is not in PATH
- Restart your terminal after installation
- Use full path: `C:\Program Files\Apache\maven\bin\mvn`

### "JAVA_HOME not set"
1. Find Java installation:
   ```powershell
   where java
   ```
2. Set JAVA_HOME:
   - Add System Variable: `JAVA_HOME` = `C:\Program Files\Java\jdk-17`
   - Add to Path: `%JAVA_HOME%\bin`

### Port 8080 already in use
```powershell
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace PID)
taskkill /PID <PID> /F
```

## Quick Commands Reference

```powershell
# Clean build
mvn clean install

# Skip tests
mvn clean install -DskipTests

# Run application
mvn spring-boot:run

# Package only
mvn package

# Check for updates
mvn versions:display-dependency-updates
```

## IDE Integration

### IntelliJ IDEA
- File → Open → Select `backend/pom.xml`
- IntelliJ will auto-detect Maven project
- Wait for dependency download
- Run using the green play button

### VS Code
- Install "Extension Pack for Java"
- Install "Spring Boot Extension Pack"
- Open backend folder
- VS Code will auto-detect Maven

### Eclipse
- File → Import → Maven → Existing Maven Projects
- Select backend folder
- Eclipse will import and build

## Success Indicators

You'll know Maven is working when:
- ✅ `mvn --version` shows Maven version
- ✅ `mvn clean install` completes without errors
- ✅ Dependencies are downloaded to `~/.m2/repository`
- ✅ `target/` folder is created with compiled classes
- ✅ Backend starts with "Started HerotopiaApplication"

---

**After Maven setup, return to QUICKSTART.md to continue!**
