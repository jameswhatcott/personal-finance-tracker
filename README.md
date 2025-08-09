# Personal Finance Tracker

A full-stack personal finance tracking application built with **ASP.NET Core** and **Entity Framework Core**, demonstrating modern C# development practices and SQL database skills.

## 🚀 Features

- **Account Management**: Create and manage multiple financial accounts (Checking, Savings, Credit Card, Cash, Investment)
- **Transaction Tracking**: Record income, expenses, and transfers with categorization
- **Category System**: Organize transactions with color-coded categories 
- **Dashboard**: View account balances and recent transaction summaries
- **RESTful API**: Complete CRUD operations for all entities
- **Modern UI**: Responsive web interface with Bootstrap 5
- **Real-time Updates**: Dynamic frontend with JavaScript

## 🛠 Technology Stack

### Backend
- **ASP.NET Core 9.0** - Web API framework
- **Entity Framework Core** - Object-Relational Mapping (ORM)
- **In-Memory Database** - For demo purposes (easily configurable for SQL Server)
- **C# 12** - Latest language features
- **Swagger/OpenAPI** - API documentation

### Frontend
- **HTML5/CSS3** - Modern markup and styling
- **Bootstrap 5** - Responsive UI framework
- **JavaScript ES6+** - Dynamic client-side functionality
- **Font Awesome** - Icons and visual elements

## 📊 Database Schema

The application uses a well-structured relational database with the following entities:

- **Accounts**: Financial accounts with types and balances
- **Categories**: Income/expense categorization with color coding
- **Transactions**: Financial transactions linking accounts and categories
- **Budgets**: Budget tracking per category
- **Goals**: Financial goal setting

## 🏃 Getting Started

### Prerequisites
- .NET 9.0 SDK
- Any modern web browser

### Running the Application

1. Clone the repository
2. Navigate to the project directory:
   ```bash
   cd PersonalFinancetracker
   ```

3. Run the application:
   ```bash
   dotnet run
   ```

4. Open your browser and navigate to:
   - **Web UI**: `http://localhost:5006`
   - **API Documentation**: `http://localhost:5006/swagger`

## 📝 API Endpoints

### Accounts
- `GET /api/accounts` - Get all accounts
- `GET /api/accounts/{id}` - Get account by ID
- `POST /api/accounts` - Create new account
- `PUT /api/accounts/{id}` - Update account
- `DELETE /api/accounts/{id}` - Soft delete account

### Transactions
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/{id}` - Get transaction by ID
- `POST /api/transactions` - Create new transaction
- `DELETE /api/transactions/{id}` - Delete transaction

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/{id}` - Get category by ID
- `POST /api/categories` - Create new category
- `PUT /api/categories/{id}` - Update category
- `DELETE /api/categories/{id}` - Delete category

## 🎯 Portfolio Highlights

This project demonstrates proficiency in:

### C# & .NET Skills
- **Modern C# syntax** with nullable reference types
- **Dependency Injection** and service configuration
- **Async/await patterns** for database operations
- **Data annotations** for validation
- **LINQ** for data querying and transformation

### Database & SQL Skills
- **Entity Framework Core** with Code First approach
- **Database relationships** and foreign key constraints
- **Data seeding** and migration strategies
- **Query optimization** with Include statements
- **Soft delete patterns** for data integrity

### Web Development
- **RESTful API design** following HTTP conventions
- **DTO pattern** for clean data transfer
- **Error handling** and validation
- **CORS configuration** for frontend integration
- **Static file serving** for SPA hosting

### Architecture & Best Practices
- **Clean separation of concerns** (Controllers, Models, DTOs, Data)
- **Repository pattern** through DbContext
- **Configuration management** with appsettings
- **Environment-specific settings**
- **Swagger documentation** for API discovery

## 🔧 Configuration

The application uses an in-memory database by default for easy demonstration. To switch to SQL Server:

1. Update `appsettings.json` with your connection string
2. Modify `Program.cs` to use `UseSqlServer` instead of `UseInMemoryDatabase`
3. Run migrations: `dotnet ef database update`

## 📈 Sample Data

The application comes pre-loaded with sample categories:
- **Income**: Salary
- **Expenses**: Food & Dining, Transportation, Entertainment, Shopping, Utilities

You can add accounts and transactions through the web interface to see the application in action.

## 🌟 Future Enhancements

Potential features to showcase additional skills:
- User authentication and authorization
- Reporting and analytics with charts
- Budget tracking and alerts
- File import/export (CSV, Excel)
- Mobile responsive PWA features
- Real-time notifications

---

**Built with ❤️ using ASP.NET Core and modern web technologies**