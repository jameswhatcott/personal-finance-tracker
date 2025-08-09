using System.ComponentModel.DataAnnotations;

namespace PersonalFinancetracker.Models
{
    public class Account
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;
        
        [Required]
        public AccountType Type { get; set; }
        
        [Range(0, double.MaxValue)]
        public decimal Balance { get; set; }
        
        [StringLength(3)]
        public string Currency { get; set; } = "USD";
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        
        public bool IsActive { get; set; } = true;
        
        // Navigation properties
        public ICollection<Transaction> Transactions { get; set; } = new List<Transaction>();
    }

    public enum AccountType
    {
        Checking,
        Savings,
        CreditCard,
        Cash,
        Investment
    }
}