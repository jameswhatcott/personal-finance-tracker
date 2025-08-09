using System.ComponentModel.DataAnnotations;

namespace PersonalFinancetracker.Models
{
    public class Goal
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;
        
        [StringLength(500)]
        public string? Description { get; set; }
        
        [Range(0, double.MaxValue)]
        public decimal TargetAmount { get; set; }
        
        [Range(0, double.MaxValue)]
        public decimal CurrentAmount { get; set; }
        
        public DateTime? TargetDate { get; set; }
        
        public GoalStatus Status { get; set; } = GoalStatus.Active;
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }

    public enum GoalStatus
    {
        Active,
        Completed,
        Paused,
        Cancelled
    }
}