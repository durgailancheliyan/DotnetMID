using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

[Route("api/[controller]")]
[ApiController]
public class PracticeRolesController : ControllerBase
{    public PracticeRolesController()
    {
    
    }

    // [HttpGet("{practiceId}")]
    // public async Task<IActionResult> GetRoles(int practiceId)
    //     => Ok(await _service.GetRolesAsync(practiceId));

    // [HttpGet("role/{id}")]
    // public async Task<IActionResult> GetRole(int id)
    // {
    //     var role = await _service.GetRoleAsync(id);
    //     return role == null ? NotFound() : Ok(role);
    // }

    // [HttpPost]
    // public async Task<IActionResult> CreateRole([FromBody] PracticeRoleDto dto)
    // {
    //     var role = new PracticeRole { PracticeId = dto.PracticeId, RoleName = dto.RoleName };
    //     var created = await _service.CreateRoleAsync(role);
    //     return Ok(created);
    // }

    // [HttpPut("{id}")]
    // public async Task<IActionResult> UpdateRole(int id, [FromBody] PracticeRoleDto dto)
    // {
    //     var role = await _service.GetRoleAsync(id);
    //     if (role == null) return NotFound();
    //     role.RoleName = dto.RoleName;
    //     await _service.UpdateRoleAsync(role);
    //     return Ok(role);
    // }

    // [HttpDelete("{id}")]
    // public async Task<IActionResult> DeleteRole(int id)
    // {
    //     await _service.DeleteRoleAsync(id);
    //     return Ok();
    // }
}