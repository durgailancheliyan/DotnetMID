namespace MedBookInd.Server.Models
{
    public class UserLocation
    {
        public Guid Id { get; set; }
        public string UserId { get; set; }
        public ApplicationUser User { get; set; }
        public Guid LocationId { get; set; }
        public Location Location { get; set; }
        public DateTime AssignedAt { get; set; }
    }
}