namespace MedBookInd.Server.Models
{
    public class UserRole
    {
        public Guid Id { get; set; }
        public string UserId { get; set; }
        public ApplicationUser User { get; set; }
        public Guid PracticeRoleId { get; set; }
        public PracticeRole PracticeRole { get; set; }
        public Guid PracticeId { get; set; }
        public Practice Practice { get; set; }
        public DateTime AssignedAt { get; set; }
    }
}