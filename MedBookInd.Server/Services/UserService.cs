using System;
using System.Threading.Tasks;
using MedBookInd.Server.Models;
using MedBookInd.Server.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;

namespace MedBookInd.Server.Services
{
    public interface IUserService
    {
        Task<ApplicationUser> CreateAsync(ApplicationUser user);
        Task<UserPractice> CreatePracticeUserAsync(UserPractice practiceUser);
        Task<UserLocation> CreateLocationUserAsync(UserLocation locationUser);
        Task<UserRole> CreateUserRoleAsync(UserRole userRole);
        Task<List<ApplicationUser>> GetByUserIdAsync(Guid practiceId);
        // Added methods for onboarding update logic
        Task<ApplicationUser> GetByEmailAsync(string email);
        Task UpdateAsync(ApplicationUser user);
        Task<UserPractice> GetPracticeUserAsync(string userId, Guid practiceId);
        Task<UserLocation> GetLocationUserAsync(string userId, Guid locationId);
        Task<UserRole> GetUserRoleAsync(string userId, Guid practiceRoleId);
    }

    public class UserService : IUserService
    {
        private readonly ApplicationDbContext _context;
        private readonly UserManager<ApplicationUser> _userManager;

        public UserService(ApplicationDbContext context, UserManager<ApplicationUser> userManager)
        {
            _context = context;
            _userManager = userManager;
        }

        public async Task<ApplicationUser> CreateAsync(ApplicationUser user)
        {
            await _userManager.CreateAsync(user, "Test@123");
            await _context.SaveChangesAsync();
            return user;
        }

        public async Task<UserPractice> CreatePracticeUserAsync(UserPractice practiceUser)
        {
            _context.UserPractices.Add(practiceUser);
            await _context.SaveChangesAsync();
            return practiceUser;
        }

        public async Task<UserLocation> CreateLocationUserAsync(UserLocation locationUser)
        {
            _context.UserLocations.Add(locationUser);
            await _context.SaveChangesAsync();
            return locationUser;
        }

        public async Task<UserRole> CreateUserRoleAsync(UserRole userRole)
        {
            userRole.Id = Guid.NewGuid();
            _context.UserRoles.Add(userRole);
            await _context.SaveChangesAsync();
            var userRoleAdded = await _context.UserRoles.Where(a => a.Id == userRole.Id).Include(a => a.PracticeRole).ThenInclude(a => a.IdentityRole).FirstOrDefaultAsync();
            return userRoleAdded;
        }
        public async Task<List<ApplicationUser>> GetByUserIdAsync(Guid practiceId)
        {
            return await _context.Users
                .Where(u => u.UserPractices.Any(up => up.PracticeId == practiceId))
                .Include(u => u.UserLocations)
                .Include(u => u.UserRoles)
                .Include(u => u.UserPractices)
                .ToListAsync();
        }

        public async Task<ApplicationUser> GetByEmailAsync(string email)
        {
            return await _context.Users.FirstOrDefaultAsync(u => u.Email == email);
        }

        public async Task UpdateAsync(ApplicationUser user)
        {
            _context.Users.Update(user);
            await _context.SaveChangesAsync();
        }

        public async Task<UserPractice> GetPracticeUserAsync(string userId, Guid practiceId)
        {
            return await _context.UserPractices.FirstOrDefaultAsync(up => up.UserId == userId && up.PracticeId == practiceId);
        }

        public async Task<UserLocation> GetLocationUserAsync(string userId, Guid locationId)
        {
            return await _context.UserLocations.FirstOrDefaultAsync(ul => ul.UserId == userId && ul.LocationId == locationId);
        }

        public async Task<UserRole> GetUserRoleAsync(string userId, Guid practiceRoleId)
        {
            return await _context.UserRoles.Include(a => a.PracticeRole).ThenInclude(a => a.IdentityRole).FirstOrDefaultAsync(ur => ur.UserId == userId && ur.PracticeRoleId == practiceRoleId);
        }
    }
}