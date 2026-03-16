using System.Collections.Generic;
using System.Threading.Tasks;
using MedBookInd.Server.Models;
using Microsoft.AspNetCore.Identity;
using MedBookInd.Server.Data;
using Microsoft.EntityFrameworkCore;

namespace MedBookInd.Server.Services
{
    public class PracticeRoleService : IPracticeRoleService
    {
        private readonly ApplicationDbContext _context;
        private readonly RoleManager<IdentityRole> _roleManager;

        public PracticeRoleService(ApplicationDbContext context, RoleManager<IdentityRole> roleManager)
        {
            _context = context;
            _roleManager = roleManager;
        }

        public async Task<List<PracticeRole>> GetRolesAsync(Guid practiceId) =>
            await _context.PracticeRoles.Where(r => r.PracticeId == practiceId).ToListAsync();

        public async Task<PracticeRole> GetRoleAsync(Guid? id)
        {
            if (id == null) return null;
            return await _context.PracticeRoles.Where(a => a.Id == id).Include(a => a.IdentityRole).FirstOrDefaultAsync();
        }
            

        public async Task<PracticeRole> CreateAsync(PracticeRole role)
        {
            _context.PracticeRoles.Add(role);
            await _context.SaveChangesAsync();
            return role;
        }

        public async Task UpdateRoleAsync(PracticeRole role)
        {
            _context.PracticeRoles.Update(role);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteRoleAsync(int id)
        {
            var role = await _context.PracticeRoles.FindAsync(id);
            if (role != null)
            {
                _context.PracticeRoles.Remove(role);
                await _context.SaveChangesAsync();
            }
        }

        public async Task<IdentityRole> CreateIdentityRoleAsync(string roleName)
        {
            var existingRole = await _roleManager.FindByNameAsync(roleName);
            if (existingRole != null)
            {
                return existingRole;
            }
            var identityRole = new IdentityRole
            {
                Name = roleName,
                NormalizedName = roleName.ToUpper()
            };
            await _roleManager.CreateAsync(identityRole);
            return identityRole;
        }

        public async Task<List<PracticeRole>> GetByPracticeIdAsync(Guid practiceId)
        {
            return await _context.PracticeRoles
                .Where(r => r.PracticeId == practiceId)
                .Include(r => r.IdentityRole)
                .Include(r => r.Practice)
                .ToListAsync();
        }

        public async Task<IdentityRole> GetIdentityRoleByNameAsync(string roleName)
        {
            return await _roleManager.FindByNameAsync(roleName);
        }
    }
}