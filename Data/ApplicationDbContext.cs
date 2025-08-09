using Microsoft.EntityFrameworkCore;
using PersonalFinancetracker.Models;

namespace PersonalFinancetracker.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Account> Accounts { get; set; }
        public DbSet<Category> Categories { get; set; }
        public DbSet<Transaction> Transactions { get; set; }
        public DbSet<Budget> Budgets { get; set; }
        public DbSet<Goal> Goals { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure relationships
            modelBuilder.Entity<Transaction>()
                .HasOne(t => t.Account)
                .WithMany(a => a.Transactions)
                .HasForeignKey(t => t.AccountId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Transaction>()
                .HasOne(t => t.Category)
                .WithMany(c => c.Transactions)
                .HasForeignKey(t => t.CategoryId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Budget>()
                .HasOne(b => b.Category)
                .WithMany(c => c.Budgets)
                .HasForeignKey(b => b.CategoryId)
                .OnDelete(DeleteBehavior.Restrict);

            // Seed some default categories
            modelBuilder.Entity<Category>().HasData(
                new Category { Id = 1, Name = "Salary", Type = CategoryType.Income, Color = "#28a745" },
                new Category { Id = 2, Name = "Food & Dining", Type = CategoryType.Expense, Color = "#dc3545" },
                new Category { Id = 3, Name = "Transportation", Type = CategoryType.Expense, Color = "#fd7e14" },
                new Category { Id = 4, Name = "Entertainment", Type = CategoryType.Expense, Color = "#6f42c1" },
                new Category { Id = 5, Name = "Shopping", Type = CategoryType.Expense, Color = "#e83e8c" },
                new Category { Id = 6, Name = "Utilities", Type = CategoryType.Expense, Color = "#20c997" }
            );
        }
    }
}