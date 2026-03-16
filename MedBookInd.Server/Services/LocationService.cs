using MedBookInd.Server.Data;
using MedBookInd.Server.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Reflection.Metadata.Ecma335;
using System.Security.Claims;
using System.Threading.Tasks;

namespace MedBookInd.Server.Services
{
    public class LocationService : ILocationService
    {
        private readonly ApplicationDbContext _context;
        private readonly UserManager<ApplicationUser> _userManager;

        public LocationService(ApplicationDbContext context, UserManager<ApplicationUser> userManager)
        {
            _context = context;
            _userManager = userManager;
        }

        public async Task<IEnumerable<Location>> GetAllAsync()
        {
            return await _context.Locations.ToListAsync();
        }

        public async Task<Location?> GetByIdAsync(Guid? id)
        {
            if(id == null) return null;
            return await _context.Locations.FindAsync(id);
        }

        public async Task<Location> CreateAsync(Location location)
        {
            location.Id = Guid.NewGuid();
            location.CreatedBy = "";
            _context.Locations.Add(location);
            await _context.SaveChangesAsync();
            return location;
        }

        public async Task<UserLocation> CreateUserLocationAsync(UserLocation location)
        {
            location.Id = Guid.NewGuid();
            _context.UserLocations.Add(location);
            await _context.SaveChangesAsync();
            return location;
        }

        public async Task<bool> UpdateAsync(Location location)
        {
            var existing = await _context.Locations.FindAsync(location.Id);
            if (existing == null) return false;
            existing.Name = location.Name;
            existing.Address = location.Address;
            existing.City = location.City;
            existing.State = location.State;
            existing.PostalCode = location.PostalCode;
            existing.Phone = location.Phone;
            existing.PracticeId = location.PracticeId;
            existing.UpdatedAt = DateTime.UtcNow;
            existing.UpdatedBy = location.UpdatedBy; // Assuming UpdatedBy is set in the location object
            _context.Locations.Update(existing);

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(Guid id)
        {
            var location = await _context.Locations.FindAsync(id);
            if (location == null) return false;
            _context.Locations.Remove(location);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<List<Location>> GetByUserIdAsync(Guid practiceId)
        {
            return await _context.Locations
                .Where(up => up.PracticeId == practiceId)
                .ToListAsync();
        }

        public async Task<bool> ExistsAsync(string name, Guid practiceId)
        {
            return await _context.Locations.AnyAsync(l => l.Name == name && l.PracticeId == practiceId);
        }
    }
}
