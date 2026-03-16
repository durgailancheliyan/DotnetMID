using MedBookInd.Server.Data;
using MedBookInd.Server.Models;
using Microsoft.EntityFrameworkCore;

namespace MedBookInd.Server.Services
{
    public class PermissionService : IPermissionService
    {
        private readonly ApplicationDbContext _context;
        public PermissionService(ApplicationDbContext applicationDbContext) 
        { 
            _context = applicationDbContext;
        }
        public async Task<List<RolePermission>> GetPermissionsByRoleIdAsync(Guid roleId) =>
        await _context.RolePermissions
            .Where(p => p.PracticeRoleId == roleId)
            .Include(p => p.Subtabs)
            .ToListAsync();

        public async Task<RolePermission> CreatePermissionAsync(RolePermission permission)
        {
            permission.Id = Guid.NewGuid();
            _context.RolePermissions.Add(permission);
            await _context.SaveChangesAsync();
            return permission;
        }

        public async Task<RolePermission> UpdatePermissionAsync(RolePermission permission)
        {
            _context.RolePermissions.Update(permission);
            await _context.SaveChangesAsync();
            return permission;
        }

        public async Task<bool> DeletePermissionAsync(Guid id)
        {
            var perm = await _context.RolePermissions.FindAsync(id);
            if (perm == null) return false;

            _context.RolePermissions.Remove(perm);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
