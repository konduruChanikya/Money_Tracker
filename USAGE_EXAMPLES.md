# 📘 Usage Examples & Scenarios

## Real-World Usage Scenarios

### Scenario 1: Salaried Professional with Two Accounts

**Person**: Amit Kumar, 28, Software Engineer  
**Accounts**: 
- **SBI Account**: Salary and primary expenses
- **ICICI Account**: Side freelance income and investments

#### Monthly Financial Flow

**Income (SBI Account)**
```
01-Feb-2026  | Income  | Salary      | SBI    | ₹100,000 | Salary from TCS
05-Feb-2026  | Income  | Freelance   | ICICI  | ₹25,000  | Website project
10-Feb-2026  | Income  | Investment  | ICICI  | ₹5,000   | Dividend return
```

**Expenses (SBI Account)**
```
02-Feb-2026  | Expense | Food        | SBI    | ₹1,500   | Lunch and dinner
05-Feb-2026  | Expense | Transport   | SBI    | ₹500     | Fuel
08-Feb-2026  | Expense | Utilities   | SBI    | ₹2,000   | Electricity bill
12-Feb-2026  | Expense | Shopping    | SBI    | ₹3,000   | New shirt and shoes
15-Feb-2026  | Expense | Healthcare  | SBI    | ₹800     | Doctor visit
```

**Expenses (ICICI Account)**
```
07-Feb-2026  | Expense | Education   | ICICI  | ₹5,000   | Online course
20-Feb-2026  | Expense | Entertainment| ICICI | ₹2,000   | Movie with friends
```

**Monthly Summary Report**
```
=============================================
    SBI Account - February 2026 Report
=============================================
Total Income:          ₹100,000
Total Expenses:        ₹7,800
Net Balance:           ₹92,200

=============================================
    ICICI Account - February 2026 Report
=============================================
Total Income:          ₹30,000
Total Expenses:        ₹7,000
Net Balance:           ₹23,000

=============================================
    Overall Summary
=============================================
Total Income:          ₹130,000
Total Expenses:        ₹14,800
Net Balance:           ₹115,200
Savings Rate:          88.6%
```

---

### Scenario 2: Business Owner with Multiple Income Streams

**Person**: Priya Sharma, 35, Startup Founder  
**Accounts**:
- **SBI Account**: Main business account
- **ICICI Account**: Personal savings and investments

#### Complex Income Tracking

```
01-Feb | Income | Salary      | SBI   | ₹150,000 | Monthly salary
03-Feb | Income | Bonus       | SBI   | ₹50,000  | Q4 performance bonus
10-Feb | Income | Freelance   | SBI   | ₹30,000  | Consulting project
15-Feb | Income | Investment  | ICICI | ₹20,000  | Stock dividends
20-Feb | Income | Gift        | ICICI | ₹10,000  | From parents
```

**Business Expenses (SBI)**
```
02-Feb | Expense | Utilities   | SBI   | ₹5,000   | Office electricity
05-Feb | Expense | Transport   | SBI   | ₹2,000   | Cab rides
08-Feb | Expense | Food        | SBI   | ₹3,000   | Office lunch meetings
10-Feb | Expense | Insurance   | SBI   | ₹8,000   | Health insurance
15-Feb | Expense | Education   | SBI   | ₹2,000   | Training course
```

**Personal Expenses (ICICI)**
```
07-Feb | Expense | Shopping    | ICICI | ₹4,000   | Clothes and shoes
12-Feb | Expense | Entertainment| ICICI | ₹3,000   | Movie and dinner
18-Feb | Expense | Healthcare  | ICICI | ₹1,500   | Dental checkup
25-Feb | Expense | Food        | ICICI | ₹2,000   | Groceries
```

---

### Scenario 3: Student with Part-time Work

**Person**: Raj, 21, Engineering Student  
**Accounts**:
- **SBI Account**: Part-time work earnings
- **ICICI Account**: Pocket money and part-time projects

#### Student Budget Tracking

**Income Sources**
```
05-Feb | Income | Freelance  | SBI   | ₹5,000   | Tutoring fees
10-Feb | Income | Freelance  | ICICI | ₹8,000   | Coding project
15-Feb | Income | Gift       | SBI   | ₹10,000  | Monthly pocket money
```

**Regular Expenses**
```
02-Feb | Expense | Food      | SBI   | ₹2,000   | College mess, snacks
05-Feb | Expense | Transport | SBI   | ₹500     | Bus pass
08-Feb | Expense | Education | ICICI | ₹3,000   | Books and notes
10-Feb | Expense | Shopping  | ICICI | ₹1,500   | Shoes and t-shirt
15-Feb | Expense | Entertainment | SBI | ₹2,000  | Movie and games
```

---

## Feature Usage Examples

### Example 1: Adding Income

```
Dashboard → Add Entry → ➕ Add Income

Date:        15-Feb-2026
Amount:      ₹50,000
Account:     SBI
Source:      Salary
Description: February monthly salary from company

Click: 💾 Add Income
Result: ✅ Income added successfully! 💰
```

### Example 2: Adding Expense

```
Dashboard → Add Entry → ➖ Add Expense

Date:        10-Feb-2026
Amount:      ₹800
Account:     SBI
Category:    Healthcare
Description: Doctor consultation and medicines

Click: 💾 Add Expense
Result: ✅ Expense added successfully! 💸
```

### Example 3: Filtering Transactions

```
Dashboard → Transactions

Step 1: Filter by Month
- Select: February 2026

Step 2: Filter by Type
- Select: Expense

Step 3: Filter by Account
- Select: SBI

Result: Shows only SBI expenses for February
```

### Example 4: Generating Monthly Report

```
Dashboard → Monthly Report

Step 1: Select Month
- Choose: February 2026

Step 2: Click Generate Report

Results Show:
├── Summary Statistics
│   ├── Total Income:    ₹150,000
│   ├── Total Expenses:  ₹15,000
│   └── Net Savings:     ₹135,000
│
├── Visual Charts
│   ├── Expense Category Breakdown (Doughnut)
│   └── Income vs Expense (Bar Chart)
│
├── Income Breakdown
│   ├── Salary:     ₹100,000 (66.7%)
│   ├── Freelance:  ₹30,000  (20.0%)
│   ├── Bonus:      ₹15,000  (10.0%)
│   └── Other:      ₹5,000   (3.3%)
│
├── Expense Breakdown
│   ├── Food:       ₹4,000   (26.7%)
│   ├── Transport:  ₹2,000   (13.3%)
│   ├── Utilities:  ₹3,000   (20.0%)
│   ├── Healthcare: ₹2,000   (13.3%)
│   ├── Shopping:   ₹2,500   (16.7%)
│   └── Other:      ₹1,500   (10.0%)
│
└── Account Summary
    ├── SBI:  +₹80,000 (Income) -₹10,000 (Expense) = ₹70,000
    └── ICICI: +₹70,000 (Income) -₹5,000 (Expense) = ₹65,000
```

---

## Data Export Examples

### CSV Export Format

```csv
Date,Type,Category,Account,Description,Amount
2026-02-01,INCOME,Salary,SBI,Monthly salary,100000.00
2026-02-02,EXPENSE,Food,SBI,Lunch and dinner,1500.00
2026-02-05,EXPENSE,Transport,SBI,Fuel,500.00
2026-02-05,INCOME,Freelance,ICICI,Website project,25000.00
2026-02-08,EXPENSE,Utilities,SBI,Electricity bill,2000.00
2026-02-10,EXPENSE,Healthcare,ICICI,Doctor visit,800.00
2026-02-12,EXPENSE,Shopping,SBI,New shirt and shoes,3000.00
2026-02-15,EXPENSE,Food,ICICI,Groceries,2000.00
2026-02-20,EXPENSE,Entertainment,ICICI,Movie with friends,2000.00
```

### Backup JSON Format

```json
{
  "transactions": [
    {
      "id": 1644033600000,
      "date": "2026-02-01",
      "type": "income",
      "category": "Salary",
      "account": "SBI",
      "description": "Monthly salary",
      "amount": 100000
    },
    {
      "id": 1644052800000,
      "date": "2026-02-02",
      "type": "expense",
      "category": "Food",
      "account": "SBI",
      "description": "Lunch and dinner",
      "amount": 1500
    }
  ],
  "backup_date": "2026-02-06T10:30:45.123Z"
}
```

---

## Advanced Usage Scenarios

### Scenario A: Monthly Budget Planning

**Goal**: Track against a ₹15,000 monthly expense budget

**Steps**:
1. Add all expenses throughout the month
2. Check dashboard for real-time balance
3. Use transaction filters to see daily spending
4. At month-end, generate full report
5. Compare actual vs budget

**Expected Dashboard**:
```
Dashboard shows:
- SBI Balance: Continuously updated
- Monthly Expenses: Current month total
- Daily Average Expense: ₹500 (on track!)
- Quick Stats: 45 transactions this month
```

### Scenario B: Comparing Account Performance

**Compare SBI vs ICICI**:

```
Report Generation:
1. Generate report for SBI month
2. Note income, expenses, balance
3. Generate report for ICICI month
4. Compare percentages and amounts

Example Results:
SBI Account:
- Income:   ₹100,000 (income focus)
- Expense:  ₹10,000  (well controlled)
- Saving Rate: 90%

ICICI Account:
- Income:   ₹30,000  (investment focus)
- Expense:  ₹7,000   (spending account)
- Saving Rate: 77%
```

### Scenario C: Tax Year-End Review

**Prepare data for tax filing**:

1. **Export entire year**: Filter by date range
2. **Export to CSV**: Prepare for accountant
3. **Categorize properly**: Use consistent naming
4. **Generate reports**: For each quarter
5. **Identify deductions**: Track eligible expenses

**Sample Tax Categories**:
```
Healthcare    → Medical deductions
Education     → Learning expense deductions
Travel        → Business travel tracking
Insurance     → Premium payments
```

### Scenario D: Debt Management

**Track loan repayments**:

```
Using Expense Categories:

Transport (for car loan):  ₹15,000/month
Insurance (car/home):      ₹5,000/month
Education (loan interest): ₹2,000/month

Monthly Report Shows:
- Debt obligations: ₹22,000
- Percentage of income: 22%
- Trend: Monitor for improvement
```

---

## Tips & Best Practices

### Daily Tracking Tips
1. **Record immediately**: Add transactions within hours
2. **Be specific**: Use descriptive notes
3. **Consistent categories**: Always use same category names
4. **Check daily**: Monitor spending patterns
5. **Round amounts**: ₹1,500 not ₹1,437.50

### Weekly Review Tips
1. Check balance weekly
2. Look for unusual expenses
3. Track spending trends
4. Adjust budget if needed
5. Review last week's transactions

### Monthly Planning Tips
1. Generate full monthly report
2. Identify top expense categories
3. Compare to previous month
4. Plan savings for next month
5. Set new spending limits

### Reporting Tips
1. Export data for records
2. Create backup before analysis
3. Use consistent month selection
4. Document reports
5. Track year-over-year trends

---

## Dashboard Analysis Examples

### Income Analysis
```
February Income Distribution:

Category        Amount      Percentage
Salary          ₹100,000    76.9%
Freelance       ₹25,000     19.2%
Investment      ₹5,000      3.8%
                ₹130,000    100%

Insight: Primary income is salary,
treat as reliable base. Freelance
is secondary, use for savings.
```

### Expense Analysis
```
February Expense Distribution:

Category           Amount      Percentage
Food & Dining      ₹5,000      33.8%
Transport          ₹2,500      16.9%
Utilities          ₹2,000      13.5%
Entertainment      ₹2,000      13.5%
Healthcare         ₹1,500      10.1%
Shopping           ₹1,000      6.8%
Other              ₹400        2.7%
                   ₹14,400     100%

Insight: Biggest expense is food,
can optimize by cooking at home.
```

---

## Common Queries & Solutions

### Q: How to track business expenses?

**A**: Use the Expense category system:
```
Example monthly business expenses:
- Utilities: Office bills
- Transport: Business travel
- Education: Professional development
- Other: Software subscriptions
```

### Q: How to find money leaks?

**A**: Use the monthly report:
1. Generate report
2. Sort by percentage
3. Identify high-percentage categories
4. Review individual transactions
5. Find optimization opportunities

### Q: How to track savings?

**A**: Formula in your mind:
```
Monthly Savings = Total Income - Total Expenses
100,000 - 14,400 = 85,600 savings
Savings Rate = 85.6%
```

### Q: How to compare months?

**A**: Process:
1. Generate Jan report, note totals
2. Generate Feb report, note totals
3. Compare:
   - Income change: +5%?
   - Expense change: -10%?
   - Savings change: +15%?

### Q: How to track salary increase impact?

**A**: Monitor dashboard:
1. Add new higher salary entry
2. Check balance increase
3. Monitor expense ratio
4. Plan with new salary amount

---

## Time-Based Usage Patterns

### Daily Usage
```
Morning (5 min):
- Check dashboard balance
- Review pending expenses

Evening (5 min):
- Add today's expenses
- Note any income received

Total: ~10 minutes/day
```

### Weekly Usage
```
Sunday (15 min):
- Review week summary
- Check balance trend
- Identify spending patterns

Total: ~15 minutes/week
```

### Monthly Usage
```
Last day of month (30 min):
- Generate full report
- Export for records
- Review all metrics
- Plan next month

Total: ~30 minutes/month
```

### Quarterly Usage
```
End of quarter (1 hour):
- Compare 3 months trends
- Identify patterns
- Plan adjustments
- Backup important data

Total: ~1 hour/quarter
```

### Annual Usage
```
Year-end (2 hours):
- Review all 12 months
- Calculate annual savings
- Export for taxes
- Create comprehensive backup
- Set new year goals

Total: ~2 hours/year
```

---

## Mobile Usage Scenarios

### On-the-go Expense Tracking
```
Scenario: Retail shopping at mall

1. At store: Spend ₹3,000
2. Immediately record:
   - Open app on mobile
   - Add Entry → Add Expense
   - Category: Shopping
   - Amount: 3000
   - Tap Add

3. Benefits:
   - Don't forget
   - Accurate tracking
   - Real-time visibility
```

---

This document provides real-world examples to help you effectively use Money Tracker Pro!

**Happy tracking! 💰✨**
