public class RolePermissionDto
{
    public int Id { get; set; }
    public int PracticeRoleId { get; set; }
    public string PermissionKey { get; set; }
    public bool CanView { get; set; }
    public bool CanEdit { get; set; }
    public bool CanDelete { get; set; }
}