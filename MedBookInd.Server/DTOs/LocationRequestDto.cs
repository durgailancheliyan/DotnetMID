using System.ComponentModel.DataAnnotations;

namespace MedBookInd.Server.DTOs
{
    public class LocationRequestDto
    {
        public Guid? Id { get; set; }
        [Required]
        public string Name { get; set; }

        [Required]
        public string Address { get; set; }

        public string City { get; set; }
        public string State { get; set; }
        public string PostalCode { get; set; }
        public string Phone { get; set; }

        // Foreign key
        [Required]
        public Guid PracticeId { get; set; }
    }
}