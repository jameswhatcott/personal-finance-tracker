using System.ComponentModel.DataAnnotations;

namespace PersonalFinancetracker.Models
{
    public class Budget
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;
        
        [Range(0, double.MaxValue)]
        public decimal Amount { get; set; }
        
        public int CategoryId { get; set; }
        public Category Category { get; set; } = null!;
        
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        
        public BudgetPeriod Period { get; set; }
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }

    public enum BudgetPeriod
    {
        Monthly,
        Quarterly,
        Yearly
    }
}