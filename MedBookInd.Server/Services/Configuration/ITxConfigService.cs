using MedBookInd.Server.DTOs.Configuration;
using MedBookInd.Server.Models.Configurations;

namespace MedBookInd.Server.Services.Configuration
{
    public interface ITxConfigService
    {
        Task<List<TxAddonsConfig>> GetAllTxAddonsAsync(Guid practiceId);
        Task<TxAddonsConfig?> GetTxAddonsByIdAsync(Guid id);
        Task<TxAddonsConfig> CreateTxAddonsAsync(TxAddonsConfigDto entity);
        Task<TxAddonsConfig> UpdateTxAddonsAsync(TxAddonsConfigDto entity);
        Task<bool> DeleteTxAddonsAsync(Guid id);
        Task<List<TxCategoryConfig>> GetAllTxCategoryAsync(Guid practiceId);
        Task<TxCategoryConfig?> GetTxCategoryByIdAsync(Guid id);
        Task<TxCategoryConfig> CreateTxCategoryAsync(TxCategoryConfigDto entity);
        Task<TxCategoryConfig> UpdateTxCategoryAsync(TxCategoryConfigDto entity);
        Task<bool> DeleteTxCategoryAsync(Guid id);
        Task<List<TxPlansConfig>> GetAllTxplansAsync(Guid practiceId);
        Task<TxPlansConfig?> GetTxplansByIdAsync(Guid id);
        Task<TxPlansConfig> CreateTxplansAsync(TxPlansConfigDto entity);
        Task<TxPlansConfig> UpdateTxplansAsync(TxPlansConfigDto entity);
        Task<bool> DeleteTxplansAsync(Guid id);
    }
}
