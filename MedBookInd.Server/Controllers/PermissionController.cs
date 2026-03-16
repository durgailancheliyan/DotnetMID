using MedBookInd.Server.Models;
using MedBookInd.Server.Services;
using Microsoft.AspNetCore.Mvc;

namespace MedBookInd.Server.Controllers
{
    public class PermissionController : ControllerBase
    {
        private readonly IPermissionService _permissionService;
        public PermissionController(IPermissionService permissionService)
        {
            _permissionService = permissionService;
        }

        [HttpGet("permissions/{roleId}")]
        public async Task<IActionResult> GetPermissions(Guid roleId) => Ok(await _permissionService.GetPermissionsByRoleIdAsync(roleId));

        [HttpPost("permissions")]
        public async Task<IActionResult> CreatePermission([FromBody] RolePermission permission) => Ok(await _permissionService.CreatePermissionAsync(permission));

        [HttpPut("permissions")]
        public async Task<IActionResult> UpdatePermission([FromBody] RolePermission permission) => Ok(await _permissionService.UpdatePermissionAsync(permission));

        [HttpDelete("permissions/{id}")]
        public async Task<IActionResult> DeletePermission(Guid id)
        {
            var result = await _permissionService.DeletePermissionAsync(id);
            return result ? Ok() : NotFound();
        }
    }
}
