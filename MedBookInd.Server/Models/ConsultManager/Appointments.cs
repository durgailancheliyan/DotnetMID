using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using MedBookInd.Server.Models.Configurations;
using System.Collections.Generic;

namespace MedBookInd.Server.Models.ConsultManager
{
    public class Appointments
    {
        [Key]
        public Guid AppointmentId { get; set; }

        [Required]
        public Guid PatientId { get; set; }

        [Required]
        public Guid DoctorId { get; set; }

        [Required]
        public Guid LocationId { get; set; }

        [Required]
        public AppointmentTypesEnum AppointmentType { get; set; }

        [Required]
        public AppointmentStatusEnum Status { get; set; }

        [Required]
        public DateTime AppointmentDate { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }

        [MaxLength(500)]
        public string Reason { get; set; }

        [MaxLength(1000)]
        public string Notes { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime? UpdatedAt { get; set; }

        // Navigation properties (optional, for EF Core relationships)
        public Patients Patient { get; set; }
        public Practice Practice { get; set; }
        public Location Location { get; set; }
    }
}
