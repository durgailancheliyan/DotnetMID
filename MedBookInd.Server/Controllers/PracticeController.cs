using MedBookInd.Server.Models;
using MedBookInd.Server.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MedBookInd.Server.DTOs;
using Microsoft.AspNetCore.Cors; // Add this if PracticeRequestDto is in the Dtos namespace

namespace MedBookInd.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PracticeController : ControllerBase
    {
        private readonly IPracticeService _practiceService;

        public PracticeController(IPracticeService practiceService)
        {
            _practiceService = practiceService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Practice>>> GetAll()
        {
            var practices = await _practiceService.GetAllAsync();
            return Ok(practices);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Practice>> GetById(Guid id)
        {
            var practice = await _practiceService.GetByIdAsync(id);
            if (practice == null) return NotFound();
            return Ok(practice);
        }

        [HttpPost]
        public async Task<ActionResult<Practice>> Create([FromBody] Practice practice, [FromForm] IFormFile? logo)
        {
            if(practice == null) return BadRequest("Practice data is required.");
            var newPractice = new Practice
            {
                Id = Guid.NewGuid(),
                Name = practice.Name,
                Description = practice.Description,
                Address = practice.Address,
                Phone = practice.Phone,
                Email = practice.Email,
                Website = practice.Website,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
            };
            if (logo != null)
            {
                using var ms = new MemoryStream();
                await logo.CopyToAsync(ms);
                newPractice.Logo = ms.ToArray();
            }
            var created = await _practiceService.CreateAsync(newPractice);
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(Guid id, [FromBody] Practice practice, [FromForm] IFormFile? logo)
        {
            if (id != practice.Id) return BadRequest();
            if (logo != null)
            {
                using var ms = new MemoryStream();
                await logo.CopyToAsync(ms);
                practice.Logo = ms.ToArray();
            }
            var updated = await _practiceService.UpdateAsync(practice);
            if (updated == null) return NotFound();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var deleted = await _practiceService.DeleteAsync(id);
            if (!deleted) return NotFound();
            return NoContent();
        }

        [HttpGet("by-user/{userId}")]
        public async Task<ActionResult<Practice>> GetByUserId(string userId)
        {
            var practice = await _practiceService.GetByUserIdAsync(userId);
            if (practice == null) return NotFound();
            return Ok(practice);
        }
    }
}
