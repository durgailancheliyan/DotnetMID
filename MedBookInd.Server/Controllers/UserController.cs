using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using MedBookInd.Server.Models;
using MedBookInd.Server.Data;
using System.Threading.Tasks;
using System.Linq;
using MedBookInd.Server.DTOs;
using Microsoft.EntityFrameworkCore;

[Route("api/[controller]")]
[ApiController]
public class UserController : ControllerBase
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly RoleManager<IdentityRole> _roleManager;
    private readonly ApplicationDbContext _context;

    public UserController(
        UserManager<ApplicationUser> userManager,
        RoleManager<IdentityRole> roleManager,
        ApplicationDbContext context)
    {
        _userManager = userManager;
        _roleManager = roleManager;
        _context = context;
    }

    // Get all users with roles and practices
    [HttpGet("{userId}")]
    public IActionResult GetUsers(string userId)
    {
        var practiceId = _context.UserPractices.Where(a => a.UserId == userId).Select(a => a.PracticeId).FirstOrDefault();
        var users = _context.UserPractices.Where(a => a.PracticeId == practiceId)
            .Select(u => new
            {
                u.User.Id,
                u.User.FirstName,
                u.User.LastName,
                u.User.Email,
                Phone = u.User.PhoneNumber,
                Role = _context.UserRoles.Where(a => a.UserId == u.User.Id).Select(a => a.PracticeRole.Id).First(),
                PracticeId = practiceId,
                LocationId = _context.UserLocations.Where(a => a.UserId == u.User.Id)
                .Select(a => a.Location.Id).FirstOrDefault(),
            }).ToList();
        return Ok(users);
    }

    [HttpGet("{userId}/roles")]
    public IActionResult GetPracticeRoles(string userId)
    {
        var practiceId = _context.UserPractices.Where(a => a.UserId == userId).Select(a => a.PracticeId).FirstOrDefault();
        var practiceRoles = _context.PracticeRoles.Where(a => a.PracticeId == practiceId)
            .Select(a => new
            {
                Id = a.Id,
                Name = a.IdentityRole.Name,
                PracticeId = a.PracticeId
            }).ToList();
        return Ok(practiceRoles);
    }
    [HttpGet("{userId}/locations")]
    public IActionResult GetPracticeLocations(string userId)
    {
        var practiceId = _context.UserPractices.Where(a => a.UserId == userId).Select(a => a.PracticeId).FirstOrDefault();
        var practiceLocations = _context.Locations.Where(a => a.PracticeId == practiceId)
            .Select(a => new
            {
                Id = a.Id,
                Name = a.Name,
                Address = a.Address,
                PracticeId = a.PracticeId
            }).ToList();
        return Ok(practiceLocations);
    }
    [HttpPut("update/{userId}")]
    public async Task<IActionResult> UpdatePracticeUser(string userId, [FromBody] UserRequest user)
    {
        var Exist = await _context.Users.Where(a => a.Id == user.Id).FirstOrDefaultAsync();
        if(Exist == null) { return BadRequest(); }
        Exist.FirstName = user.FirstName;
        Exist.LastName = user.LastName;
        Exist.Email = user.Email;
        Exist.PhoneNumber = user.Phone;
        _context.Users.Update(Exist);
        var userRole = await _context.UserRoles.Where(a => a.UserId == userId).FirstOrDefaultAsync();
        if (userRole != null)
        {
           userRole.PracticeRoleId = user.Role;
            _context.UserRoles.Update(userRole);
        } 
        else
        {
            return BadRequest("User role not found");
        }
        var userLocation = await _context.UserLocations.Where(a => a.UserId == userId).SingleOrDefaultAsync();
        if (userLocation != null)
        {
            userLocation.LocationId = user.LocationId;
            _context.UserLocations.Update(userLocation);
        }
        else
        {
            return BadRequest("User location not found");
        }
        await _context.SaveChangesAsync();
        return Ok(new { message = "User updated successfully" });
    }
    [HttpDelete("delete/{userId}")]
    public async Task<IActionResult> DeleteUser(string userId)
    {
        var user = await _context.Users.FindAsync(userId);
        if (user == null)
        {
            return NotFound(new { message = "User not found" });
        }

        // Remove user roles
        var userRoles = await _context.UserRoles.Where(ur => ur.UserId == userId).ToListAsync();
        _context.UserRoles.RemoveRange(userRoles);

        // Remove user locations
        var userLocations = await _context.UserLocations.Where(ul => ul.UserId == userId).ToListAsync();
        _context.UserLocations.RemoveRange(userLocations);

        // Remove the user
        _context.Users.Remove(user);
        await _context.SaveChangesAsync();

        return Ok(new { message = "User deleted successfully" });
    }
}