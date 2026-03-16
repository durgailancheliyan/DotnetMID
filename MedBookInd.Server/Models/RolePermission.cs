namespace MedBookInd.Server.Models
{
    public class RolePermission
    {
        public Guid Id { get; set; }

        public Guid PracticeRoleId { get; set; }
        public PracticeRole PracticeRole { get; set; }

        public Guid SubtabId { get; set; }
        public Subtabs Subtabs { get; set; }

        public bool CanEdit { get; set; } = true;
        public bool CanView { get; set; } = true;
        public bool CanDelete { get; set; } = false;
    }
}