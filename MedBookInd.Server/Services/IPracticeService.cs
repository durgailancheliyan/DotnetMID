using MedBookInd.Server.Models;

namespace MedBookInd.Server.Services
{
    public interface IPracticeService
    {
        Task<IEnumerable<Practice>> GetAllAsync();
        Task<Practice?> GetByIdAsync(Guid id);
        Task<Practice> CreateAsync(Practice practice);
        Task<Practice> UpdateAsync(Practice practice);
        Task<bool> DeleteAsync(Guid id);
        Task<Practice?> GetByUserIdAsync(string userId);
        Task<Practice> CreateAsync(Practice practice, string userId);
    }
}
