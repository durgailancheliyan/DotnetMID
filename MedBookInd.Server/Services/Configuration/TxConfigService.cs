using MedBookInd.Server.Data;
using MedBookInd.Server.DTOs.Configuration;
using MedBookInd.Server.Models.Configurations;
using Microsoft.EntityFrameworkCore;

namespace MedBookInd.Server.Services.Configuration
{
    public class TxConfigService : ITxConfigService
    {
        private ApplicationDbContext _context { get; set; }
        public TxConfigService(ApplicationDbContext dbContext)
        {
            _context = dbContext;
        }
        public async Task<List<TxAddonsConfig>> GetAllTxAddonsAsync(Guid practiceId) =>
       await _context.TxAddonsConfig.Where(x => x.PracticeId == practiceId).ToListAsync();
        public async Task<TxAddonsConfig?> GetTxAddonsByIdAsync(Guid id) =>
            await _context.TxAddonsConfig.Include(a => a.TreatmentPlans).FirstOrDefaultAsync(x => x.Id == id);

        public async Task<TxAddonsConfig> CreateTxAddonsAsync(TxAddonsConfigDto entity)
        {
            var newEntity = new TxAddonsConfig()
            {
                Id = new Guid(),
                Name = entity.Name,
                PracticeId = entity.PracticeId,
                Description = entity.Description,
                Fee = entity.Fee,
                Multiple = entity.Multiple,
                Required = entity.Required
            };
            _context.TxAddonsConfig.Add(newEntity);
            await _context.SaveChangesAsync();
            return newEntity;
        }

        public async Task<TxAddonsConfig> UpdateTxAddonsAsync(TxAddonsConfigDto entity)
        {
            var existingEntity = await _context.TxAddonsConfig.Where(a => a.Id == entity.Id && entity.PracticeId == a.PracticeId).SingleOrDefaultAsync();
            existingEntity.Name = entity.Name;
            existingEntity.PracticeId = entity.PracticeId;
            existingEntity.Description = entity.Description;
            existingEntity.Fee = entity.Fee;
            existingEntity.Multiple = entity.Multiple;
            existingEntity.Required = entity.Required;
            _context.TxAddonsConfig.Update(existingEntity);
            await _context.SaveChangesAsync();
            return existingEntity;
        }

        public async Task<bool> DeleteTxAddonsAsync(Guid id)
        {
            var entity = await _context.TxAddonsConfig.FindAsync(id);
            if (entity == null) return false;
            _context.TxAddonsConfig.Remove(entity);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<List<TxCategoryConfig>> GetAllTxCategoryAsync(Guid practiceId) =>
        await _context.TxCategoryConfig.Where(x => x.PracticeId == practiceId).ToListAsync();

        public async Task<TxCategoryConfig?> GetTxCategoryByIdAsync(Guid id) =>
            await _context.TxCategoryConfig.Include(c => c.TreatmentPlans).FirstOrDefaultAsync(x => x.Id == id);

        public async Task<TxCategoryConfig> CreateTxCategoryAsync(TxCategoryConfigDto entity)
        {
            var newEntity = new TxCategoryConfig()
            {
                Id = new Guid(),
                Name = entity.Name,
                PracticeId = entity.PracticeId
            };
            _context.TxCategoryConfig.Add(newEntity);
            await _context.SaveChangesAsync();
            return newEntity;
        }

        public async Task<TxCategoryConfig> UpdateTxCategoryAsync(TxCategoryConfigDto entity)
        {
            var existingEntity = await _context.TxCategoryConfig.Include(x => x.PracticeId == entity.PracticeId && x.Id == entity.Id).SingleOrDefaultAsync();
            existingEntity.Name = entity.Name;
            existingEntity.PracticeId = entity.PracticeId;
            _context.TxCategoryConfig.Update(existingEntity);
            await _context.SaveChangesAsync();
            return existingEntity;
        }

        public async Task<bool> DeleteTxCategoryAsync(Guid id)
        {
            var entity = await _context.TxCategoryConfig.FindAsync(id);
            if (entity == null) return false;
            _context.TxCategoryConfig.Remove(entity);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<List<TxPlansConfig>> GetAllTxplansAsync(Guid practiceId) =>
        await _context.TxplansConfig
            .Where(x => x.PracticeId == practiceId)
            .Include(p => p.Category)
            .Include(p => p.Addons)
            .ToListAsync();

        public async Task<TxPlansConfig?> GetTxplansByIdAsync(Guid id) =>
            await _context.TxplansConfig
                .Include(p => p.Category)
                .Include(p => p.Addons)
                .FirstOrDefaultAsync(x => x.Id == id);

        public async Task<TxPlansConfig> CreateTxplansAsync(TxPlansConfigDto entity)
        {
            var newEntity = new TxPlansConfig()
            {
                Id = entity.Id ?? new Guid(),
                Name = entity.Name,
                CategoryId = entity.CategoryId,
                Description = entity.Description,
                PracticeId = entity.PracticeId,
                Fee = entity.Fee,
                Duration = entity.Duration,
                Active = true
            };
            _context.TxplansConfig.Add(newEntity);
            await _context.SaveChangesAsync();
            return newEntity;
        }

        public async Task<TxPlansConfig> UpdateTxplansAsync(TxPlansConfigDto entity)
        {
            if (entity.Id != null)
            {
                var newEntity = await _context.TxplansConfig.Where(a => a.Id == entity.Id && a.PracticeId == entity.PracticeId).SingleOrDefaultAsync();
                newEntity.Name = entity.Name;
                newEntity.CategoryId = entity.CategoryId;
                newEntity.PracticeId = entity.PracticeId;
                newEntity.Description = entity.Description;
                newEntity.Fee = entity.Fee;
                newEntity.Duration = entity.Duration;
                newEntity.Active = true;
                _context.TxplansConfig.Update(newEntity);
                await _context.SaveChangesAsync();
                return newEntity;
            }
            else
            {
                return null;
            }

        }

        public async Task<bool> DeleteTxplansAsync(Guid id)
        {
            var entity = await _context.TxplansConfig.FindAsync(id);
            if (entity == null) return false;
            _context.TxplansConfig.Remove(entity);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
