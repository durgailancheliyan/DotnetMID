using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MedBookInd.Server.Models
{
    public class Location
    {
        [Key]
        public Guid Id { get; set; }

        [Required]
        public string Name { get; set; }

        [Required]
        public string Address { get; set; }

        public string City { get; set; }
        public string State { get; set; }
        public string PostalCode { get; set; }
        public string Phone { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public string CreatedBy { get; set; } = string.Empty;// Optional, can be used to track who created the location
        public DateTime? UpdatedAt { get; set; } = null;
        public string? UpdatedBy { get; set; } = null;// Optional, can be used to track who updated the location

        // Foreign key
        [Required]
        public Guid PracticeId { get; set; }

        // Navigation property
        [ForeignKey("PracticeId")]
        public Practice Practice { get; set; }
        public ICollection<UserLocation> UserLocations { get; set; }
    }
}