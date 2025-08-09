#!/bin/bash

# Demo Data Population Script for Personal Finance Tracker
# This script populates the application with sample data for demonstration

echo "🚀 Setting up demo data for Personal Finance Tracker..."

# Base URL (adjust if needed)
BASE_URL="http://localhost:5006/api"

# Create sample accounts
echo "📊 Creating sample accounts..."

curl -X POST "$BASE_URL/accounts" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Main Checking",
    "type": 0,
    "balance": 2500.00,
    "currency": "USD"
  }'

curl -X POST "$BASE_URL/accounts" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Savings Account",
    "type": 1,
    "balance": 15000.00,
    "currency": "USD"
  }'

curl -X POST "$BASE_URL/accounts" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Credit Card",
    "type": 2,
    "balance": -450.00,
    "currency": "USD"
  }'

# Add sample transactions
echo "💳 Creating sample transactions..."

# Income transactions
curl -X POST "$BASE_URL/transactions" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Monthly Salary",
    "amount": 4500.00,
    "type": 0,
    "date": "2025-01-01",
    "accountId": 1,
    "categoryId": 1,
    "notes": "January salary deposit"
  }'

curl -X POST "$BASE_URL/transactions" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Freelance Project",
    "amount": 1200.00,
    "type": 0,
    "date": "2025-01-15",
    "accountId": 1,
    "categoryId": 1,
    "notes": "Web development project"
  }'

# Expense transactions
curl -X POST "$BASE_URL/transactions" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Grocery Shopping",
    "amount": 127.83,
    "type": 1,
    "date": "2025-01-03",
    "accountId": 1,
    "categoryId": 2,
    "notes": "Weekly groceries at Whole Foods"
  }'

curl -X POST "$BASE_URL/transactions" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Gas Station",
    "amount": 45.20,
    "type": 1,
    "date": "2025-01-05",
    "accountId": 1,
    "categoryId": 3,
    "notes": "Shell gas station"
  }'

curl -X POST "$BASE_URL/transactions" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Netflix Subscription",
    "amount": 15.99,
    "type": 1,
    "date": "2025-01-01",
    "accountId": 3,
    "categoryId": 4,
    "notes": "Monthly streaming subscription"
  }'

curl -X POST "$BASE_URL/transactions" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Coffee Shop",
    "amount": 8.50,
    "type": 1,
    "date": "2025-01-06",
    "accountId": 1,
    "categoryId": 2,
    "notes": "Morning coffee and pastry"
  }'

curl -X POST "$BASE_URL/transactions" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Online Shopping",
    "amount": 89.99,
    "type": 1,
    "date": "2025-01-08",
    "accountId": 3,
    "categoryId": 5,
    "notes": "Amazon purchase - electronics"
  }'

curl -X POST "$BASE_URL/transactions" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Electric Bill",
    "amount": 156.78,
    "type": 1,
    "date": "2025-01-02",
    "accountId": 1,
    "categoryId": 6,
    "notes": "Monthly electricity bill"
  }'

# Create a custom category
echo "🏷️  Creating custom category..."

curl -X POST "$BASE_URL/categories" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Investments",
    "type": 0,
    "color": "#007bff"
  }'

# Add investment transaction
curl -X POST "$BASE_URL/transactions" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Stock Dividend",
    "amount": 250.00,
    "type": 0,
    "date": "2025-01-10",
    "accountId": 2,
    "categoryId": 7,
    "notes": "Quarterly dividend payment"
  }'

echo ""
echo "✅ Demo data setup complete!"
echo "🌐 Visit http://localhost:5006 to see your Personal Finance Tracker with sample data"
echo "📚 API Documentation available at: http://localhost:5006/swagger"
echo ""
echo "Sample accounts created:"
echo "  • Main Checking: $2,500.00"
echo "  • Savings Account: $15,000.00" 
echo "  • Credit Card: -$450.00"
echo ""
echo "Sample transactions: 10 transactions across various categories"