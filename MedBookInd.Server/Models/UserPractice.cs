namespace MedBookInd.Server.Models
{
    public class UserPractice
    {
        public Guid Id { get; set; }
        public string UserId { get; set; }
        public ApplicationUser User { get; set; }
        public Guid PracticeId { get; set; }
        public Practice Practice { get; set; }
        public DateTime JoinedAt { get; set; }
    }
}