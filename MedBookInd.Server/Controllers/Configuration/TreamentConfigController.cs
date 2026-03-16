using MedBookInd.Server.DTOs.Configuration;
using MedBookInd.Server.Services.Configuration;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MedBookInd.Server.Controllers.Configuration
{
    [ApiController]
    [Route("api/[controller]")]
    public class TreamentConfigController : ControllerBase
    {
        private readonly ITxConfigService txConfigService;
        public TreamentConfigController(ITxConfigService _txConfigService)
        {
            txConfigService = _txConfigService;
        }
        [HttpGet("{practiceId}/getdata")]
        public async Task<IActionResult> GetTxConfigurationdata(Guid practiceId)
        {
            if (practiceId == null) return BadRequest();
            var txConfigs = new
            {
                txPlans = await txConfigService.GetAllTxplansAsync(practiceId),
                txAddons = await txConfigService.GetAllTxAddonsAsync(practiceId),
                txCategory = await txConfigService.GetAllTxCategoryAsync(practiceId)
            };
            return Ok(txConfigs);
        }
        [HttpGet("addons/{practiceId}")]
        public async Task<IActionResult> GetAddons(Guid practiceId) => Ok(await txConfigService.GetAllTxAddonsAsync(practiceId));

        [HttpGet("addon/{id}")]
        public async Task<IActionResult> GetAddon(Guid id) => Ok(await txConfigService.GetTxAddonsByIdAsync(id));

        [HttpPost("addon")]
        public async Task<IActionResult> CreateAddon([FromBody] TxAddonsConfigDto dto) => Ok(await txConfigService.CreateTxAddonsAsync(dto));

        [HttpPut("addon")]
        public async Task<IActionResult> UpdateAddon([FromBody] TxAddonsConfigDto dto) => Ok(await txConfigService.UpdateTxAddonsAsync(dto));

        [HttpDelete("addon/{id}")]
        public async Task<IActionResult> DeleteAddon(Guid id) => Ok(await txConfigService.DeleteTxAddonsAsync(id));

        // ---------- Categories ----------
        [HttpGet("categories/{practiceId}")]
        public async Task<IActionResult> GetCategories(Guid practiceId) => Ok(await txConfigService.GetAllTxCategoryAsync(practiceId));

        [HttpGet("category/{id}")]
        public async Task<IActionResult> GetCategory(Guid id) => Ok(await txConfigService.GetTxCategoryByIdAsync(id));

        [HttpPost("category")]
        public async Task<IActionResult> CreateCategory([FromBody] TxCategoryConfigDto dto) => Ok(await txConfigService.CreateTxCategoryAsync(dto));

        [HttpPut("category")]
        public async Task<IActionResult> UpdateCategory([FromBody] TxCategoryConfigDto dto) => Ok(await txConfigService.UpdateTxCategoryAsync(dto));

        [HttpDelete("category/{id}")]
        public async Task<IActionResult> DeleteCategory(Guid id) => Ok(await txConfigService.DeleteTxCategoryAsync(id));

        // ---------- Plans ----------
        [HttpGet("plans/{practiceId}")]
        public async Task<IActionResult> GetPlans(Guid practiceId) => Ok(await txConfigService.GetAllTxplansAsync(practiceId));

        [HttpGet("plan/{id}")]
        public async Task<IActionResult> GetPlan(Guid id) => Ok(await txConfigService.GetTxplansByIdAsync(id));

        [HttpPost("plan")]
        public async Task<IActionResult> CreatePlan([FromBody] TxPlansConfigDto dto) => Ok(await txConfigService.CreateTxplansAsync(dto));

        [HttpPut("plan")]
        public async Task<IActionResult> UpdatePlan([FromBody] TxPlansConfigDto dto) => Ok(await txConfigService.UpdateTxplansAsync(dto));

        [HttpDelete("plan/{id}")]
        public async Task<IActionResult> DeletePlan(Guid id) => Ok(await txConfigService.DeleteTxplansAsync(id));
    }
}
