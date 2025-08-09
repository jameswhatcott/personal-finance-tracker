using System.ComponentModel.DataAnnotations;
using PersonalFinancetracker.Models;

namespace PersonalFinancetracker.DTOs
{
    public class CreateCategoryDto
    {
        [Required]
        [StringLength(50, ErrorMessage = "Category name cannot exceed 50 characters")]
        public string Name { get; set; } = string.Empty;

        [Required]
        public CategoryType Type { get; set; }

        [StringLength(7, ErrorMessage = "Color must be a valid hex color code")]
        [RegularExpression(@"^#[0-9A-Fa-f]{6}$", ErrorMessage = "Color must be a valid hex color code (e.g., #FF0000)")]
        public string Color { get; set; } = "#000000";

        public int? ParentCategoryId { get; set; }
    }
}