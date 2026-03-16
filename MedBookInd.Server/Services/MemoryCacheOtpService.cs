using Microsoft.Extensions.Caching.Memory;

namespace MedBookInd.Server.Services
{
    public record OtpEntry(string Code, string ResetToken);

    public interface IOtpService
    {
        Task StoreAsync(string email, string code, string resetToken, TimeSpan ttl);
        bool Validate(string email, string code, out string resetToken);
    }

    public class MemoryCacheOtpService : IOtpService
    {
        private readonly IMemoryCache _cache;

        public MemoryCacheOtpService(IMemoryCache cache)
            => _cache = cache;

        public Task StoreAsync(string email, string code, string resetToken, TimeSpan ttl)
        {
            var key = email.ToLowerInvariant();
            var options = new MemoryCacheEntryOptions()
                .SetAbsoluteExpiration(ttl)
                .SetSize(1); // counts as one unit

            _cache.Set(key, new OtpEntry(code, resetToken), options);
            return Task.CompletedTask;
        }

        public bool Validate(string email, string code, out string resetToken)
        {
            var key = email.ToLowerInvariant();
            if (_cache.TryGetValue(key, out OtpEntry entry)
                && entry.Code == code)
            {
                resetToken = entry.ResetToken;
                _cache.Remove(key);
                return true;
            }
            resetToken = null;
            return false;
        }
    }

}
