using System.ComponentModel.DataAnnotations;

namespace PersonalFinancetracker.Models
{
    public class Transaction
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(200)]
        public string Description { get; set; } = string.Empty;
        
        [Required]
        [Range(0.01, double.MaxValue)]
        public decimal Amount { get; set; }
        
        public TransactionType Type { get; set; }
        
        public DateTime Date { get; set; } = DateTime.UtcNow;
        
        public int AccountId { get; set; }
        public Account Account { get; set; } = null!;
        
        public int CategoryId { get; set; }
        public Category Category { get; set; } = null!;
        
        [StringLength(500)]
        public string? Notes { get; set; }
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }

    public enum TransactionType
    {
        Income,
        Expense,
        Transfer
    }
}