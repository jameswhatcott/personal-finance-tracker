using System.ComponentModel.DataAnnotations;
using PersonalFinancetracker.Models;  // ← Add this line

namespace PersonalFinancetracker.DTOs
{
    public class CreateTransactionDto
    {
        [Required]
        [StringLength(200)]
        public string Description { get; set; } = string.Empty;
        
        [Required]
        [Range(0.01, double.MaxValue)]
        public decimal Amount { get; set; }
        
        public TransactionType Type { get; set; }  // ← Now this will work
        
        public DateTime Date { get; set; } = DateTime.UtcNow;
        
        [Required]
        public int AccountId { get; set; }
        
        [Required]
        public int CategoryId { get; set; }
        
        [StringLength(500)]
        public string? Notes { get; set; }
    }
}