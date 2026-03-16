using MedBookInd.Server.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using MedBookInd.Server.Data;

namespace MedBookInd.Server.Services
{
    public class PracticeService : IPracticeService
    {
        private readonly ApplicationDbContext _context;

        public PracticeService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Practice>> GetAllAsync()
        {
            return await _context.Practices.ToListAsync();
        }

        public async Task<Practice?> GetByIdAsync(Guid id)
        {
            return await _context.Practices.FindAsync(id);
        }

        public async Task<Practice> CreateAsync(Practice practice)
        {
            practice.Id = Guid.NewGuid();
            _context.Practices.Add(practice);
            await _context.SaveChangesAsync();
            return practice;
        }
        
        public async Task<Practice> CreateAsync(Practice practice, string userId)
        {
            practice.Id = Guid.NewGuid();
            _context.Practices.Add(practice);
            var userPractice = new UserPractice
            {
                Id = Guid.NewGuid(),
                UserId = userId,
                PracticeId = practice.Id
            };
            _context.UserPractices.Add(userPractice);
            await _context.SaveChangesAsync();
            return practice;
        }

        public async Task<Practice> UpdateAsync(Practice practice)
        {
            var existing = await _context.Practices.FindAsync(practice.Id);
            if (existing == null) return null;
            // Update all fields except Logo if not provided
            existing.Name = practice.Name;
            existing.Type = practice.Type;
            existing.Description = practice.Description;
            existing.Address = practice.Address;
            existing.Phone = practice.Phone;
            existing.Email = practice.Email;
            existing.Website = practice.Website;
            existing.IsActive = practice.IsActive;
            existing.UpdatedAt = DateTime.UtcNow;
            if (practice.Logo != null && practice.Logo.Length > 0)
            {
                existing.Logo = practice.Logo;
            }
            await _context.SaveChangesAsync();
            return existing;
        }

        public async Task<bool> DeleteAsync(Guid id)
        {
            var practice = await _context.Practices.FindAsync(id);
            if (practice == null) return false;
            _context.Practices.Remove(practice);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<Practice?> GetByUserIdAsync(string userId)
        {
            // Assuming ApplicationUser has a navigation to Practice or UserPractice
            var userPractice = await _context.UserPractices
                .Where(up => up.UserId == userId)
                .Include(up => up.Practice)
                .FirstOrDefaultAsync();
            return userPractice?.Practice;
        }
    }
}
