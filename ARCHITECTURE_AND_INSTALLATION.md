# 🏗️ Architecture & Installation Guide

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     Money Tracker Pro                           │
└─────────────────────────────────────────────────────────────────┘
         │
         ├──── Frontend Layer (HTML/CSS/JS)
         │     ├── UI Components
         │     ├── LocalStorage (Primary)
         │     └── Browser APIs
         │
         └──── Backend Layer (Optional - Java/Spring)
               ├── REST API
               ├── Spring Boot Server
               └── H2 Database
```

---

## Frontend Architecture

```
┌─────────────────────────────────┐
│    index.html                   │
│  (UI Structure - 700 lines)     │
├─────────────────────────────────┤
│  • Header & Navigation           │
│  • Dashboard Tab                 │
│  • Transactions Tab              │
│  • Add Entry Form                │
│  • Monthly Report                │
│  • Footer                        │
└─────────────────────────────────┘
           ↓
┌─────────────────────────────────┐
│    styles.css                   │
│ (Styling - 1000 lines)          │
├─────────────────────────────────┤
│  • CSS Variables                 │
│  • Responsive Grids              │
│  • Animations                    │
│  • Color Schemes                 │
│  • Media Queries                 │
└─────────────────────────────────┘
           ↓
┌─────────────────────────────────┐
│    script.js                    │
│ (Logic - 500 lines)             │
├─────────────────────────────────┤
│  • MoneyTracker Class            │
│  • Data Management               │
│  • Event Handlers                │
│  • Chart Rendering               │
│  • Data Persistence              │
└─────────────────────────────────┘
           ↓
┌─────────────────────────────────┐
│    Browser Storage              │
│   (LocalStorage API)            │
├─────────────────────────────────┤
│  • Transactions JSON             │
│  • Auto-persist                  │
│  • 5-10MB limit                  │
└─────────────────────────────────┘
```

---

## Backend Architecture (Optional)

```
┌─────────────────────────────────────────────────────┐
│         Spring Boot Application                     │
│        (MoneyTrackerApplication.java)               │
│  Port: 8080 | CORS Enabled                          │
└─────────────────────────────────────────────────────┘
         │
         ├──────────────────────────────────────────────┐
         │                                              │
    ┌────▼──────┐                          ┌───────────▼────┐
    │ Controller │                         │   Service       │
    │  Layer     │                         │   Layer         │
    │            │                         │                 │
    │ Transaction│                         │ Transaction     │
    │ Controller │                         │ Service         │
    │            │                         │                 │
    │ /api/v1/** │                         │ Business Logic  │
    └────┬──────┘                          └───────────┬────┘
         │                                              │
         └──────────────────┬───────────────────────────┘
                            │
                     ┌──────▼──────┐
                     │ Repository   │
                     │   Layer      │
                     │              │
                     │ Transaction  │
                     │ Repository   │
                     │              │
                     │ JPA/Hibernate│
                     └──────┬───────┘
                            │
                     ┌──────▼──────┐
                     │  Database    │
                     │   Layer      │
                     │              │
                     │ H2 Database  │
                     │ (In-Memory)  │
                     │              │
                     │ Tables:      │
                     │ transactions │
                     └──────────────┘
```

---

## Data Flow

### Frontend Data Flow
```
User Input
    ↓
Event Handler
    ↓
Validate Input
    ↓
Process Data
    ↓
Update State
    ↓
Save to LocalStorage
    ↓
Update UI
    ↓
Show Notification
```

### Backend Data Flow
```
HTTP Request (JSON)
    ↓
Controller Route Match
    ↓
DTO Conversion
    ↓
Service Processing
    ↓
Repository Query
    ↓
Database Operation
    ↓
Entity to DTO Conversion
    ↓
HTTP Response (JSON)
```

---

## Installation Guide

### Prerequisites

#### For Frontend Only (Recommended Start)
- Web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for Chart.js CDN)

#### For Full Stack
- **Java Development Kit (JDK) 17+**
  ```bash
  # Check Java version
  java -version
  ```

- **Apache Maven 3.6+**
  ```bash
  # Check Maven version
  mvn -version
  ```

- **Git** (optional, for version control)

---

## Installation Steps

### Step 1: Clone or Download

**Option A: Clone from Git**
```bash
git clone <repository-url>
cd Money_Tracker
```

**Option B: Download ZIP**
1. Download Money_Tracker.zip
2. Extract to preferred location
3. Navigate to Money_Tracker folder

---

### Step 2a: Frontend-Only Setup

**Simplest Method - Direct Browser**
```
1. Navigate to: Money_Tracker/frontend/
2. Right-click index.html
3. Select "Open with" → Your browser
4. Done! Application loads immediately
```

**Alternative - Using Python Server** (for CORS locally)
```bash
# Navigate to frontend folder
cd Money_Tracker/frontend

# Python 3.x
python -m http.server 8000

# Python 2.x
python -m SimpleHTTPServer 8000

# Access: http://localhost:8000
```

**Alternative - Using Node.js**
```bash
# Install http-server globally
npm install -g http-server

# Navigate to frontend folder
cd Money_Tracker/frontend

# Start server
http-server

# Access: http://localhost:8080
```

---

### Step 2b: Full Stack Setup (With Backend)

#### Build Backend
```bash
# Navigate to backend folder
cd Money_Tracker/backend

# Clean and build
mvn clean install

# This will:
# - Download dependencies (first time only)
# - Compile Java source code
# - Run tests
# - Create JAR file
```

Expected output:
```
[INFO] BUILD SUCCESS
[INFO] Total time:  XX.XXX s
[INFO] Finished at...
```

#### Run Backend Server
```bash
# Method 1: Using Maven
mvn spring-boot:run

# Method 2: Using Java directly (after build)
java -jar target/money-tracker-api-1.0.0.jar

# Method 3: IDE Integration
# In IntelliJ/Eclipse: Right-click → Run
```

Expected output:
```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_|\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::        (vX.X.X)

2026-02-06 10:00:00.000  INFO ... MoneyTrackerApplication : 
  Starting MoneyTrackerApplication
...
2026-02-06 10:00:02.000  INFO ... o.s.b.w.e.t.TomcatWebServer : 
  Tomcat started on port(s): 8080 (http)
```

#### Access Backend Services

**API Base URL**: `http://localhost:8080`

**Useful URLs**:
- Health Check: `http://localhost:8080/api/v1/transactions/health`
- H2 Console: `http://localhost:8080/h2-console`
- Swagger/APIs: Check TransactionController.java

#### Open Frontend
1. Navigate to `Money_Tracker/frontend/`
2. Open `index.html` in browser
3. Backend API will be used for data storage

---

## Project Configuration

### Frontend Configuration

**No configuration needed!** All settings are hardcoded optimally:
- Chart.js loaded from CDN
- LocalStorage enabled by default
- All features enabled

**To customize**:
- Edit `index.html` for form fields
- Edit `styles.css` for colors/styling
- Edit `script.js` for behavior

### Backend Configuration

**File**: `backend/src/main/resources/application.properties`

**Key Settings**:
```properties
# Port
server.port=8080

# Database
spring.jpa.hibernate.ddl-auto=create-drop

# Logging
logging.level.com.moneytracker=DEBUG
```

**To Change Port**:
```properties
server.port=9090  # Change from 8080 to 9090
```

**To Persist Database**:
```properties
# Change from create-drop to update
spring.jpa.hibernate.ddl-auto=update

# Add to use file-based database
spring.datasource.url=jdbc:h2:file:./data/moneytracker
```

---

## IDE Setup

### IntelliJ IDEA

1. **Open Project**:
   - File → Open
   - Select Money_Tracker folder
   - Select "Open"

2. **Configure JDK**:
   - File → Project Structure
   - SDK → Download JDK 17

3. **Run Backend**:
   - Right-click `MoneyTrackerApplication.java`
   - Select "Run MoneyTrackerApplication"

4. **Open Frontend**:
   - Right-click `index.html`
   - Select "Open in Browser"

### VS Code

1. **Extensions**:
   - Extension Pack for Java
   - Debugger for Java
   - Live Server (for frontend)

2. **Build**:
   - Open Terminal
   - Run: `mvn clean install`

3. **Debug**:
   - Create `.vscode/launch.json`
   - Configure Java Debug Server

### Eclipse

1. **Import Project**:
   - File → Import
   - Maven → Existing Maven Projects
   - Select backend folder

2. **Run**:
   - Right-click project
   - Run As → Maven Build
   - Goal: `spring-boot:run`

---

## Verification

### Frontend Verification

**Test Checklist**:
- [ ] Page loads successfully
- [ ] Dashboard displays
- [ ] Can click navigation tabs
- [ ] Can fill and submit forms
- [ ] Data persists after refresh
- [ ] Charts render correctly

**Browser Console Check**:
- Press F12
- Go to Console tab
- Should see no red errors
- Should see "app initialized" or similar

### Backend Verification

**API Health Check**:
```bash
# Windows
curl http://localhost:8080/api/v1/transactions/health

# macOS/Linux
curl http://localhost:8080/api/v1/transactions/health
```

Expected response:
```json
{
  "status": "UP",
  "message": "Money Tracker API is running"
}
```

**Database Access**:
1. Navigate to `http://localhost:8080/h2-console`
2. Connection URL: `jdbc:h2:mem:moneytracker`
3. Username: `sa`
4. Password: (leave empty)
5. Click "Connect"

---

## Troubleshooting Installation

### Frontend Issues

| Problem | Solution |
|---------|----------|
| Page doesn't load | Check file path, ensure index.html exists |
| Styles not applying | Clear browser cache (Ctrl+Shift+Del) |
| Charts not showing | Check internet (CDN connection) |
| Data not saving | Check localStorage settings in browser |
| Forms not working | Check console (F12) for JS errors |

### Backend Issues

| Problem | Solution |
|---------|----------|
| Maven not found | Add Maven to PATH, restart terminal |
| Java version error | Install JDK 17+, set JAVA_HOME |
| Port already in use | Change port in application.properties |
| Build failure | Run `mvn clean install` with -X flag |
| App doesn't start | Check error messages in console |

### Common Solutions

```bash
# Clear Maven cache
mvn clean

# Force update dependencies
mvn -U clean install

# Skip tests during build
mvn clean install -DskipTests

# Verbose output
mvn clean install -X

# Check Java version
java -version

# Check Maven version
mvn --version
```

---

## Performance Optimization

### Frontend

- Chart.js loads from CDN (fast)
- LocalStorage is instant
- CSS is minified in production
- ~5KB JS + ~15KB CSS

### Backend

- H2 in-memory database
- No ORM overhead for demo
- Stateless REST API
- Can scale to production DB

### Network

- Browser caches static files
- API responses in JSON (compact)
- CORS configured for flexibility
- HTTP/1.1 compatible

---

## Deployment

### Deploy Frontend Only

**Option 1: GitHub Pages**
```bash
# Push frontend folder to GitHub
# Enable Pages in Settings
# URL: username.github.io/money-tracker
```

**Option 2: Netlify**
```bash
# Drag and drop frontend folder
# Instant deployment
```

**Option 3: Traditional Hosting**
```bash
# Upload frontend folder to web server
# No build required
# Static files only
```

### Deploy Full Stack

**Prepare Backend**:
```bash
mvn clean package -DskipTests
```

**Deploy to**:
- Heroku: `git push heroku main`
- AWS: Upload JAR to EC2
- Docker: Build container, push to registry

**Production Config**:
```properties
# Use persistent database
spring.datasource.url=jdbc:mysql://host:3306/moneytracker
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
logging.level.root=WARN
```

---

## File Permissions

### Linux/macOS

```bash
# Make scripts executable
chmod +x backend/mvnw
chmod +x frontend/index.html

# Database file writable
chmod 644 backend/src/main/resources/application.properties
```

### Windows

- No special permissions needed
- Run as Administrator if issues occur

---

## Next Steps After Installation

1. **Read Documentation**:
   - Open `QUICKSTART.md`
   - Open `README.md`
   - Review `PROJECT_SUMMARY.md`

2. **Add Test Data**:
   - Add a sample income transaction
   - Add a sample expense
   - Generate monthly report

3. **Explore Features**:
   - Try all tabs
   - Use filters
   - Check charts
   - Export data

4. **Customize**:
   - Change colors in CSS
   - Add/remove categories
   - Modify validation rules
   - Extend with new features

5. **Backup Data**:
   - Create first backup
   - Test restore process
   - Understand data format

---

## Support & Debugging

### Get Detailed Logs

**Frontend**:
- Press F12 to open DevTools
- Check Console for errors
- Check Network tab for API calls

**Backend**:
- Check terminal where server is running
- Increase logging level in properties
- Use IDE debugger (set breakpoints)

### Check Status

**Frontend Health**:
```javascript
// In browser console
console.log(app.transactions);
console.log(localStorage);
```

**Backend Health**:
```bash
# Check API response
curl -v http://localhost:8080/api/v1/transactions
```

---

## System Requirements Summary

| Requirement | Frontend Only | With Backend |
|-------------|---------------|--------------|
| **Memory** | 100MB | 512MB |
| **Disk** | 5MB | 200MB |
| **Browser** | Any modern | Any modern |
| **Java** | Not needed | JDK 17+ |
| **Maven** | Not needed | 3.6+ |
| **Database** | LocalStorage | H2/MySQL |

---

## Version Information

- **Application Version**: 1.0.0
- **Spring Boot Version**: 3.2.0
- **Java Version**: 17+
- **Chart.js Version**: 4.4.0
- **Created**: February 2026

---

## Quick Reference

### Folder Navigation
```bash
# Frontend folder
cd Money_Tracker/frontend

# Backend folder
cd Money_Tracker/backend

# Root
cd Money_Tracker
```

### Essential Commands
```bash
# Build backend
mvn clean install

# Run backend
mvn spring-boot:run

# Run tests
mvn test

# Create JAR
mvn package
```

### Important Files
- `frontend/index.html` - Main application
- `backend/pom.xml` - Dependencies
- `backend/application.properties` - Configuration
- `README.md` - Full documentation
- `QUICKSTART.md` - Quick start

---

**Setup Complete! You're ready to start tracking finances! 💰**

For immediate use, open `Money_Tracker/frontend/index.html` in your browser.

Enjoy your Money Tracker Pro application! ✨
