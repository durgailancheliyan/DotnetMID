using System.Threading.Tasks;
using MedBookInd.Server.Models;
using Microsoft.AspNetCore.Identity;

namespace MedBookInd.Server.Services
{
    public interface IPracticeRoleService
    {
        Task<PracticeRole> GetRoleAsync(Guid? id);
        Task<PracticeRole> CreateAsync(PracticeRole practiceRole);
        Task UpdateRoleAsync(PracticeRole role);
        Task DeleteRoleAsync(int id);
        Task<IdentityRole> CreateIdentityRoleAsync(string roleName);
        // Optionally, add this if you want to check for existing roles
        Task<IdentityRole> GetIdentityRoleByNameAsync(string roleName);
        Task<List<PracticeRole>> GetByPracticeIdAsync(Guid practiceId);
    }
}