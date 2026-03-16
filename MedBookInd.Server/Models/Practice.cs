using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace MedBookInd.Server.Models
{
    public class Practice
    {
        [Key]
        public Guid Id { get; set; }

        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [StringLength(50)]
        public string Type { get; set; } = string.Empty;

        [StringLength(500)]
        public string Description { get; set; } = string.Empty;

        [Required]
        [StringLength(200)]
        public string Address { get; set; } = string.Empty;

        [Required]
        [StringLength(50)]
        public string Phone { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        [StringLength(100)]
        public string Email { get; set; } = string.Empty;

        [Required]
        [StringLength(200)]
        public string Website { get; set; } = string.Empty;

        // Store logo as a base64 string or byte array (recommended: byte[])
        public byte[]? Logo { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public string CreatedBy { get; set; } = string.Empty; // Optional, can be used to track who created the practice
        public DateTime? UpdatedAt { get; set; } = null; 
        public string? UpdatedBy { get; set; } = null; // Optional, can be used to track who updated the practice
        [Required]
        public bool IsActive { get; set; } = true;

        // Navigation properties
        public ICollection<Location>? Locations { get; set; }
        public ICollection<UserPractice>? UserPractices { get; set; }
        public ICollection<PracticeRole>? PracticeRoles { get; set; }
    }
}