// Money Tracker Pro - Complete Version with Advanced Features

class MoneyTracker {
    constructor() {
        this.transactions = this.loadTransactions();
        this.budgets = this.loadBudgets();
        this.recurringTransactions = this.loadRecurringTransactions();
        this.settings = this.loadSettings();
        this.alerts = this.loadAlerts();
        this.assets = this.loadAssets();
        this.goals = this.loadGoals();
        this.initializeApp();
    }

    // ==================== DATA LOADING ====================
    loadTransactions() {
        try {
            const saved = localStorage.getItem('moneyTrackerTransactions');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error('Error loading transactions:', e);
            return [];
        }
    }

    loadBudgets() {
        try {
            const saved = localStorage.getItem('moneyTrackerBudgets');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error('Error loading budgets:', e);
            return [];
        }
    }

    loadRecurringTransactions() {
        try {
            const saved = localStorage.getItem('moneyTrackerRecurring');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error('Error loading recurring transactions:', e);
            return [];
        }
    }

    loadSettings() {
        try {
            const saved = localStorage.getItem('moneyTrackerSettings');
            return saved ? JSON.parse(saved) : {
                darkMode: false,
                currency: '₹',
                language: 'en',
                notifications: true,
                theme: 'light',
                autoApplyRecurring: false,
                enablePredictions: false,
                enableSmartSuggestions: false
            };
        } catch (e) {
            console.error('Error loading settings:', e);
            return {};
        }
    }

    loadAlerts() {
        try {
            const saved = localStorage.getItem('moneyTrackerAlerts');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error('Error loading alerts:', e);
            return [];
        }
    }

    loadAssets() {
        try {
            const saved = localStorage.getItem('moneyTrackerAssets');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error('Error loading assets:', e);
            return [];
        }
    }

    loadGoals() {
        try {
            const saved = localStorage.getItem('moneyTrackerGoals');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error('Error loading goals:', e);
            return [];
        }
    }

    // ==================== DATA SAVING ====================
    saveTransactions() {
        localStorage.setItem('moneyTrackerTransactions', JSON.stringify(this.transactions));
        this.updateDashboard();
        this.checkBudgetAlerts();
    }

    saveBudgets() {
        localStorage.setItem('moneyTrackerBudgets', JSON.stringify(this.budgets));
    }

    saveRecurringTransactions() {
        localStorage.setItem('moneyTrackerRecurring', JSON.stringify(this.recurringTransactions));
    }

    saveSettings() {
        localStorage.setItem('moneyTrackerSettings', JSON.stringify(this.settings));
    }

    saveAlerts() {
        localStorage.setItem('moneyTrackerAlerts', JSON.stringify(this.alerts));
    }

    saveAssets() {
        localStorage.setItem('moneyTrackerAssets', JSON.stringify(this.assets));
        this.updateDashboard();
    }

    saveGoals() {
        localStorage.setItem('moneyTrackerGoals', JSON.stringify(this.goals));
        this.updateDashboard();
    }

    // ==================== INITIALIZATION ====================
    initializeApp() {
        try {
            this.setupEventListeners();
            this.applySettings();
            this.setDefaultDates();
            // Only process recurring transactions automatically if user enabled it in settings
            if (this.settings.autoApplyRecurring) {
                this.processRecurringTransactions();
            }
            this.updateDashboard();
            this.renderTransactions();
            this.renderBudgets();
            console.log('App initialized successfully');
        } catch (error) {
            console.error('Error initializing app:', error);
            this.showNotification('Error initializing app. Please refresh the page.', 'error');
        }
    }

    applySettings() {
        if (this.settings.darkMode) {
            document.body.classList.add('dark-mode');
            const themeToggle = document.getElementById('theme-toggle');
            if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }

        const currencyElements = document.querySelectorAll('[data-currency]');
        currencyElements.forEach(el => {
            el.textContent = this.settings.currency;
        });
    }

    // ==================== EVENT LISTENERS ====================
    setupEventListeners() {
        // Navigation
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const tabName = btn.getAttribute('data-tab');
                if (tabName) this.switchTab(tabName);
            });
        });

        // Form toggles
        const toggleButtons = document.querySelectorAll('.toggle-btn');
        toggleButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const type = btn.getAttribute('data-type');
                if (type) this.toggleForm(type);
            });
        });

        // Form submissions
        const incomeForm = document.getElementById('income-form');
        if (incomeForm) {
            incomeForm.addEventListener('submit', (e) => this.handleIncomeSubmit(e));
        }

        const expenseForm = document.getElementById('expense-form');
        if (expenseForm) {
            expenseForm.addEventListener('submit', (e) => this.handleExpenseSubmit(e));
        }

        // Filters
        const monthFilter = document.getElementById('transaction-filter-month');
        if (monthFilter) {
            monthFilter.addEventListener('change', () => this.renderTransactions());
        }

        const typeFilter = document.getElementById('transaction-filter-type');
        if (typeFilter) {
            typeFilter.addEventListener('change', () => this.renderTransactions());
        }

        const accountFilter = document.getElementById('transaction-filter-account');
        if (accountFilter) {
            accountFilter.addEventListener('change', () => this.renderTransactions());
        }

        const searchInput = document.getElementById('transaction-search');
        if (searchInput) {
            searchInput.addEventListener('input', () => this.renderTransactions());
        }

        // Advanced transaction filters
        const categoryFilter = document.getElementById('transaction-filter-category');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', () => this.renderTransactions());
        }

        const amountMin = document.getElementById('amount-min');
        if (amountMin) {
            amountMin.addEventListener('change', () => this.renderTransactions());
        }

        const amountMax = document.getElementById('amount-max');
        if (amountMax) {
            amountMax.addEventListener('change', () => this.renderTransactions());
        }

        const groupByCategory = document.getElementById('group-by-category');
        if (groupByCategory) {
            groupByCategory.addEventListener('change', () => this.renderTransactions());
        }

        // Expense category change - to update budget status and tips
        const expenseCategory = document.getElementById('expense-category');
        if (expenseCategory) {
            expenseCategory.addEventListener('change', () => {
                this.updateBudgetStatusBadge();
                this.showSmartTips('expense');
            });
        }

        // Income category change - to show smart tips
        const incomeCategory = document.getElementById('income-category');
        if (incomeCategory) {
            incomeCategory.addEventListener('change', () => {
                this.showSmartTips('income');
            });
        }

        // Buttons
        const exportBtn = document.getElementById('export-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportToCSV());
        }

        const reportBtn = document.getElementById('generate-report-btn');
        if (reportBtn) {
            reportBtn.addEventListener('click', () => this.generateMonthlyReport());
        }

        const clearBtn = document.getElementById('clear-data-btn');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => this.clearAllData());
        }

        const backupBtn = document.getElementById('backup-data-btn');
        if (backupBtn) {
            backupBtn.addEventListener('click', () => this.backupData());
        }

        const restoreBtn = document.getElementById('restore-data-btn');
        if (restoreBtn) {
            restoreBtn.addEventListener('click', () => {
                document.getElementById('restore-file').click();
            });
        }

        const restoreFile = document.getElementById('restore-file');
        if (restoreFile) {
            restoreFile.addEventListener('change', (e) => this.restoreData(e));
        }

        // Theme toggle
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleDarkMode());
        }

        // Settings
        const settingsBtn = document.getElementById('settings-btn');
        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => this.openSettingsModal());
        }

        // FAB Menu
        const fabMain = document.getElementById('fab-main');
        if (fabMain) {
            fabMain.addEventListener('click', () => this.toggleFABMenu());
        }

        const fabIncome = document.getElementById('fab-income');
        if (fabIncome) {
            fabIncome.addEventListener('click', () => {
                this.switchTab('add-entry');
                this.toggleForm('income');
                this.toggleFABMenu();
            });
        }

        const fabExpense = document.getElementById('fab-expense');
        if (fabExpense) {
            fabExpense.addEventListener('click', () => {
                this.switchTab('add-entry');
                this.toggleForm('expense');
                this.toggleFABMenu();
            });
        }

        // Budget
        const addBudgetBtn = document.getElementById('add-budget-btn');
        if (addBudgetBtn) {
            addBudgetBtn.addEventListener('click', () => this.openBudgetModal());
        }

        const budgetForm = document.getElementById('budget-form');
        if (budgetForm) {
            budgetForm.addEventListener('submit', (e) => this.handleBudgetSubmit(e));
        }

        // Asset form
        const assetForm = document.getElementById('asset-form');
        if (assetForm) {
            assetForm.addEventListener('submit', (e) => this.handleAssetSubmit(e));
        }

        // Goal form
        const goalForm = document.getElementById('goal-form');
        if (goalForm) {
            goalForm.addEventListener('submit', (e) => this.handleGoalSubmit(e));
        }

        // Modal close buttons
        const closeButtons = document.querySelectorAll('.close');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                if (modal) modal.classList.remove('show');
            });
        });

        // Modal outside click
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.classList.remove('show');
            }
        });

        // Settings modal events
        const currencySelect = document.getElementById('currency-select');
        if (currencySelect) {
            currencySelect.addEventListener('change', (e) => {
                this.settings.currency = e.target.value;
                this.saveSettings();
                this.updateDashboard();
            });
        }

        const notificationToggle = document.getElementById('notification-toggle');
        if (notificationToggle) {
            notificationToggle.addEventListener('change', (e) => {
                this.settings.notifications = e.target.checked;
                this.saveSettings();
            });
        }

        const themeToggleSetting = document.getElementById('theme-toggle-setting');
        if (themeToggleSetting) {
            themeToggleSetting.addEventListener('change', (e) => {
                this.settings.darkMode = e.target.checked;
                this.saveSettings();
                this.toggleDarkMode();
            });
        }

        // New advanced toggles
        const autoRecurringToggle = document.getElementById('auto-recurring-toggle');
        if (autoRecurringToggle) {
            autoRecurringToggle.addEventListener('change', (e) => {
                this.settings.autoApplyRecurring = e.target.checked;
                this.saveSettings();
            });
        }

        const enablePredictionsToggle = document.getElementById('enable-predictions-toggle');
        if (enablePredictionsToggle) {
            enablePredictionsToggle.addEventListener('change', (e) => {
                this.settings.enablePredictions = e.target.checked;
                this.saveSettings();
            });
        }

        const enableSuggestionsToggle = document.getElementById('enable-suggestions-toggle');
        if (enableSuggestionsToggle) {
            enableSuggestionsToggle.addEventListener('change', (e) => {
                this.settings.enableSmartSuggestions = e.target.checked;
                this.saveSettings();
            });
        }

        // Keyboard shortcuts
        this.setupKeyboardShortcuts();
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + K for search
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                const searchInput = document.getElementById('transaction-search');
                if (searchInput) searchInput.focus();
            }

            // Ctrl/Cmd + E for export
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'e') {
                e.preventDefault();
                this.exportToCSV();
            }

            // Ctrl/Cmd + B for backup
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
                e.preventDefault();
                this.backupData();
            }

            // Ctrl/Cmd + S for settings (prevent browser save)
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
                e.preventDefault();
                this.openSettingsModal();
            }
        });
    }

    // ==================== TAB MANAGEMENT ====================
    switchTab(tabName) {
        // Hide all tabs
        const tabs = document.querySelectorAll('.tab-content');
        tabs.forEach(tab => tab.classList.remove('active'));

        // Deactivate all nav buttons
        const navBtns = document.querySelectorAll('.nav-btn');
        navBtns.forEach(btn => btn.classList.remove('active'));

        // Show selected tab
        const selectedTab = document.getElementById(tabName);
        if (selectedTab) {
            selectedTab.classList.add('active');
        }

        // Activate clicked button
        const buttons = document.querySelectorAll('.nav-btn');
        buttons.forEach(btn => {
            if (btn.getAttribute('data-tab') === tabName) {
                btn.classList.add('active');
            }
        });

        // Generate report if monthly report tab
        if (tabName === 'monthly-report') {
            this.generateMonthlyReport();
        }
    }

    toggleForm(type) {
        const toggleBtns = document.querySelectorAll('.toggle-btn');
        const forms = document.querySelectorAll('.entry-form');

        // Remove active from all
        toggleBtns.forEach(btn => btn.classList.remove('active'));
        forms.forEach(form => form.classList.remove('active-form'));

        // Add active to selected
        toggleBtns.forEach(btn => {
            if (btn.getAttribute('data-type') === type) {
                btn.classList.add('active');
            }
        });

        const formId = type === 'income' ? 'income-form' : 'expense-form';
        const form = document.getElementById(formId);
        if (form) {
            form.classList.add('active-form');
        }
    }

    // ==================== DARK MODE ====================
    toggleDarkMode() {
        document.body.classList.toggle('dark-mode');
        this.settings.darkMode = document.body.classList.contains('dark-mode');
        this.saveSettings();

        const icon = document.getElementById('theme-toggle');
        if (icon) {
            if (this.settings.darkMode) {
                icon.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                icon.innerHTML = '<i class="fas fa-moon"></i>';
            }
        }
    }

    // ==================== FAB MENU ====================
    toggleFABMenu() {
        const fabMenu = document.querySelector('.fab-menu');
        if (fabMenu) {
            fabMenu.classList.toggle('open');
        }
    }

    // ==================== MODALS ====================
    openSettingsModal() {
        const modal = document.getElementById('settings-modal');
        if (modal) {
            modal.classList.add('show');
            const currencySelect = document.getElementById('currency-select');
            const notifToggle = document.getElementById('notification-toggle');
            const themeToggle = document.getElementById('theme-toggle-setting');
            const autoRecurring = document.getElementById('auto-recurring-toggle');
            const enablePredictions = document.getElementById('enable-predictions-toggle');
            const enableSuggestions = document.getElementById('enable-suggestions-toggle');
            
            if (currencySelect) currencySelect.value = this.settings.currency;
            if (notifToggle) notifToggle.checked = this.settings.notifications;
            if (themeToggle) themeToggle.checked = this.settings.darkMode;
            if (autoRecurring) autoRecurring.checked = !!this.settings.autoApplyRecurring;
            if (enablePredictions) enablePredictions.checked = !!this.settings.enablePredictions;
            if (enableSuggestions) enableSuggestions.checked = !!this.settings.enableSmartSuggestions;
        }
    }

    openBudgetModal() {
        const modal = document.getElementById('budget-modal');
        const form = document.getElementById('budget-form');
        const heading = modal.querySelector('h2');
        
        if (modal) {
            // Reset form for new budget creation
            form.reset();
            delete form.dataset.budgetId;
            heading.textContent = '🎯 Add Budget';
            modal.classList.add('show');
        }
    }

    openAddAssetModal() {
        const modal = document.getElementById('asset-modal');
        if (modal) modal.classList.add('show');
    }

    openGoalModal() {
        const modal = document.getElementById('goal-modal');
        if (modal) modal.classList.add('show');
    }

    // ==================== TRANSACTIONS ====================
    handleIncomeSubmit(e) {
        e.preventDefault();

        try {
            const dateInput = document.getElementById('income-date');
            const amountInput = document.getElementById('income-amount');
            const categoryInput = document.getElementById('income-category');
            const accountInput = document.getElementById('income-account');
            const descriptionInput = document.getElementById('income-description');

            if (!dateInput?.value || !amountInput?.value || !categoryInput?.value || !accountInput?.value) {
                this.showNotification('Please fill in all required fields', 'error');
                return;
            }

            this.addTransaction({
                date: dateInput.value,
                type: 'income',
                category: categoryInput.value,
                account: accountInput.value,
                description: descriptionInput?.value || '',
                amount: amountInput.value,
                isRecurring: false
            });

            this.showNotification('Income added successfully! 💰', 'success');
            e.target.reset();
            this.setDefaultDates();
        } catch (error) {
            console.error('Error submitting income:', error);
            this.showNotification('Error adding income. Please try again.', 'error');
        }
    }

    handleExpenseSubmit(e) {
        e.preventDefault();

        try {
            const dateInput = document.getElementById('expense-date');
            const amountInput = document.getElementById('expense-amount');
            const categoryInput = document.getElementById('expense-category');
            const accountInput = document.getElementById('expense-account');
            const descriptionInput = document.getElementById('expense-description');

            if (!dateInput?.value || !amountInput?.value || !categoryInput?.value || !accountInput?.value) {
                this.showNotification('Please fill in all required fields', 'error');
                return;
            }

            this.addTransaction({
                date: dateInput.value,
                type: 'expense',
                category: categoryInput.value,
                account: accountInput.value,
                description: descriptionInput?.value || '',
                amount: amountInput.value,
                isRecurring: false
            });

            this.showNotification('Expense added successfully! 💸', 'success');
            e.target.reset();
            this.setDefaultDates();
        } catch (error) {
            console.error('Error submitting expense:', error);
            this.showNotification('Error adding expense. Please try again.', 'error');
        }
    }

    addTransaction(transaction) {
        try {
            const newTransaction = {
                id: Date.now(),
                date: transaction.date,
                type: transaction.type,
                category: transaction.category,
                account: transaction.account,
                description: transaction.description,
                amount: parseFloat(transaction.amount),
                isRecurring: transaction.isRecurring || false
            };
            this.transactions.push(newTransaction);
            this.saveTransactions();
        } catch (error) {
            console.error('Error adding transaction:', error);
            this.showNotification('Error adding transaction', 'error');
        }
    }

    deleteTransaction(id) {
        try {
            if (confirm('Are you sure you want to delete this transaction?')) {
                this.transactions = this.transactions.filter(t => t.id !== id);
                this.saveTransactions();
                this.renderTransactions();
                this.showNotification('Transaction deleted! 🗑️', 'success');
            }
        } catch (error) {
            console.error('Error deleting transaction:', error);
            this.showNotification('Error deleting transaction', 'error');
        }
    }

    renderTransactions() {
        try {
            const tbody = document.getElementById('transactions-list');
            if (!tbody) return;

            const monthFilter = document.getElementById('transaction-filter-month')?.value || '';
            const typeFilter = document.getElementById('transaction-filter-type')?.value || 'all';
            const accountFilter = document.getElementById('transaction-filter-account')?.value || 'all';
            const categoryFilter = document.getElementById('transaction-filter-category')?.value || '';
            const amountMin = parseFloat(document.getElementById('amount-min')?.value || 0);
            const amountMax = parseFloat(document.getElementById('amount-max')?.value || Infinity);
            const searchQuery = document.getElementById('transaction-search')?.value?.toLowerCase() || '';
            const groupByCategory = document.getElementById('group-by-category')?.checked || false;

            let filtered = this.transactions;

            // Month filter
            if (monthFilter) {
                const [year, month] = monthFilter.split('-');
                filtered = filtered.filter(t => {
                    const date = new Date(t.date);
                    return date.getFullYear() === parseInt(year) && date.getMonth() === parseInt(month) - 1;
                });
            }

            // Type filter
            if (typeFilter !== 'all') {
                filtered = filtered.filter(t => t.type === typeFilter);
            }

            // Account filter
            if (accountFilter !== 'all') {
                filtered = filtered.filter(t => t.account === accountFilter);
            }

            // Category filter
            if (categoryFilter) {
                filtered = filtered.filter(t => t.category === categoryFilter);
            }

            // Amount range filter
            filtered = filtered.filter(t => t.amount >= amountMin && t.amount <= amountMax);

            // Search filter
            if (searchQuery) {
                filtered = filtered.filter(t =>
                    t.category.toLowerCase().includes(searchQuery) ||
                    t.description.toLowerCase().includes(searchQuery) ||
                    t.amount.toString().includes(searchQuery)
                );
            }

            // Sort by date
            filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

            tbody.innerHTML = '';

            if (filtered.length === 0) {
                const noMsg = document.getElementById('no-transactions-msg');
                if (noMsg) noMsg.style.display = 'block';
                return;
            }

            const noMsg = document.getElementById('no-transactions-msg');
            if (noMsg) noMsg.style.display = 'none';

            // Group by category if enabled
            if (groupByCategory) {
                const grouped = {};
                filtered.forEach(t => {
                    if (!grouped[t.category]) {
                        grouped[t.category] = [];
                    }
                    grouped[t.category].push(t);
                });

                // Render grouped transactions
                Object.entries(grouped).forEach(([category, transactions]) => {
                    const categoryRow = document.createElement('tr');
                    categoryRow.className = 'category-header-row';
                    const categoryTotal = transactions.reduce((sum, t) => sum + t.amount, 0);
                    const emoji = this.getCategoryEmoji(category, transactions[0].type);
                    
                    categoryRow.innerHTML = `
                        <td colspan="7" style="background: rgba(99, 102, 241, 0.1); font-weight: 600; padding: 12px 15px; border-bottom: 2px solid var(--border-color);">
                            ${emoji} ${category} <span style="float: right; font-size: 0.9rem;">Total: ${this.settings.currency} ${this.formatAmount(categoryTotal)}</span>
                        </td>
                    `;
                    tbody.appendChild(categoryRow);

                    transactions.forEach(t => {
                        const row = document.createElement('tr');
                        const emoji = this.getCategoryEmoji(t.category, t.type);
                        row.innerHTML = `
                            <td>${this.formatDate(t.date)}</td>
                            <td><span class="transaction-type ${t.type}">${t.type.charAt(0).toUpperCase() + t.type.slice(1)}</span></td>
                            <td>${emoji} ${t.category}</td>
                            <td>${t.account}</td>
                            <td>${t.description || '-'}</td>
                            <td class="transaction-amount ${t.type}">${this.settings.currency} ${this.formatAmount(t.amount)}</td>
                            <td><button class="delete-btn" onclick="app.deleteTransaction(${t.id})">🗑️</button></td>
                        `;
                        tbody.appendChild(row);
                    });
                });
            } else {
                // Render normal list
                filtered.forEach(t => {
                    const row = document.createElement('tr');
                    const emoji = this.getCategoryEmoji(t.category, t.type);

                    row.innerHTML = `
                        <td>${this.formatDate(t.date)}</td>
                        <td><span class="transaction-type ${t.type}">${t.type.charAt(0).toUpperCase() + t.type.slice(1)}</span></td>
                        <td>${emoji} ${t.category}</td>
                        <td>${t.account}</td>
                        <td>${t.description || '-'}</td>
                        <td class="transaction-amount ${t.type}">${this.settings.currency} ${this.formatAmount(t.amount)}</td>
                        <td><button class="delete-btn" onclick="app.deleteTransaction(${t.id})">🗑️</button></td>
                    `;
                    tbody.appendChild(row);
                });
            }
        } catch (error) {
            console.error('Error rendering transactions:', error);
        }
    }

    // ==================== BUDGETS ====================
    handleBudgetSubmit(e) {
        e.preventDefault();

        try {
            const categoryInput = document.getElementById('budget-category');
            const amountInput = document.getElementById('budget-amount');
            const alertInput = document.getElementById('budget-alert');
            const editingBudgetId = document.getElementById('budget-form').dataset.budgetId;

            if (!categoryInput?.value || !amountInput?.value) {
                this.showNotification('Please fill in all required fields', 'error');
                return;
            }

            if (editingBudgetId) {
                // Edit mode
                const budgetIndex = this.budgets.findIndex(b => b.id === parseInt(editingBudgetId));
                if (budgetIndex !== -1) {
                    this.budgets[budgetIndex].category = categoryInput.value;
                    this.budgets[budgetIndex].amount = parseFloat(amountInput.value);
                    this.budgets[budgetIndex].alert = parseInt(alertInput?.value || 80);
                    this.saveBudgets();
                    this.renderBudgets();
                    this.showNotification('Budget updated successfully! 🎯', 'success');
                    delete document.getElementById('budget-form').dataset.budgetId;
                }
            } else {
                // Create mode
                const budget = {
                    id: Date.now(),
                    category: categoryInput.value,
                    amount: parseFloat(amountInput.value),
                    alert: parseInt(alertInput?.value || 80),
                    createdDate: new Date().toISOString()
                };

                this.budgets.push(budget);
                this.saveBudgets();
                this.renderBudgets();
                this.showNotification('Budget added successfully! 🎯', 'success');
            }
            
            e.target.reset();
            const modal = document.getElementById('budget-modal');
            if (modal) modal.classList.remove('show');
        } catch (error) {
            console.error('Error adding budget:', error);
            this.showNotification('Error adding budget', 'error');
        }
    }

    openEditBudgetModal(budgetId) {
        try {
            const budget = this.budgets.find(b => b.id === budgetId);
            if (!budget) return;

            const modal = document.getElementById('budget-modal');
            const form = document.getElementById('budget-form');
            const heading = modal.querySelector('h2');

            // Set form data
            document.getElementById('budget-category').value = budget.category;
            document.getElementById('budget-amount').value = budget.amount;
            document.getElementById('budget-alert').value = budget.alert;

            // Update modal heading and form mode
            heading.textContent = '✏️ Edit Budget';
            form.dataset.budgetId = budgetId;

            // Show modal
            modal.classList.add('show');
        } catch (error) {
            console.error('Error opening edit budget modal:', error);
        }
    }

    deleteBudget(budgetId) {
        try {
            if (confirm('Are you sure you want to delete this budget?')) {
                this.budgets = this.budgets.filter(b => b.id !== budgetId);
                this.saveBudgets();
                this.renderBudgets();
                this.showNotification('Budget deleted successfully! 🗑️', 'success');
            }
        } catch (error) {
            console.error('Error deleting budget:', error);
            this.showNotification('Error deleting budget', 'error');
        }
    }

    renderBudgets() {
        try {
            const container = document.getElementById('budget-list');
            if (!container) return;

            container.innerHTML = '';

            if (this.budgets.length === 0) {
                container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light);">No budgets yet. Create one to track your spending! 🎯</p>';
                return;
            }

            this.budgets.forEach(budget => {
                const spent = this.getSpentByCategory(budget.category);
                const percentage = (spent / budget.amount) * 100;
                const isAlert = percentage >= budget.alert;

                const budgetItem = document.createElement('div');
                budgetItem.className = 'budget-item';
                budgetItem.innerHTML = `
                    <div class="budget-category">${budget.category}</div>
                    <div class="budget-bar">
                        <div class="budget-progress" style="width: ${Math.min(percentage, 100)}%; background: ${isAlert ? '#ef4444' : 'linear-gradient(90deg, #10b981, #f59e0b)'}"></div>
                    </div>
                    <div class="budget-stats">
                        <span>${this.settings.currency}${this.formatAmount(spent)} of ${this.settings.currency}${this.formatAmount(budget.amount)}</span>
                        <span>${percentage.toFixed(0)}%</span>
                    </div>
                    <div class="budget-actions">
                        <button class="budget-btn edit-btn" onclick="app.openEditBudgetModal(${budget.id})" title="Edit budget">✏️ Edit</button>
                        <button class="budget-btn delete-btn" onclick="app.deleteBudget(${budget.id})" title="Delete budget">🗑️ Delete</button>
                    </div>
                `;
                container.appendChild(budgetItem);
            });
        } catch (error) {
            console.error('Error rendering budgets:', error);
        }
    }

    getSpentByCategory(category) {
        const currentMonth = this.getCurrentMonthTransactions();
        return currentMonth
            .filter(t => t.type === 'expense' && t.category === category)
            .reduce((sum, t) => sum + t.amount, 0);
    }

    checkBudgetAlerts() {
        try {
            this.budgets.forEach(budget => {
                const spent = this.getSpentByCategory(budget.category);
                const percentage = (spent / budget.amount) * 100;

                if (percentage >= budget.alert && this.settings.notifications) {
                    const alert = {
                        id: Date.now(),
                        category: budget.category,
                        percentage: percentage.toFixed(0),
                        timestamp: new Date().toISOString()
                    };

                    if (!this.alerts.some(a => a.category === budget.category && 
                        new Date(a.timestamp).getDate() === new Date().getDate())) {
                        this.alerts.push(alert);
                        this.saveAlerts();
                        this.showNotification(
                            `⚠️ Budget Alert: ${budget.category} at ${percentage.toFixed(0)}%`,
                            'warning'
                        );
                    }
                }
            });
        } catch (error) {
            console.error('Error checking budget alerts:', error);
        }
    }

    // ==================== RECURRING TRANSACTIONS ====================
    processRecurringTransactions() {
        try {
            const today = new Date().toISOString().split('T')[0];
            
            this.recurringTransactions.forEach(recurring => {
                const lastProcessed = new Date(recurring.lastProcessed || recurring.createdDate);
                const currentDate = new Date(today);
                const daysDiff = Math.floor((currentDate - lastProcessed) / (1000 * 60 * 60 * 24));

                let shouldProcess = false;

                switch (recurring.frequency) {
                    case 'daily':
                        shouldProcess = daysDiff >= 1;
                        break;
                    case 'weekly':
                        shouldProcess = daysDiff >= 7;
                        break;
                    case 'monthly':
                        shouldProcess = daysDiff >= 30;
                        break;
                }

                if (shouldProcess) {
                    this.addTransaction({
                        date: today,
                        type: recurring.type,
                        category: recurring.category,
                        account: recurring.account,
                        description: recurring.description + ' (Recurring)',
                        amount: recurring.amount,
                        isRecurring: true
                    });

                    recurring.lastProcessed = today;
                    this.saveRecurringTransactions();
                }
            });
        } catch (error) {
            console.error('Error processing recurring transactions:', error);
        }
    }

    // ==================== ADVANCED FEATURES ====================

    // Assets/Net Worth
    handleAssetSubmit(e) {
        e.preventDefault();
        try {
            const nameInput = document.getElementById('asset-name');
            const typeInput = document.getElementById('asset-type');
            const valueInput = document.getElementById('asset-value');

            if (!nameInput?.value || !typeInput?.value || !valueInput?.value) {
                this.showNotification('Please fill in all fields', 'error');
                return;
            }

            const asset = {
                id: Date.now(),
                name: nameInput.value,
                type: typeInput.value,
                value: parseFloat(valueInput.value),
                createdDate: new Date().toISOString()
            };

            this.assets.push(asset);
            this.saveAssets();
            this.showNotification('Asset added successfully! 💎', 'success');
            e.target.reset();

            const modal = document.getElementById('asset-modal');
            if (modal) modal.classList.remove('show');
        } catch (error) {
            console.error('Error adding asset:', error);
            this.showNotification('Error adding asset', 'error');
        }
    }

    renderAssets() {
        try {
            const container = document.getElementById('asset-list');
            if (!container) return;

            container.innerHTML = '';

            if (this.assets.length === 0) {
                container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light);">Add your assets to track net worth!</p>';
                return;
            }

            let totalAssets = 0;
            this.assets.forEach(asset => {
                totalAssets += asset.value;

                const assetEl = document.createElement('div');
                assetEl.className = 'asset-item';
                const emoji = asset.type === 'loan' ? '📊' : asset.type === 'credit' ? '💳' : '💰';
                assetEl.innerHTML = `
                    <div>
                        <div class="asset-name">${emoji} ${asset.name}</div>
                    </div>
                    <div style="text-align: right;">
                        <div class="asset-value">${this.settings.currency} ${this.formatAmount(asset.value)}</div>
                        <button onclick="app.deleteAsset(${asset.id})" style="background: none; border: none; color: #ef4444; cursor: pointer; font-size: 0.8rem;">Remove</button>
                    </div>
                `;
                container.appendChild(assetEl);
            });

            const netWorthEl = document.getElementById('total-net-worth');
            if (netWorthEl) {
                netWorthEl.textContent = this.settings.currency + ' ' + this.formatAmount(totalAssets);
            }
        } catch (error) {
            console.error('Error rendering assets:', error);
        }
    }

    deleteAsset(id) {
        if (confirm('Delete this asset?')) {
            this.assets = this.assets.filter(a => a.id !== id);
            this.saveAssets();
        }
    }

    // Savings Goals
    handleGoalSubmit(e) {
        e.preventDefault();
        try {
            const nameInput = document.getElementById('goal-name');
            const targetInput = document.getElementById('goal-target');
            const deadlineInput = document.getElementById('goal-deadline');
            const currentInput = document.getElementById('goal-current');

            if (!nameInput?.value || !targetInput?.value || !deadlineInput?.value) {
                this.showNotification('Please fill in all required fields', 'error');
                return;
            }

            const goal = {
                id: Date.now(),
                name: nameInput.value,
                target: parseFloat(targetInput.value),
                deadline: deadlineInput.value,
                current: parseFloat(currentInput?.value || 0),
                createdDate: new Date().toISOString()
            };

            this.goals.push(goal);
            this.saveGoals();
            this.showNotification('Savings goal created! 🎖️', 'success');
            e.target.reset();

            const modal = document.getElementById('goal-modal');
            if (modal) modal.classList.remove('show');
        } catch (error) {
            console.error('Error creating goal:', error);
            this.showNotification('Error creating goal', 'error');
        }
    }

    renderGoals() {
        try {
            const container = document.getElementById('goals-list');
            if (!container) return;

            container.innerHTML = '';

            if (this.goals.length === 0) {
                container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light);">Set savings goals to track your progress!</p>';
                return;
            }

            this.goals.forEach(goal => {
                const percentage = Math.min((goal.current / goal.target) * 100, 100);
                const remaining = Math.max(goal.target - goal.current, 0);
                const daysLeft = Math.ceil((new Date(goal.deadline + '-01') - new Date()) / (1000 * 60 * 60 * 24));

                const goalEl = document.createElement('div');
                goalEl.className = 'goal-card';
                goalEl.innerHTML = `
                    <div class="goal-name">${goal.name}</div>
                    <div class="goal-progress-bar">
                        <div class="goal-progress-fill" style="width: ${percentage}%"></div>
                    </div>
                    <div class="goal-stats">
                        <span>${this.settings.currency}${this.formatAmount(goal.current)} / ${this.settings.currency}${this.formatAmount(goal.target)}</span>
                        <span>${percentage.toFixed(0)}%</span>
                    </div>
                    <p style="font-size: 0.75rem; color: var(--text-light); margin: 8px 0 0 0;">
                        ${remaining > 0 ? `${this.settings.currency}${this.formatAmount(remaining)} remaining` : '✅ Goal reached!'} • ${daysLeft > 0 ? daysLeft + ' days' : 'Overdue'}
                    </p>
                    <button onclick="app.deleteGoal(${goal.id})" style="background: none; border: none; color: #ef4444; cursor: pointer; font-size: 0.8rem; width: 100%; text-align: left; margin-top: 8px;">Delete Goal</button>
                `;
                container.appendChild(goalEl);
            });
        } catch (error) {
            console.error('Error rendering goals:', error);
        }
    }

    deleteGoal(id) {
        if (confirm('Delete this goal?')) {
            this.goals = this.goals.filter(g => g.id !== id);
            this.saveGoals();
        }
    }

    // Smart Budget Recommendations
    generateSmartRecommendations() {
        try {
            const container = document.getElementById('recommendations-list');
            if (!container) return;

            const last3Months = this.getLast3MonthsTransactions();
            const categories = {};

            last3Months.forEach(t => {
                if (t.type === 'expense') {
                    categories[t.category] = (categories[t.category] || 0) + t.amount;
                }
            });

            const recommendations = [];
            for (const [cat, amount] of Object.entries(categories)) {
                const avgMonthly = amount / 3;
                // Recommend 20% higher than current average
                const recommended = avgMonthly * 1.2;
                
                // Only show if spending is significant
                if (avgMonthly > 100) {
                    recommendations.push({
                        category: cat,
                        current: avgMonthly,
                        recommended: recommended
                    });
                }
            }

            recommendations.sort((a, b) => b.current - a.current);

            container.innerHTML = '';

            if (recommendations.length === 0) {
                container.innerHTML = '<p style="color: var(--text-light); text-align: center;">Not enough data yet. Keep tracking!</p>';
                return;
            }

            recommendations.slice(0, 5).forEach(rec => {
                const recEl = document.createElement('div');
                recEl.className = 'recommendation-item';
                recEl.innerHTML = `
                    <div class="recommendation-text">
                        <div class="recommendation-category">${rec.category}</div>
                        <div class="recommendation-amount">
                            Current avg: ${this.settings.currency}${this.formatAmount(rec.current)}/mo → Recommended: ${this.settings.currency}${this.formatAmount(rec.recommended)}/mo
                        </div>
                    </div>
                    <div class="recommendation-action">
                        <button class="btn-accept-rec" onclick="app.createBudgetFromRecommendation('${rec.category}', ${rec.recommended})">
                            Accept
                        </button>
                    </div>
                `;
                container.appendChild(recEl);
            });
        } catch (error) {
            console.error('Error generating recommendations:', error);
        }
    }

    createBudgetFromRecommendation(category, amount) {
        const existing = this.budgets.find(b => b.category === category);
        if (existing) {
            this.showNotification(`Budget for ${category} already exists!`, 'warning');
            return;
        }

        const budget = {
            id: Date.now(),
            category: category,
            amount: Math.round(amount),
            alert: 80,
            createdDate: new Date().toISOString()
        };

        this.budgets.push(budget);
        this.saveBudgets();
        this.showNotification(`Budget created for ${category}! 🎯`, 'success');
    }

    getLast3MonthsTransactions() {
        const now = new Date();
        const threeMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 3, 1);
        
        return this.transactions.filter(t => {
            const date = new Date(t.date);
            return date >= threeMonthsAgo;
        });
    }

    // Spending Trends Chart
    generateTrendsChart() {
        try {
            const ctx = document.getElementById('spending-trends-chart');
            if (!ctx) return;

            if (window.spendingTrendsChartInstance) {
                window.spendingTrendsChartInstance.destroy();
            }

            const last6Months = [];
            for (let i = 5; i >= 0; i--) {
                const date = new Date();
                date.setMonth(date.getMonth() - i);
                last6Months.push(date);
            }

            const monthlyData = {};
            last6Months.forEach(date => {
                const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
                monthlyData[key] = 0;
            });

            this.transactions.forEach(t => {
                if (t.type === 'expense') {
                    const dateKey = t.date.slice(0, 7);
                    if (monthlyData.hasOwnProperty(dateKey)) {
                        monthlyData[dateKey] += t.amount;
                    }
                }
            });

            const labels = Object.keys(monthlyData).map(k => {
                const [year, month] = k.split('-');
                return new Date(year, parseInt(month) - 1).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
            });
            const data = Object.values(monthlyData);

            window.spendingTrendsChartInstance = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Monthly Expenses',
                        data: data,
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#ef4444',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointRadius: 5
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: true, position: 'top' } },
                    scales: {
                        y: { beginAtZero: true, ticks: { callback: (val) => this.settings.currency + val } }
                    }
                }
            });
        } catch (error) {
            console.error('Error generating trends chart:', error);
        }
    }

    // PDF Report Generation (simplified)
    generateMonthlyPDF() {
        this.showNotification('PDF generation will be available in next update! 📄', 'info');
    }

    generateYearlyPDF() {
        this.showNotification('Yearly PDF export coming soon! 📊', 'info');
    }

    generateBudgetAnalysisPDF() {
        this.showNotification('Budget analysis PDF will be added! 🎯', 'info');
    }

    // ==================== DASHBOARD ====================
    updateDashboard() {
        try {
            this.updateAccountCards();
            this.updateQuickStats();
            this.renderBudgets();
            this.updateInsights();
            // Render small dashboard expense pie for quick tracking
            this.renderExpensePieDashboard();
            // Advanced features
            this.renderAssets();
            this.renderGoals();
            this.generateSmartRecommendations();
            this.generateTrendsChart();
        } catch (error) {
            console.error('Error updating dashboard:', error);
        }
    }

    updateAccountCards() {
        try {
            // SBI
            const sbiBalance = this.getAccountBalance('SBI');
            const sbiIncome = this.getAccountIncome('SBI');
            const sbiExpense = this.getAccountExpenses('SBI');

            const sbiBalanceEl = document.getElementById('sbi-balance');
            const sbiIncomeEl = document.getElementById('sbi-income');
            const sbiExpenseEl = document.getElementById('sbi-expense');

            if (sbiBalanceEl) sbiBalanceEl.textContent = this.settings.currency + ' ' + this.formatAmount(sbiBalance);
            if (sbiIncomeEl) sbiIncomeEl.textContent = '+ ' + this.settings.currency + ' ' + this.formatAmount(sbiIncome);
            if (sbiExpenseEl) sbiExpenseEl.textContent = '- ' + this.settings.currency + ' ' + this.formatAmount(sbiExpense);

            // ICICI
            const iciciBalance = this.getAccountBalance('ICICI');
            const iciciIncome = this.getAccountIncome('ICICI');
            const iciciExpense = this.getAccountExpenses('ICICI');

            const iciciBalanceEl = document.getElementById('icici-balance');
            const iciciIncomeEl = document.getElementById('icici-income');
            const iciciExpenseEl = document.getElementById('icici-expense');

            if (iciciBalanceEl) iciciBalanceEl.textContent = this.settings.currency + ' ' + this.formatAmount(iciciBalance);
            if (iciciIncomeEl) iciciIncomeEl.textContent = '+ ' + this.settings.currency + ' ' + this.formatAmount(iciciIncome);
            if (iciciExpenseEl) iciciExpenseEl.textContent = '- ' + this.settings.currency + ' ' + this.formatAmount(iciciExpense);

            // Total
            const totalBalance = sbiBalance + iciciBalance;
            const totalIncome = sbiIncome + iciciIncome;
            const totalExpense = sbiExpense + iciciExpense;

            const totalBalanceEl = document.getElementById('total-balance');
            const totalIncomeEl = document.getElementById('total-income');
            const totalExpenseEl = document.getElementById('total-expense');

            if (totalBalanceEl) totalBalanceEl.textContent = this.settings.currency + ' ' + this.formatAmount(totalBalance);
            if (totalIncomeEl) totalIncomeEl.textContent = '+ ' + this.settings.currency + ' ' + this.formatAmount(totalIncome);
            if (totalExpenseEl) totalExpenseEl.textContent = '- ' + this.settings.currency + ' ' + this.formatAmount(totalExpense);
        } catch (error) {
            console.error('Error updating account cards:', error);
        }
    }

    updateQuickStats() {
        try {
            const currentMonth = this.getCurrentMonthTransactions();

            const countEl = document.getElementById('monthly-transactions');
            if (countEl) countEl.textContent = currentMonth.length;

            const monthlyExpenses = currentMonth
                .filter(t => t.type === 'expense')
                .reduce((sum, t) => sum + t.amount, 0);

            const daysInMonth = new Date().getDate();
            const dailyAvg = monthlyExpenses / daysInMonth;

            const avgEl = document.getElementById('daily-avg-expense');
            if (avgEl) avgEl.textContent = this.settings.currency + ' ' + this.formatAmount(dailyAvg);

            const highestTransaction = currentMonth.reduce((max, t) => t.amount > (max.amount || 0) ? t : max, {});

            const highestEl = document.getElementById('highest-transaction');
            if (highestEl) highestEl.textContent = this.settings.currency + ' ' + this.formatAmount(highestTransaction.amount || 0);
        } catch (error) {
            console.error('Error updating quick stats:', error);
        }
    }

    updateInsights() {
        try {
            const insights = this.getSmartInsights();

            const trendEl = document.getElementById('spending-trend');
            const categoryEl = document.getElementById('top-category');
            const rateEl = document.getElementById('savings-rate');

            if (trendEl) trendEl.textContent = insights.trend + '%';
            if (categoryEl) categoryEl.textContent = insights.topCategory;
            if (rateEl) rateEl.textContent = insights.savingsRate + '%';
        } catch (error) {
            console.error('Error updating insights:', error);
        }
    }

    getSmartInsights() {
        try {
            const current = this.getCurrentMonthTransactions();
            const previous = this.getPreviousMonthTransactions();

            const currentSpending = current
                .filter(t => t.type === 'expense')
                .reduce((sum, t) => sum + t.amount, 0);

            const previousSpending = previous
                .filter(t => t.type === 'expense')
                .reduce((sum, t) => sum + t.amount, 0);

            const trend = previousSpending 
                ? (((currentSpending - previousSpending) / previousSpending) * 100).toFixed(1)
                : 0;

            const categories = {};
            current.forEach(t => {
                if (t.type === 'expense') {
                    categories[t.category] = (categories[t.category] || 0) + t.amount;
                }
            });

            const topCategory = Object.entries(categories).length > 0
                ? Object.entries(categories).sort((a, b) => b[1] - a[1])[0][0]
                : 'N/A';

            const income = current.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
            const savings = income - currentSpending;
            const savingsRate = income > 0 ? (savings / income * 100).toFixed(0) : 0;

            return {
                trend,
                topCategory,
                savingsRate
            };
        } catch (error) {
            console.error('Error calculating insights:', error);
            return { trend: 0, topCategory: 'N/A', savingsRate: 0 };
        }
    }

    // ==================== CALCULATIONS ====================
    getAccountBalance(account) {
        return this.transactions
            .filter(t => t.account === account)
            .reduce((balance, t) => {
                return t.type === 'income' ? balance + t.amount : balance - t.amount;
            }, 0);
    }

    getAccountIncome(account) {
        return this.transactions
            .filter(t => t.account === account && t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0);
    }

    getAccountExpenses(account) {
        return this.transactions
            .filter(t => t.account === account && t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0);
    }

    getCurrentMonthTransactions() {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();
        return this.transactions.filter(t => {
            const date = new Date(t.date);
            return date.getFullYear() === year && date.getMonth() === month;
        });
    }

    getPreviousMonthTransactions() {
        const now = new Date();
        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const lastDay = new Date(now.getFullYear(), now.getMonth(), 0);

        return this.transactions.filter(t => {
            const date = new Date(t.date);
            return date >= lastMonth && date <= lastDay;
        });
    }

    // ==================== DASHBOARD PIE (Expenses) ====================
    renderExpensePieDashboard() {
        try {
            const ctx = document.getElementById('expense-pie-dashboard');
            if (!ctx) return;

            if (window.expensePieChartInstance) {
                window.expensePieChartInstance.destroy();
            }

            // Use current month's expenses for dashboard pie
            const transactions = this.getCurrentMonthTransactions();
            const categories = {};
            transactions.forEach(t => {
                if (t.type === 'expense') {
                    const key = t.category || 'Other';
                    categories[key] = (categories[key] || 0) + t.amount;
                }
            });

            const labels = Object.keys(categories);
            const data = Object.values(categories);

            if (labels.length === 0) {
                // Show a tiny placeholder donut with gray slice
                window.expensePieChartInstance = new Chart(ctx, {
                    type: 'doughnut',
                    data: {
                        labels: ['No data'],
                        datasets: [{ data: [1], backgroundColor: ['#e5e7eb'] }]
                    },
                    options: { plugins: { legend: { display: false } }, cutout: '70%' }
                });
                return;
            }

            const palette = ['#667eea', '#f093fb', '#f5576c', '#10b981', '#f59e0b', '#4facfe', '#43e97b', '#fa75a6', '#ffa502', '#00f2fe'];

            window.expensePieChartInstance = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: labels,
                    datasets: [{
                        data: data,
                        backgroundColor: palette.slice(0, labels.length),
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    cutout: '60%'
                }
            });
        } catch (error) {
            console.error('Error rendering expense pie dashboard:', error);
        }
    }

    // ==================== REPORTS ====================
    generateMonthlyReport() {
        try {
            const monthInput = document.getElementById('report-month')?.value;
            if (!monthInput) return;

            const [year, month] = monthInput.split('-');
            const monthTransactions = this.transactions.filter(t => {
                const date = new Date(t.date);
                return date.getFullYear() === parseInt(year) && date.getMonth() === parseInt(month) - 1;
            });

            const totalIncome = monthTransactions
                .filter(t => t.type === 'income')
                .reduce((sum, t) => sum + t.amount, 0);

            const totalExpense = monthTransactions
                .filter(t => t.type === 'expense')
                .reduce((sum, t) => sum + t.amount, 0);

            const netSavings = totalIncome - totalExpense;

            const incomeEl = document.getElementById('report-income');
            const expenseEl = document.getElementById('report-expense');
            const netEl = document.getElementById('report-net');

            if (incomeEl) incomeEl.textContent = this.settings.currency + ' ' + this.formatAmount(totalIncome);
            if (expenseEl) expenseEl.textContent = this.settings.currency + ' ' + this.formatAmount(totalExpense);
            if (netEl) netEl.textContent = this.settings.currency + ' ' + this.formatAmount(netSavings);

            this.generateIncomeBreakdown(monthTransactions);
            this.generateExpenseBreakdown(monthTransactions);
            this.generateAccountSummary(monthTransactions);

            this.renderCategoryChart(monthTransactions);
            this.renderIncomeExpenseChart(monthTransactions);

            // Generate YoY comparison
            this.generateYoYComparison(parseInt(year), parseInt(month), monthTransactions);
        } catch (error) {
            console.error('Error generating monthly report:', error);
            this.showNotification('Error generating report', 'error');
        }
    }

    generateYoYComparison(currentYear, currentMonth, currentMonthTransactions) {
        try {
            const yoySection = document.getElementById('yoy-comparison-section');
            if (!yoySection) return;

            const previousYear = currentYear - 1;
            const previousMonthTransactions = this.transactions.filter(t => {
                const date = new Date(t.date);
                return date.getFullYear() === previousYear && date.getMonth() === currentMonth - 1;
            });

            // Calculate current month values
            const currentIncome = currentMonthTransactions
                .filter(t => t.type === 'income')
                .reduce((sum, t) => sum + t.amount, 0);

            const currentExpense = currentMonthTransactions
                .filter(t => t.type === 'expense')
                .reduce((sum, t) => sum + t.amount, 0);

            const currentSavings = currentIncome - currentExpense;

            // Calculate previous year values
            const previousIncome = previousMonthTransactions
                .filter(t => t.type === 'income')
                .reduce((sum, t) => sum + t.amount, 0);

            const previousExpense = previousMonthTransactions
                .filter(t => t.type === 'expense')
                .reduce((sum, t) => sum + t.amount, 0);

            const previousSavings = previousIncome - previousExpense;

            // Helper function to calculate percentage change
            const getPercentageChange = (current, previous) => {
                if (previous === 0) return current > 0 ? 100 : 0;
                return ((current - previous) / Math.abs(previous)) * 100;
            };

            const incomeChange = getPercentageChange(currentIncome, previousIncome);
            const expenseChange = getPercentageChange(currentExpense, previousExpense);
            const savingsChange = getPercentageChange(currentSavings, previousSavings);

            // Helper function to get change class and arrow
            const getChangeIndicator = (change) => {
                if (change > 0) {
                    return { class: 'increase', arrow: '📈', symbol: '+' };
                } else if (change < 0) {
                    return { class: 'decrease', arrow: '📉', symbol: '' };
                } else {
                    return { class: 'neutral', arrow: '➜', symbol: '' };
                }
            };

            const incomeIndicator = getChangeIndicator(incomeChange);
            const expenseIndicator = getChangeIndicator(expenseChange);
            const savingsIndicator = getChangeIndicator(savingsChange);

            // Update YoY display
            document.getElementById('yoy-income-current').textContent = this.formatAmount(currentIncome);
            document.getElementById('yoy-income-previous').textContent = this.formatAmount(previousIncome);
            const incomeChangeSpan = document.getElementById('yoy-income-change');
            incomeChangeSpan.textContent = `${incomeIndicator.arrow} ${incomeIndicator.symbol}${Math.abs(incomeChange).toFixed(1)}%`;
            incomeChangeSpan.className = `yoy-change ${incomeIndicator.class}`;

            document.getElementById('yoy-expense-current').textContent = this.formatAmount(currentExpense);
            document.getElementById('yoy-expense-previous').textContent = this.formatAmount(previousExpense);
            const expenseChangeSpan = document.getElementById('yoy-expense-change');
            expenseChangeSpan.textContent = `${expenseIndicator.arrow} ${expenseIndicator.symbol}${Math.abs(expenseChange).toFixed(1)}%`;
            expenseChangeSpan.className = `yoy-change ${expenseIndicator.class}`;

            document.getElementById('yoy-savings-current').textContent = this.formatAmount(currentSavings);
            document.getElementById('yoy-savings-previous').textContent = this.formatAmount(previousSavings);
            const savingsChangeSpan = document.getElementById('yoy-savings-change');
            savingsChangeSpan.textContent = `${savingsIndicator.arrow} ${savingsIndicator.symbol}${Math.abs(savingsChange).toFixed(1)}%`;
            savingsChangeSpan.className = `yoy-change ${savingsIndicator.class}`;

            // Generate highlights
            const highlightsBox = document.getElementById('report-highlights');
            const highlights = [];

            // Find best and worst spending categories
            const currentExpenseByCategory = {};
            currentMonthTransactions
                .filter(t => t.type === 'expense')
                .forEach(t => {
                    currentExpenseByCategory[t.category] = (currentExpenseByCategory[t.category] || 0) + t.amount;
                });

            const maxExpenseCategory = Object.entries(currentExpenseByCategory)
                .sort((a, b) => b[1] - a[1])[0];

            if (maxExpenseCategory) {
                highlights.push(`<div class="highlight-item">
                    💸 <strong>Top Spend:</strong> ${maxExpenseCategory[0]} (₹${this.formatAmount(maxExpenseCategory[1])})
                </div>`);
            }

            // Income vs Expense insight
            if (currentIncome > currentExpense) {
                const savingsPercentage = ((currentSavings / currentIncome) * 100).toFixed(1);
                highlights.push(`<div class="highlight-item">
                    ✓ <strong>Savings Rate:</strong> ${savingsPercentage}% of income saved
                </div>`);
            } else if (currentIncome < currentExpense) {
                highlights.push(`<div class="highlight-item">
                    ⚠️ <strong>Alert:</strong> Expenses exceeded income by ₹${this.formatAmount(currentExpense - currentIncome)}
                </div>`);
            }

            // YoY insight
            if (incomeChange > 10) {
                highlights.push(`<div class="highlight-item">
                    📈 <strong>Income Up:</strong> ${incomeChange.toFixed(1)}% compared to last year
                </div>`);
            } else if (expenseChange < -10) {
                highlights.push(`<div class="highlight-item">
                    🎉 <strong>Expenses Down:</strong> ${Math.abs(expenseChange).toFixed(1)}% compared to last year
                </div>`);
            }

            if (highlights.length > 0) {
                highlightsBox.innerHTML = highlights.join('');
            } else {
                highlightsBox.innerHTML = '<div class="highlight-item">📊 <strong>Steady:</strong> Similar spending pattern to last year</div>';
            }

            // Show/hide YoY section based on whether we have previous year data
            yoySection.style.display = previousMonthTransactions.length > 0 ? 'block' : 'none';
        } catch (error) {
            console.error('Error generating YoY comparison:', error);
        }
    }

    generateIncomeBreakdown(transactions) {
        try {
            const incomeTransactions = transactions.filter(t => t.type === 'income');
            const breakdown = {};

            incomeTransactions.forEach(t => {
                breakdown[t.category] = (breakdown[t.category] || 0) + t.amount;
            });

            const totalIncome = Object.values(breakdown).reduce((a, b) => a + b, 0);

            const tbody = document.getElementById('income-breakdown');
            if (!tbody) return;

            tbody.innerHTML = '';

            Object.entries(breakdown).forEach(([category, amount]) => {
                const percentage = ((amount / totalIncome) * 100).toFixed(1);
                const row = document.createElement('tr');
                const emoji = this.getCategoryEmoji(category, 'income');

                row.innerHTML = `
                    <td>${emoji} ${category}</td>
                    <td>${this.settings.currency} ${this.formatAmount(amount)}</td>
                    <td>${percentage}%</td>
                `;
                tbody.appendChild(row);
            });
        } catch (error) {
            console.error('Error generating income breakdown:', error);
        }
    }

    generateExpenseBreakdown(transactions) {
        try {
            const expenseTransactions = transactions.filter(t => t.type === 'expense');
            const breakdown = {};

            expenseTransactions.forEach(t => {
                breakdown[t.category] = (breakdown[t.category] || 0) + t.amount;
            });

            const totalExpense = Object.values(breakdown).reduce((a, b) => a + b, 0);

            const tbody = document.getElementById('expense-breakdown');
            if (!tbody) return;

            tbody.innerHTML = '';

            Object.entries(breakdown).forEach(([category, amount]) => {
                const percentage = ((amount / totalExpense) * 100).toFixed(1);
                const row = document.createElement('tr');
                const emoji = this.getCategoryEmoji(category, 'expense');

                row.innerHTML = `
                    <td>${emoji} ${category}</td>
                    <td>${this.settings.currency} ${this.formatAmount(amount)}</td>
                    <td>${percentage}%</td>
                `;
                tbody.appendChild(row);
            });
        } catch (error) {
            console.error('Error generating expense breakdown:', error);
        }
    }

    generateAccountSummary(transactions) {
        try {
            const accounts = ['SBI', 'ICICI'];
            const tbody = document.getElementById('account-summary');
            if (!tbody) return;

            tbody.innerHTML = '';

            accounts.forEach(account => {
                const accountTransactions = transactions.filter(t => t.account === account);

                const income = accountTransactions
                    .filter(t => t.type === 'income')
                    .reduce((sum, t) => sum + t.amount, 0);

                const expense = accountTransactions
                    .filter(t => t.type === 'expense')
                    .reduce((sum, t) => sum + t.amount, 0);

                const net = income - expense;

                const row = document.createElement('tr');
                row.innerHTML = `
                    <td><strong>${account}</strong></td>
                    <td><span class="transaction-amount income">+ ${this.settings.currency} ${this.formatAmount(income)}</span></td>
                    <td><span class="transaction-amount expense">- ${this.settings.currency} ${this.formatAmount(expense)}</span></td>
                    <td><strong>${this.settings.currency} ${this.formatAmount(net)}</strong></td>
                `;
                tbody.appendChild(row);
            });
        } catch (error) {
            console.error('Error generating account summary:', error);
        }
    }

    renderCategoryChart(transactions) {
        try {
            const ctx = document.getElementById('categoryChart');
            if (!ctx) return;

            if (window.categoryChartInstance) {
                window.categoryChartInstance.destroy();
            }

            const categories = {};
            transactions.forEach(t => {
                if (t.type === 'expense') {
                    categories[t.category] = (categories[t.category] || 0) + t.amount;
                }
            });

            const labels = Object.keys(categories);
            const data = Object.values(categories);

            const colors = [
                '#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe',
                '#00f2fe', '#43e97b', '#fa75a6', '#fa7231', '#ffa502'
            ];

            window.categoryChartInstance = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: labels,
                    datasets: [{
                        data: data,
                        backgroundColor: colors.slice(0, labels.length),
                        borderColor: '#fff',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        } catch (error) {
            console.error('Error rendering category chart:', error);
        }
    }

    renderIncomeExpenseChart(transactions) {
        try {
            const ctx = document.getElementById('incomeExpenseChart');
            if (!ctx) return;

            if (window.incomeExpenseChartInstance) {
                window.incomeExpenseChartInstance.destroy();
            }

            const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
            const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

            window.incomeExpenseChartInstance = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['Income', 'Expenses'],
                    datasets: [{
                        label: 'Amount',
                        data: [income, expense],
                        backgroundColor: ['#10b981', '#ef4444'],
                        borderColor: ['#059669', '#dc2626'],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        } catch (error) {
            console.error('Error rendering income/expense chart:', error);
        }
    }

    // ==================== EXPORT & BACKUP ====================
    exportToCSV() {
        try {
            const monthFilter = document.getElementById('transaction-filter-month')?.value || '';
            const typeFilter = document.getElementById('transaction-filter-type')?.value || 'all';
            const accountFilter = document.getElementById('transaction-filter-account')?.value || 'all';

            let transactions = this.transactions;

            if (monthFilter) {
                const [year, month] = monthFilter.split('-');
                transactions = transactions.filter(t => {
                    const date = new Date(t.date);
                    return date.getFullYear() === parseInt(year) && date.getMonth() === parseInt(month) - 1;
                });
            }

            if (typeFilter !== 'all') {
                transactions = transactions.filter(t => t.type === typeFilter);
            }

            if (accountFilter !== 'all') {
                transactions = transactions.filter(t => t.account === accountFilter);
            }

            const headers = ['Date', 'Type', 'Category', 'Account', 'Description', 'Amount'];
            const rows = transactions.map(t => [
                t.date,
                t.type,
                t.category,
                t.account,
                t.description || '',
                t.amount
            ]);

            let csv = headers.join(',') + '\n';
            rows.forEach(row => {
                csv += row.map(cell => `"${cell}"`).join(',') + '\n';
            });

            const blob = new Blob([csv], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `money-tracker-${new Date().toISOString().split('T')[0]}.csv`;
            a.click();

            this.showNotification('Data exported successfully! 📥', 'success');
        } catch (error) {
            console.error('Error exporting CSV:', error);
            this.showNotification('Error exporting data', 'error');
        }
    }

    backupData() {
        try {
            const data = {
                transactions: this.transactions,
                budgets: this.budgets,
                recurringTransactions: this.recurringTransactions,
                settings: this.settings,
                alerts: this.alerts,
                backup_date: new Date().toISOString(),
                version: '2.0'
            };

            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `money-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
            a.click();

            this.showNotification('Backup created successfully! 💾', 'success');
        } catch (error) {
            console.error('Error backing up data:', error);
            this.showNotification('Error creating backup', 'error');
        }
    }

    restoreData(e) {
        try {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    this.transactions = data.transactions || [];
                    this.budgets = data.budgets || [];
                    this.recurringTransactions = data.recurringTransactions || [];
                    this.settings = data.settings || this.settings;
                    this.alerts = data.alerts || [];

                    this.saveTransactions();
                    this.saveBudgets();
                    this.saveRecurringTransactions();
                    this.saveSettings();
                    this.saveAlerts();

                    this.renderTransactions();
                    this.renderBudgets();
                    this.updateDashboard();
                    this.applySettings();

                    this.showNotification('Data restored successfully! 📂', 'success');
                } catch (error) {
                    console.error('Error parsing backup file:', error);
                    this.showNotification('Invalid backup file format', 'error');
                }
            };
            reader.readAsText(file);

            e.target.value = '';
        } catch (error) {
            console.error('Error restoring data:', error);
            this.showNotification('Error restoring data', 'error');
        }
    }

    clearAllData() {
        try {
            if (confirm('Are you sure you want to delete ALL data? This cannot be undone!')) {
                this.transactions = [];
                this.budgets = [];
                this.recurringTransactions = [];
                this.alerts = [];

                this.saveTransactions();
                this.saveBudgets();
                this.saveRecurringTransactions();
                this.saveAlerts();

                this.renderTransactions();
                this.renderBudgets();
                this.updateDashboard();

                this.showNotification('All data cleared! 🗑️', 'success');
            }
        } catch (error) {
            console.error('Error clearing data:', error);
            this.showNotification('Error clearing data', 'error');
        }
    }

    // ==================== UTILITIES ====================
    setDefaultDates() {
        try {
            const today = new Date().toISOString().split('T')[0];
            const currentMonth = new Date().toISOString().slice(0, 7);

            const incomeDate = document.getElementById('income-date');
            const expenseDate = document.getElementById('expense-date');
            const reportMonth = document.getElementById('report-month');
            const filterMonth = document.getElementById('transaction-filter-month');

            if (incomeDate) incomeDate.value = today;
            if (expenseDate) expenseDate.value = today;
            if (reportMonth) reportMonth.value = currentMonth;
            if (filterMonth) filterMonth.value = currentMonth;

            // Start updating time display
            this.updateTimeDisplay();
            // Update time every second
            setInterval(() => this.updateTimeDisplay(), 1000);
        } catch (error) {
            console.error('Error setting default dates:', error);
        }
    }

    updateTimeDisplay() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
        const timeString = `Today at ${hours}:${minutes} ${ampm}`;

        const incomeTime = document.getElementById('income-time');
        const expenseTime = document.getElementById('expense-time');

        if (incomeTime) incomeTime.textContent = timeString;
        if (expenseTime) expenseTime.textContent = timeString;
    }

    formatAmount(amount) {
        return parseFloat(amount || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    formatDate(dateStr) {
        try {
            const options = { year: 'numeric', month: 'short', day: 'numeric' };
            return new Date(dateStr).toLocaleDateString('en-IN', options);
        } catch (e) {
            return dateStr;
        }
    }

    getCategoryEmoji(category, type) {
        const incomeEmojis = {
            'Salary': '💼',
            'Bonus': '🎁',
            'Freelance': '💻',
            'Investment': '📈',
            'Gift': '🎉',
            'Other': '📌'
        };

        const expenseEmojis = {
            'Food': '🍔',
            'Transport': '🚗',
            'Utilities': '💡',
            'Entertainment': '🎬',
            'Shopping': '🛍️',
            'Healthcare': '⚕️',
            'Education': '📚',
            'Insurance': '🛡️',
            'Other': '📌'
        };

        if (type === 'income') {
            return incomeEmojis[category] || '📌';
        } else {
            return expenseEmojis[category] || '📌';
        }
    }

    updateBudgetStatusBadge() {
        try {
            const categorySelect = document.getElementById('expense-category');
            const badge = document.getElementById('expense-budget-status');
            
            if (!categorySelect || !badge || !categorySelect.value) {
                badge.textContent = '';
                badge.className = 'budget-status-badge no-budget';
                return;
            }

            const category = categorySelect.value;
            const budget = this.budgets.find(b => b.category === category);
            
            if (!budget) {
                badge.textContent = 'No budget set';
                badge.className = 'budget-status-badge no-budget';
                return;
            }

            const spent = this.getSpentByCategory(category);
            const percentage = (spent / budget.amount) * 100;

            let statusClass = 'budget-ok';
            let statusText = '';

            if (percentage >= 100) {
                statusClass = 'budget-danger';
                statusText = `⚠️ Exceeded (${percentage.toFixed(0)}%)`;
            } else if (percentage >= budget.alert) {
                statusClass = 'budget-warning';
                statusText = `⚠️ ${percentage.toFixed(0)}% used`;
            } else {
                statusClass = 'budget-ok';
                const remaining = ((budget.amount - spent) / budget.amount * 100).toFixed(0);
                statusText = `✓ ${remaining}% remaining`;
            }

            badge.textContent = statusText;
            badge.className = `budget-status-badge ${statusClass}`;
        } catch (error) {
            console.error('Error updating budget status:', error);
        }
    }

    showSmartTips(type = 'expense') {
        try {
            const tipsContainer = document.getElementById(`${type}-tips`);
            if (!tipsContainer) return;

            const categorySelect = document.getElementById(`${type}-category`);
            if (!categorySelect || !categorySelect.value) {
                tipsContainer.classList.remove('show');
                return;
            }

            const category = categorySelect.value;
            const tips = [];

            // Get time-based suggestions
            const now = new Date();
            const hours = now.getHours();

            if (type === 'expense') {
                // Time-based category hints for expenses
                if (hours >= 6 && hours < 10) {
                    tips.push({ emoji: '🌅', text: '<strong>Morning:</strong> Breakfast time - Tiffen, liquid, snacks?' });
                } else if (hours >= 10 && hours < 12) {
                    tips.push({ emoji: '☕', text: '<strong>Late Morning:</strong> Looking for refreshments?' });
                } else if (hours >= 12 && hours < 14) {
                    tips.push({ emoji: '🍽️', text: '<strong>Lunch Time:</strong> Biryani, Fried rice, or snacks?' });
                } else if (hours >= 14 && hours < 17) {
                    tips.push({ emoji: '☀️', text: '<strong>Afternoon:</strong> Coffee break or snacks?' });
                } else if (hours >= 17 && hours < 20) {
                    tips.push({ emoji: '🚇', text: '<strong>Evening:</strong> Commute rush - Metro or bus?' });
                } else if (hours >= 20 && hours < 22) {
                    tips.push({ emoji: '🍱', text: '<strong>Dinner Time:</strong> Tiffen, Chakodi, or Punugulu?' });
                }

                // Add recent transaction info
                const recentSameCategory = this.transactions
                    .filter(t => t.type === 'expense' && t.category === category)
                    .slice(-3);

                if (recentSameCategory.length > 0) {
                    const amounts = recentSameCategory.map(t => t.amount).join(', ');
                    const lastAmount = recentSameCategory[recentSameCategory.length - 1].amount;
                    tips.push({ emoji: '📊', text: `<strong>Recent:</strong> Last ${category} was ₹${this.formatAmount(lastAmount)}` });
                }

                // Add spending today info
                const today = new Date().toISOString().split('T')[0];
                const todayExpenses = this.transactions
                    .filter(t => t.type === 'expense' && t.category === category && t.date === today)
                    .reduce((sum, t) => sum + t.amount, 0);

                if (todayExpenses > 0) {
                    tips.push({ emoji: '💰', text: `<strong>Today:</strong> Already spent ₹${this.formatAmount(todayExpenses)} on ${category}` });
                }
            } else if (type === 'income') {
                tips.push({ emoji: '💼', text: '<strong>Income Entry:</strong> Make sure to note the source!' });
                
                const recentIncome = this.transactions
                    .filter(t => t.type === 'income' && t.category === category)
                    .slice(-1);

                if (recentIncome.length > 0) {
                    const lastAmount = recentIncome[0].amount;
                    tips.push({ emoji: '📈', text: `<strong>Last ${category}:</strong> ₹${this.formatAmount(lastAmount)}` });
                }
            }

            // Render tips
            if (tips.length > 0) {
                tipsContainer.innerHTML = tips
                    .map(tip => `<div class="tip-item">${tip.emoji} ${tip.text}</div>`)
                    .join('');
                tipsContainer.classList.add('show');
            } else {
                tipsContainer.classList.remove('show');
            }
        } catch (error) {
            console.error('Error showing smart tips:', error);
        }
    }

    showNotification(message, type = 'success') {
        try {
            const notification = document.getElementById('notification');
            if (!notification) return;

            notification.textContent = message;
            notification.className = `notification show ${type}`;

            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        } catch (error) {
            console.error('Error showing notification:', error);
        }
    }
}

// ==================== APP INITIALIZATION ====================
let app;

document.addEventListener('DOMContentLoaded', () => {
    try {
        app = new MoneyTracker();
        console.log('Money Tracker Pro v2.0 - Initialized Successfully ✅');
    } catch (error) {
        console.error('Fatal error initializing app:', error);
        alert('Error initializing application. Please refresh the page.');
    }
});
