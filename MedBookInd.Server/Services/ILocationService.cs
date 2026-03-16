using MedBookInd.Server.Models;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MedBookInd.Server.Services
{
    public interface ILocationService
    {
        Task<IEnumerable<Location>> GetAllAsync();
        Task<Location> GetByIdAsync(Guid? id);
        Task<Location> CreateAsync(Location location);
        Task<UserLocation> CreateUserLocationAsync(UserLocation location);
        Task<bool> UpdateAsync(Location location);
        Task<bool> DeleteAsync(Guid id);
        Task<List<Location>> GetByUserIdAsync(Guid practiceId);
        Task<bool> ExistsAsync(string name, Guid practiceId);
    }
}
