
# 💰 Money Tracker Pro - Personal Financial Management Application

A comprehensive, user-friendly money tracking application built with HTML5, CSS3, JavaScript, and Java. Track your daily expenses, manage multiple bank accounts (SBI & ICICI), and analyze your financial data with detailed reports.

## 📋 Features

### Dashboard
- **Real-time Balance Tracking**: View current balance for SBI and ICICI accounts
- **Account Statistics**: Income and expense summary for each account
- **Overall Summary**: Total balance across all accounts
- **Quick Stats**: Monthly transaction count, average daily expenses, and highest transaction amount

### Income Management
- Add income transactions with multiple sources:
  - 💼 Salary
  - 🎁 Bonus
  - 💻 Freelance Work
  - 📈 Investment Returns
  - 🎉 Gifts
  - 📌 Others
- Category-based income tracking
- Add notes/descriptions for each transaction

### Expense Tracking
- Add expenses with predefined categories:
  - 🍔 Food & Dining
  - 🚗 Transportation
  - 💡 Utilities
  - 🎬 Entertainment
  - 🛍️ Shopping
  - ⚕️ Healthcare
  - 📚 Education
  - 🛡️ Insurance
  - 📌 Others
- Track expenses across multiple accounts
- Add detailed descriptions

### Transaction History
- View all transactions in a filterable table
- Filter by:
  - Date/Month
  - Transaction Type (Income/Expense)
  - Bank Account (SBI/ICICI)
- Edit and delete transactions
- CSV export functionality

### Monthly Reports & Analytics
- **Detailed Monthly Reports**:
  - Total income and expenses
  - Net savings calculation
  - Category-wise breakdown with percentages
  - Account-wise summary

- **Visual Charts**:
  - Expense category breakdown (Doughnut Chart)
  - Income vs Expense comparison (Bar Chart)

- **Account Analysis**:
  - Compare performance across accounts
  - View transaction distribution
  - Track spending patterns

### Data Management
- ✅ Local storage for offline access
- 💾 Backup and restore functionality
- 📥 CSV export for data portability
- 🗑️ Clear all data option with confirmation
- Automatic data persistence

## 🛠️ Technology Stack

### Frontend
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with:
  - Gradient backgrounds
  - Flex and Grid layouts
  - Responsive design
  - Smooth animations and transitions
  - Custom scrollbar styling
- **JavaScript (ES6+)**:
  - Object-oriented programming with classes
  - LocalStorage API for data persistence
  - Chart.js integration for visualizations
  - Event handling and DOM manipulation

### Backend
- **Java 17**
- **Spring Boot 3.2.0**:
  - Spring Web (REST API)
  - Spring Data JPA
  - Spring CORS Configuration
- **Database**:
  - H2 Database (in-memory)
  - JPA/Hibernate ORM
- **Build Tool**: Maven 3.x

### APIs & Libraries
- **Chart.js 4.4.0**: For data visualization
- **Lombok**: For reducing boilerplate code
- **Jackson**: For JSON processing

## 📁 Project Structure

```
Money_Tracker/
├── frontend/
│   ├── index.html          # Main HTML file with all UI components
│   ├── styles.css          # Complete styling (1000+ lines)
│   └── script.js           # Main application logic
│
├── backend/
│   ├── pom.xml             # Maven configuration
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/moneytracker/
│   │   │   │   ├── MoneyTrackerApplication.java      # Spring Boot main class
│   │   │   │   ├── controller/
│   │   │   │   │   └── TransactionController.java    # REST API endpoints
│   │   │   │   ├── service/
│   │   │   │   │   ├── TransactionService.java       # Business logic
│   │   │   │   │   └── AccountMonthlyReport.java     # Report model
│   │   │   │   ├── model/
│   │   │   │   │   └── Transaction.java              # Entity class
│   │   │   │   ├── dto/
│   │   │   │   │   └── TransactionDTO.java           # Data Transfer Object
│   │   │   │   └── repository/
│   │   │   │       └── TransactionRepository.java    # Data access layer
│   │   │   └── resources/
│   │   │       └── application.properties            # Spring configuration
│   │   └── test/
│   │       └── (test files)
│   └── README.md
│
└── README.md               # This file
```

## 🚀 Getting Started

### Frontend Setup

1. **Open the application**:
   - Simply open `frontend/index.html` in a modern web browser
   - No installation required!

2. **Start using**:
   - The app uses browser localStorage for data persistence
   - All data is stored locally on your device
   - No internet required after initial load

### Backend Setup (Optional)

1. **Prerequisites**:
   - Java Development Kit (JDK) 17 or higher
   - Maven 3.6 or higher
   - Git (for cloning if needed)

2. **Build the project**:
   ```bash
   cd backend
   mvn clean install
   ```

3. **Run the application**:
   ```bash
   mvn spring-boot:run
   ```
   The API will be available at `http://localhost:8080`

4. **Access API Documentation**:
   - Health Check: `http://localhost:8080/api/v1/transactions/health`
   - H2 Console: `http://localhost:8080/h2-console`

## 📱 Browser Compatibility

- ✅ Chrome/Chromium (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Usage Guide

### Adding a Transaction

1. **Navigate to "Add Entry" tab**
2. **Choose transaction type**:
   - Click "➕ Add Income" or "➖ Add Expense"
3. **Fill in details**:
   - Select date
   - Enter amount
   - Choose bank account
   - Select category
   - Add optional description
4. **Click "💾 Add [Income/Expense]"**
5. **Confirm notification**

### Viewing Transactions

1. **Navigate to "Transactions" tab**
2. **Apply filters** (optional):
   - Filter by month
   - Filter by type
   - Filter by account
   - Filter by category
   - Filter by amount range
   - Group by category
3. **View table** with all matching transactions
4. **Export to CSV** if needed
5. **Delete transactions** using the Delete button

### Managing Budgets

1. **Navigate to "Dashboard" tab**
2. **Click "+ Add Budget"** button
3. **Fill in budget details**:
   - Select category
   - Enter budget amount
   - Set alert threshold (default: 80%)
4. **Click "Save Budget"**
5. **Edit budget**: Click "✏️ Edit" on any budget card
6. **Delete budget**: Click "🗑️ Delete" on any budget card
7. **Monitor progress**: Budget progress bar updates in real-time

### Data Backup & Restore

- **Backup**: Click "💾 Backup Data" to download JSON file
- **Restore**: Click "📂 Restore Data" to upload previous backup
- **Clear**: Click "🗑️ Clear All Data" to delete everything (with confirmation)

## REST API Endpoints

### Transaction Management
- `GET /api/v1/transactions` - Get all transactions
- `GET /api/v1/transactions/{id}` - Get transaction by ID
- `POST /api/v1/transactions` - Create new transaction
- `PUT /api/v1/transactions/{id}` - Update transaction
- `DELETE /api/v1/transactions/{id}` - Delete transaction

### Account Operations
- `GET /api/v1/transactions/account/{account}` - Get account transactions
- `GET /api/v1/transactions/balance/{account}` - Get account balance

### Monthly Reports
- `GET /api/v1/transactions/monthly/{year}/{month}` - Get monthly transactions
- `GET /api/v1/transactions/report/{account}/{year}/{month}` - Get monthly report

### Health Check
- `GET /api/v1/transactions/health` - API health status

## 💾 Data Storage

### Frontend (Browser LocalStorage)
- All transactions are stored in the browser's localStorage
- Data persists across sessions
- No server communication required

### Backend (Optional Database)
- H2 in-memory database for REST API usage
- Can be replaced with persistent database (MySQL, PostgreSQL)
- Enable database persistence by changing `spring.jpa.hibernate.ddl-auto=create-drop` to `update`

## 🎨 UI/UX Features

### Visual Design
- Modern gradient backgrounds (Purple to Pink to Blue)
- Smooth animations and transitions
- Responsive grid layouts
- Card-based interface
- Color-coded transactions (Green for income, Red for expenses)

### Responsive Design
- Desktop: Multi-column layouts
- Tablet: Adjusted grid columns
- Mobile: Single column, touch-friendly
- Print-friendly CSS included

### Accessibility
- Semantic HTML
- Form labels
- ARIA-friendly structure
- Keyboard navigable
- High contrast text

## 🔒 Security & Privacy

- ✅ All data stored locally in browser
- ✅ No external API calls for data storage
- ✅ CORS enabled for backend (configurable)
- ✅ No personal data sent to servers
- ✅ Data export in standard JSON/CSV formats

## 📊 Example Data

The application comes ready to use with no sample data. You can:
1. Start fresh and add your own transactions
2. Use the backup/restore feature to import data
3. Use the CSV export to migrate from other apps

## 🐛 Troubleshooting

### Issue: Data not persisting
**Solution**: Check browser localStorage settings. Ensure cookies/storage is enabled.

### Issue: Charts not displaying
**Solution**: Ensure Chart.js library loaded. Check browser console for errors.

### Issue: Backend API not responding
**Solution**: Verify Java/Spring Boot is running on port 8080. Check firewall settings.

### Issue: CORS errors
**Solution**: Backend CORS is configured. If still issues, check browser console and server logs.

## 🚀 Future Enhancements

- Mobile app (React Native/Flutter)
- Cloud synchronization
- Multi-user support with authentication
- Budget planning and alerts
- Recurring transaction templates
- Advanced charts and analytics
- Bill splitting feature
- Investment tracking
- Tax report generation
- Dark mode toggle

## 📝 License

This project is open source and available for personal and educational use.

## 👨‍💻 Development

### Frontend Development
- Edit `frontend/index.html` for structure
- Edit `frontend/styles.css` for styling
- Edit `frontend/script.js` for functionality

### Backend Development
- Modify service classes for business logic
- Update controllers for API endpoints
- Extend repositories for data queries

### Building for Production
Frontend:
```bash
# Minify CSS and JS (optional)
# No build step required for deployment
```

Backend:
```bash
mvn clean package
java -jar target/money-tracker-api-1.0.0.jar
```

## 📞 Support

For issues, questions, or suggestions:
1. Check the troubleshooting section
2. Review the code comments
3. Check browser console for errors
4. Verify all files are in correct locations

## 🎉 Credits

Created with ❤️ for personal financial management.

**Money Tracker Pro** - Your Personal Finance Companion

---

**Version**: 1.0.0  
**Last Updated**: February 2026  
**Status**: Production Ready
