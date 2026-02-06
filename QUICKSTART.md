# 🚀 Quick Start Guide - Money Tracker Pro

## 5-Minute Setup

### Option 1: Frontend Only (Recommended for quick start)

1. **Open the application**:
   - Navigate to: `Money_Tracker/frontend/`
   - Right-click on `index.html`
   - Select "Open with" → Your preferred browser
   - OR: Double-click `index.html`

2. **Start tracking**:
   - You're ready! The app stores data locally in your browser
   - Fill in your first transaction in the "Add Entry" tab

### Option 2: With Backend (Optional)

**Prerequisites**: Java 17+ and Maven installed

```bash
# Navigate to backend folder
cd Money_Tracker/backend

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run

# API will be available at: http://localhost:8080
```

Then open `frontend/index.html` in your browser.

## 📊 First Time Setup

### Step 1: Add an Income
1. Click "Add Entry" tab
2. Click "➕ Add Income"
3. Fill in:
   - Date: Today
   - Amount: Your monthly salary (e.g., 50000)
   - Account: SBI
   - Source: Salary
4. Click "💾 Add Income"

### Step 2: Add an Expense
1. Click "Add Entry" tab
2. Click "➖ Add Expense"
3. Fill in:
   - Date: Today
   - Amount: 500
   - Account: SBI
   - Category: Food & Dining
4. Click "💾 Add Expense"

### Step 3: Check Dashboard
1. Click "Dashboard" tab
2. View your balance updates
3. See account statistics

### Step 4: View Transactions
1. Click "Transactions" tab
2. See all your transactions
3. Use filters if needed

### Step 5: Generate Report
1. Click "Monthly Report" tab
2. Select current month
3. Click "Generate Report"
4. View charts and analysis

## 💡 Key Features Walkthrough

### 📱 Dashboard
- **Top Cards**: Real-time balance for each account
- **Stats**: Income, expenses, net balance
- **Quick Stats Below**: Transaction count, average spending, highest transaction

### 💳 Bank Accounts
- **SBI Account**: Track separately
- **ICICI Account**: Track separately
- **Overall Summary**: Combined view

### 📋 Transactions Tab
**Features**:
- View all transactions in table format
- Filter by date, type, or account
- Delete individual transactions
- Export to CSV

**Filters**:
- 📅 Month filter
- 🔖 Type filter (Income/Expense)
- 🏦 Account filter (SBI/ICICI)

### ➕ Add Entry
**Two Forms**:
1. **Income Form**: Salary, bonus, freelance, investment, gifts
2. **Expense Form**: Food, transport, utilities, entertainment, shopping, healthcare, education, insurance

**Required Fields**:
- Date
- Amount
- Account
- Category

**Optional Fields**:
- Description/Notes

### 📊 Monthly Report
**Includes**:
- Total income and expenses
- Net savings
- Category breakdown
- Visual charts
- Account comparison
- Detailed percentages

## 🎮 How to Use Each Feature

### View Your Balance
1. Open Dashboard tab
2. Check the colored cards for each account
3. Balance = Income - Expenses

### Add Daily Expense
1. Go to "Add Entry" tab
2. Toggle "➖ Add Expense"
3. Fill form
4. Submit

### See Expense Categories
1. Go to "Monthly Report" tab
2. Scroll down to "Expense Categories" table
3. See breakdown by percentage

### Export Data
1. Go to "Transactions" tab
2. Apply filters if needed
3. Click "📥 Export CSV"
4. File automatically downloads

### Backup Data
1. Scroll to footer
2. Click "💾 Backup Data"
3. JSON file downloads
4. Store safely

### Restore Data
1. Scroll to footer
2. Click "📂 Restore Data"
3. Select previously saved JSON file
4. Data restored

## 🎨 UI Tips

**Color Coding**:
- 🟢 Green = Income (Positive)
- 🔴 Red = Expenses (Negative)
- 🔵 Blue/Purple = Cards/Sections

**Icons**:
- Each category has an emoji for quick recognition
- Bank names have bank emoji 🏦
- Charts have chart emoji 📊

**Responsive Design**:
- 💻 Desktop: Full multi-column layout
- 📱 Mobile: Single column, touch-optimized
- 📄 Tablet: Adjusted grid

## ⚙️ Settings & Data Management

### Three Data Options:
1. **Backup**: Download JSON file
2. **Restore**: Upload JSON file
3. **Clear**: Delete all data (be careful!)

### Data Storage
- ✅ Stored in browser's localStorage
- ✅ Data persists even after closing browser
- ✅ Private (no cloud sync unless using backend)
- ✅ Can backup to external file

## 🔍 Filtering Transactions

In "Transactions" tab:
1. Select month from date picker
2. Choose type: "All Types", "Income", or "Expense"
3. Choose account: "All Accounts", "SBI", or "ICICI"
4. Table updates automatically

## 📈 Understanding Reports

**Monthly Report Shows**:
- 📊 Income & Expense: Total amounts
- 💾 Net: Savings (Income - Expense)
- 📉 Category Breakdown: Where money goes
- 🏦 Account Summary: Each account's performance
- 📊 Charts: Visual representation

## 🆘 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Data not saving | Check browser storage settings |
| Charts not showing | Reload page, check internet |
| Transactions not appearing | Check date and filters |
| Can't add transaction | Fill all required fields |
| Page not loading | Clear browser cache |

## 📞 Quick Help

**Hover over elements**: Some elements have helpful tooltips
**Check notifications**: Success/error messages appear at top-right
**Use filters**: Narrow down transactions to what you need

## 🎯 Best Practices

1. **Add transactions daily**: Record as you spend
2. **Use categories**: Helps track spending patterns
3. **Add descriptions**: Remember what each transaction was for
4. **Monthly reviews**: Check reports monthly
5. **Regular backups**: Download backup monthly
6. **Two accounts**: Keep SBI and ICICI separate for clarity

## 💪 Pro Tips

- 💡 Set a monthly budget and track against it
- 📊 Review monthly reports to find saving opportunities
- 💾 Backup quarterly to external storage
- 📱 Use on multiple devices (backup + restore)
- 🏷️ Use consistent category names for better reports
- 🔄 Review transactions before deleting
- 📈 Track trends over months for insights

## 📚 Learn More

For detailed information, see `README.md` in the project root.

## 🎉 You're All Set!

Congratulations! You're now ready to track your finances. 

**Start by**:
1. Adding your first income
2. Adding a few expenses
3. Generating a monthly report
4. Exploring the filters and charts

Happy budgeting! 💰

---

**Need Help?**
- Check README.md for detailed documentation
- Review the code comments in script.js
- Check browser console (F12) for any errors

**Money Tracker Pro** - Your Financial Management Companion ✨
