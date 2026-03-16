using MedBookInd.Server.Models;

namespace MedBookInd.Server.Services
{
    public interface IPermissionService
    {
        Task<List<RolePermission>> GetPermissionsByRoleIdAsync(Guid roleId);
        Task<RolePermission> CreatePermissionAsync(RolePermission permission);
        Task<RolePermission> UpdatePermissionAsync(RolePermission permission);
        Task<bool> DeletePermissionAsync(Guid id);
    }
}
