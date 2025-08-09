using System.ComponentModel.DataAnnotations;
using PersonalFinancetracker.Models;

namespace PersonalFinancetracker.DTOs
{
    public class CreateAccountDto
    {
        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;
        
        [Required]
        public AccountType Type { get; set; }
        
        [Range(0, double.MaxValue)]
        public decimal Balance { get; set; }
        
        [StringLength(3)]
        public string Currency { get; set; } = "USD";
    }
}