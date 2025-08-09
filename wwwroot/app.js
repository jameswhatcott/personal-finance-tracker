// API Base URL
const API_BASE = '/api';

// Global data
let accounts = [];
let categories = [];
let transactions = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Set today's date as default for transaction date
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('transactionDate').value = today;
    
    // Load initial data
    loadDashboard();
});

// Navigation
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Show selected section
    document.getElementById(sectionName).style.display = 'block';
    
    // Load section data
    switch(sectionName) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'accounts':
            loadAccounts();
            break;
        case 'transactions':
            loadTransactions();
            break;
        case 'categories':
            loadCategories();
            break;
    }
}

// Dashboard functions
async function loadDashboard() {
    try {
        await Promise.all([
            loadAccounts(),
            loadTransactions(),
            loadCategories()
        ]);
        
        updateDashboardStats();
        displayRecentTransactions();
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

function updateDashboardStats() {
    const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);
    const totalAccountsCount = accounts.length;
    const totalTransactionsCount = transactions.length;
    
    // Calculate current month transactions
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const monthlyTransactions = transactions.filter(t => {
        const transactionDate = new Date(t.date);
        return transactionDate.getMonth() === currentMonth && 
               transactionDate.getFullYear() === currentYear;
    });
    
    const monthlyTotal = monthlyTransactions.reduce((sum, transaction) => {
        return transaction.type === 0 ? sum + transaction.amount : sum - transaction.amount;
    }, 0);
    
    document.getElementById('totalBalance').textContent = formatCurrency(totalBalance);
    document.getElementById('totalAccounts').textContent = totalAccountsCount;
    document.getElementById('totalTransactions').textContent = totalTransactionsCount;
    document.getElementById('monthlyTotal').textContent = formatCurrency(monthlyTotal);
}

function displayRecentTransactions() {
    const recentTransactions = transactions
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);
    
    const container = document.getElementById('recentTransactions');
    
    if (recentTransactions.length === 0) {
        container.innerHTML = '<p class="text-muted">No transactions found.</p>';
        return;
    }
    
    const transactionsHtml = recentTransactions.map(transaction => `
        <div class="transaction-item">
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <strong>${transaction.description}</strong>
                    <small class="text-muted d-block">${transaction.categoryName} • ${transaction.accountName}</small>
                    <small class="text-muted">${formatDate(transaction.date)}</small>
                </div>
                <div class="transaction-amount ${getTransactionTypeClass(transaction.type)}">
                    ${formatCurrency(transaction.amount)}
                </div>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = transactionsHtml;
}

// Account functions
async function loadAccounts() {
    try {
        const response = await fetch(`${API_BASE}/accounts`);
        if (response.ok) {
            accounts = await response.json();
            displayAccounts();
            updateAccountDropdowns();
        } else {
            throw new Error('Failed to load accounts');
        }
    } catch (error) {
        console.error('Error loading accounts:', error);
        document.getElementById('accountsList').innerHTML = '<p class="text-danger">Error loading accounts</p>';
    }
}

function displayAccounts() {
    const container = document.getElementById('accountsList');
    
    if (accounts.length === 0) {
        container.innerHTML = '<p class="text-muted">No accounts found. Add your first account to get started!</p>';
        return;
    }
    
    const accountsHtml = accounts.map(account => `
        <div class="account-item">
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <h5 class="mb-1">${account.name}</h5>
                    <p class="mb-1 text-muted">${getAccountTypeName(account.type)}</p>
                    <small class="text-muted">Created: ${formatDate(account.createdAt)}</small>
                </div>
                <div class="text-end">
                    <h4 class="mb-0">${formatCurrency(account.balance)}</h4>
                    <small class="text-muted">${account.currency}</small>
                    <div class="mt-2">
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteAccount(${account.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = accountsHtml;
}

function updateAccountDropdowns() {
    const dropdown = document.getElementById('transactionAccount');
    dropdown.innerHTML = '<option value="">Select Account</option>';
    
    accounts.forEach(account => {
        const option = document.createElement('option');
        option.value = account.id;
        option.textContent = `${account.name} (${formatCurrency(account.balance)})`;
        dropdown.appendChild(option);
    });
}

// Transaction functions
async function loadTransactions() {
    try {
        const response = await fetch(`${API_BASE}/transactions`);
        if (response.ok) {
            transactions = await response.json();
            displayTransactions();
        } else {
            throw new Error('Failed to load transactions');
        }
    } catch (error) {
        console.error('Error loading transactions:', error);
        document.getElementById('transactionsList').innerHTML = '<p class="text-danger">Error loading transactions</p>';
    }
}

function displayTransactions() {
    const container = document.getElementById('transactionsList');
    
    if (transactions.length === 0) {
        container.innerHTML = '<p class="text-muted">No transactions found. Add your first transaction!</p>';
        return;
    }
    
    const transactionsHtml = `
        <div class="table-responsive">
            <table class="table table-hover">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Description</th>
                        <th>Category</th>
                        <th>Account</th>
                        <th>Amount</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${transactions.map(transaction => `
                        <tr>
                            <td>${formatDate(transaction.date)}</td>
                            <td>
                                <strong>${transaction.description}</strong>
                                ${transaction.notes ? `<br><small class="text-muted">${transaction.notes}</small>` : ''}
                            </td>
                            <td>
                                <span class="badge ${transaction.type === 0 ? 'bg-success' : 'bg-danger'}">
                                    ${transaction.categoryName}
                                </span>
                            </td>
                            <td>${transaction.accountName}</td>
                            <td>
                                <span class="transaction-amount ${getTransactionTypeClass(transaction.type)}">
                                    ${formatCurrency(transaction.amount)}
                                </span>
                            </td>
                            <td>
                                <button class="btn btn-sm btn-outline-danger" onclick="deleteTransaction(${transaction.id})">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
    
    container.innerHTML = transactionsHtml;
}

// Category functions
async function loadCategories() {
    try {
        const response = await fetch(`${API_BASE}/categories`);
        if (response.ok) {
            categories = await response.json();
            displayCategories();
            updateCategoryDropdowns();
        } else {
            throw new Error('Failed to load categories');
        }
    } catch (error) {
        console.error('Error loading categories:', error);
        document.getElementById('categoriesList').innerHTML = '<p class="text-danger">Error loading categories</p>';
    }
}

function displayCategories() {
    const container = document.getElementById('categoriesList');
    
    if (categories.length === 0) {
        container.innerHTML = '<p class="text-muted">No categories found.</p>';
        return;
    }
    
    const categoriesHtml = categories.map(category => `
        <div class="category-item">
            <div class="category-color" style="background-color: ${category.color}"></div>
            <div class="flex-grow-1">
                <strong>${category.name}</strong>
                <span class="badge ${category.type === 0 ? 'bg-success' : 'bg-danger'} ms-2">
                    ${category.type === 0 ? 'Income' : 'Expense'}
                </span>
            </div>
            <div>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteCategory(${category.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = categoriesHtml;
}

function updateCategoryDropdowns() {
    const dropdown = document.getElementById('transactionCategory');
    dropdown.innerHTML = '<option value="">Select Category</option>';
    
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.id;
        option.textContent = category.name;
        dropdown.appendChild(option);
    });
}

// Modal functions
function showAddAccountModal() {
    const modal = new bootstrap.Modal(document.getElementById('addAccountModal'));
    modal.show();
}

function showAddTransactionModal() {
    if (accounts.length === 0) {
        alert('Please add at least one account first.');
        return;
    }
    if (categories.length === 0) {
        alert('Please add at least one category first.');
        return;
    }
    
    const modal = new bootstrap.Modal(document.getElementById('addTransactionModal'));
    modal.show();
}

function showAddCategoryModal() {
    const modal = new bootstrap.Modal(document.getElementById('addCategoryModal'));
    modal.show();
}

// Add functions
async function addAccount() {
    const form = document.getElementById('addAccountForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const accountData = {
        name: document.getElementById('accountName').value,
        type: parseInt(document.getElementById('accountType').value),
        balance: parseFloat(document.getElementById('accountBalance').value),
        currency: document.getElementById('accountCurrency').value
    };
    
    try {
        const response = await fetch(`${API_BASE}/accounts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(accountData)
        });
        
        if (response.ok) {
            const modal = bootstrap.Modal.getInstance(document.getElementById('addAccountModal'));
            modal.hide();
            form.reset();
            loadAccounts();
            showMessage('Account added successfully!', 'success');
        } else {
            throw new Error('Failed to add account');
        }
    } catch (error) {
        console.error('Error adding account:', error);
        showMessage('Error adding account', 'danger');
    }
}

async function addTransaction() {
    const form = document.getElementById('addTransactionForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const transactionData = {
        description: document.getElementById('transactionDescription').value,
        amount: parseFloat(document.getElementById('transactionAmount').value),
        type: parseInt(document.getElementById('transactionType').value),
        date: document.getElementById('transactionDate').value,
        accountId: parseInt(document.getElementById('transactionAccount').value),
        categoryId: parseInt(document.getElementById('transactionCategory').value),
        notes: document.getElementById('transactionNotes').value
    };
    
    try {
        const response = await fetch(`${API_BASE}/transactions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(transactionData)
        });
        
        if (response.ok) {
            const modal = bootstrap.Modal.getInstance(document.getElementById('addTransactionModal'));
            modal.hide();
            form.reset();
            // Reset date to today
            document.getElementById('transactionDate').value = new Date().toISOString().split('T')[0];
            loadTransactions();
            loadAccounts(); // Reload to update balances
            showMessage('Transaction added successfully!', 'success');
        } else {
            throw new Error('Failed to add transaction');
        }
    } catch (error) {
        console.error('Error adding transaction:', error);
        showMessage('Error adding transaction', 'danger');
    }
}

async function addCategory() {
    const form = document.getElementById('addCategoryForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const categoryData = {
        name: document.getElementById('categoryName').value,
        type: parseInt(document.getElementById('categoryType').value),
        color: document.getElementById('categoryColor').value
    };
    
    try {
        const response = await fetch(`${API_BASE}/categories`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(categoryData)
        });
        
        if (response.ok) {
            const modal = bootstrap.Modal.getInstance(document.getElementById('addCategoryModal'));
            modal.hide();
            form.reset();
            loadCategories();
            showMessage('Category added successfully!', 'success');
        } else {
            throw new Error('Failed to add category');
        }
    } catch (error) {
        console.error('Error adding category:', error);
        showMessage('Error adding category', 'danger');
    }
}

// Delete functions
async function deleteAccount(id) {
    if (!confirm('Are you sure you want to delete this account?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/accounts/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            loadAccounts();
            showMessage('Account deleted successfully!', 'success');
        } else {
            throw new Error('Failed to delete account');
        }
    } catch (error) {
        console.error('Error deleting account:', error);
        showMessage('Error deleting account', 'danger');
    }
}

async function deleteTransaction(id) {
    if (!confirm('Are you sure you want to delete this transaction?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/transactions/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            loadTransactions();
            loadAccounts(); // Reload to update balances
            showMessage('Transaction deleted successfully!', 'success');
        } else {
            throw new Error('Failed to delete transaction');
        }
    } catch (error) {
        console.error('Error deleting transaction:', error);
        showMessage('Error deleting transaction', 'danger');
    }
}

async function deleteCategory(id) {
    if (!confirm('Are you sure you want to delete this category?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/categories/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            loadCategories();
            showMessage('Category deleted successfully!', 'success');
        } else {
            const errorText = await response.text();
            if (response.status === 400 && errorText.includes('transactions')) {
                showMessage('Cannot delete category that has associated transactions', 'warning');
            } else {
                throw new Error('Failed to delete category');
            }
        }
    } catch (error) {
        console.error('Error deleting category:', error);
        showMessage('Error deleting category', 'danger');
    }
}

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString();
}

function getAccountTypeName(type) {
    const types = ['Checking', 'Savings', 'Credit Card', 'Cash', 'Investment'];
    return types[type] || 'Unknown';
}

function getTransactionTypeClass(type) {
    switch(type) {
        case 0: return 'income';
        case 1: return 'expense';
        case 2: return 'transfer';
        default: return '';
    }
}

function showMessage(message, type) {
    // Create alert element
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // Insert at top of container
    const container = document.querySelector('.container');
    container.insertBefore(alert, container.firstChild);
    
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        if (alert.parentNode) {
            alert.remove();
        }
    }, 5000);
}