using MedBookInd.Server.DTOs;
using MedBookInd.Server.Models;
using MedBookInd.Server.Services;
using Microsoft.AspNetCore.Mvc;

namespace MedBookInd.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LocationController : ControllerBase
    {
        private readonly ILocationService _locationService;
        private readonly IPracticeService _practiceService;

        public LocationController(ILocationService locationService, IPracticeService practiceService)
        {
            _locationService = locationService;
            _practiceService = practiceService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Location>>> GetAll()
        {
            var locations = await _locationService.GetAllAsync();
            return Ok(locations);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Location>> GetById(Guid id)
        {
            var location = await _locationService.GetByIdAsync(id);
            if (location == null) return NotFound();
            return Ok(location);
        }

        [HttpPost]
        public async Task<ActionResult<Location>> Create(Guid practiceId, [FromBody] LocationRequestDto location)
        {
            if (location == null || !ModelState.IsValid) return BadRequest(ModelState);
            var Exists = await _locationService.ExistsAsync(location.Name, practiceId);
            if (Exists) return Conflict("Location with the same name already exists for this practice.");
            var locationEntity = new Location
            {
                Id = Guid.NewGuid(),
                Name = location.Name,
                Address = location.Address,
                City = location.City,
                State = location.State,
                PostalCode = location.PostalCode,
                Phone = location.Phone,
                PracticeId = practiceId,
                CreatedAt = DateTime.UtcNow,
                CreatedBy = User?.Identity?.Name, // Assuming the user is authenticated
            };
            // Optionally ensure the practice exists here if needed
            var created = await _locationService.CreateAsync(locationEntity);
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }

        [HttpPut("{PracticeId}")]
        public async Task<IActionResult> Update(Guid PracticeId, [FromBody] LocationRequestDto location)
        {
            if (location == null || !ModelState.IsValid) return BadRequest(ModelState);
            var existingLocation = await _locationService.GetByIdAsync(location.Id);
            if (existingLocation == null) return NotFound();
            // Map the DTO to the entity
            existingLocation.Name = location.Name;
            existingLocation.Address = location.Address;
            existingLocation.City = location.City;
            existingLocation.State = location.State;
            existingLocation.PostalCode = location.PostalCode;
            existingLocation.Phone = location.Phone;
            existingLocation.UpdatedAt = DateTime.UtcNow;
            existingLocation.UpdatedBy = User?.Identity?.Name; // Assuming the user is authenticated
            var locationEntity = existingLocation;
            // Ensure the practice ID matches if needed
            if (locationEntity.PracticeId != PracticeId) return BadRequest("Practice ID mismatch.");
            // Ensure the location name is unique for the practice
            var exists = await _locationService.ExistsAsync(location.Name, locationEntity.PracticeId);
            if (exists && existingLocation.Name != location.Name)
            {
                return Conflict("Location with the same name already exists for this practice.");
            }
            var updated = await _locationService.UpdateAsync(existingLocation);
            if (!updated) return NotFound();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var deleted = await _locationService.DeleteAsync(id);
            if (!deleted) return NotFound();
            return NoContent();
        }

        [HttpGet("by-user/{userId}")]
        public async Task<ActionResult<IEnumerable<Location>>> GetByUserId(Guid userId)
        {
            var practice = await _practiceService.GetByUserIdAsync(userId.ToString());
            var locations = await _locationService.GetByUserIdAsync(practice.Id);
            return Ok(locations);
        }
    }
}
