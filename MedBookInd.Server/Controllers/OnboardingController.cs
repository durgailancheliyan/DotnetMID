using Microsoft.AspNetCore.Mvc;
using MedBookInd.Server.DTOs;
using MedBookInd.Server.Models;
using MedBookInd.Server.Services;
using System;
using System.Collections.Generic;
using System.Security.Claims;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Cors;
using System.IO;
using Microsoft.AspNetCore.Identity;

namespace MedBookInd.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OnboardingController : ControllerBase
    {
        private readonly IPracticeService _practiceService;
        private readonly ILocationService _locationService;
        private readonly IPracticeRoleService _practiceRoleService;
        private readonly IUserService _userService;
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly RoleManager<IdentityRole> _roleManager;


        public OnboardingController(
            IPracticeService practiceService,
            ILocationService locationService,
            IPracticeRoleService practiceRoleService,
            IUserService userService,
            UserManager<ApplicationUser> userManager,
            RoleManager<IdentityRole> roleManager)
        {
            _practiceService = practiceService;
            _locationService = locationService;
            _practiceRoleService = practiceRoleService;
            _userService = userService;
            _userManager = userManager;
            _roleManager = roleManager;
        }

        [HttpGet("{userId}/data")]
        public async Task<IActionResult> GetOnboardingData(string userId)
        {
            if (string.IsNullOrEmpty(userId))
                return BadRequest("User ID is required.");

            // Fetch onboarding data for the user
            var practice = await _practiceService.GetByUserIdAsync(userId);
            if (practice == null)
            {
                return NoContent();
            }
            var practiceres = new
            {
                Id = practice.Id,
                Name = practice.Name,
                Type = practice.Type,
                Description = practice.Description,
                Address = practice.Address,
                Email = practice.Email,
                Phone = practice.Phone,
                Website = practice.Website,
                Logo = practice.Logo,
            };
            var locations = await _locationService.GetByUserIdAsync(practiceres.Id);
            var locationsres = new List<object>();
            foreach (var location in locations)
            {
                locationsres.Add(new
                {
                    Id = location.Id,
                    Name = location.Name,
                    Address = location.Address,
                    City = location.City,
                    State = location.State,
                    PostalCode = location.PostalCode,
                    Phone = location.Phone,
                    PracticeId = location.PracticeId
                });
            }
            var roles = await _practiceRoleService.GetByPracticeIdAsync(practice.Id);
            var rolesres = new List<object>();
            foreach (var role in roles)
            {
                rolesres.Add(new
                {
                    Id = role.Id,
                    Name = role.IdentityRole.Name,
                    PracticeId = role.PracticeId,
                });
            }
            var users = await _userService.GetByUserIdAsync(practice.Id);
            var usersres = new List<object>();
            foreach (var user in users)
            {
                usersres.Add(new
                {
                    Id = user.Id,
                    Email = user.Email,
                    FirstName = user.FirstName,
                    LastName = user.LastName,
                    Phone = user.PhoneNumber,
                    LocationId = user.UserLocations?.FirstOrDefault()?.LocationId,
                    PracticeId = user.UserPractices?.FirstOrDefault()?.PracticeId,
                    Role = user.UserRoles?.FirstOrDefault()?.PracticeRoleId
                });
            }

            return Ok(new
            {
                Practice = practiceres,
                Locations = locationsres,
                PracticeRoles = rolesres,
                AdditionalUsers = usersres
            });
        }

        // POST: api/onboarding/practice
        [HttpPost("practice/{userId}")]
        public async Task<IActionResult> SavePractice(string userId, [FromForm] PracticeRequest dto)
        {
            try
            {
                if (dto == null)
                    return BadRequest("Practice data is required.");
                byte[]? logoBytes = null;
                if (dto.Logo != null)
                {
                    using (var ms = new MemoryStream())
                    {
                        await dto.Logo.CopyToAsync(ms);
                        logoBytes = ms.ToArray();
                    }
                }
                var Exists = await _practiceService.GetByUserIdAsync(userId);
                if (Exists == null)
                {

                    var practice = await _practiceService.CreateAsync(new Practice
                    {
                        Name = dto.Name,
                        Type = dto.Type,
                        Description = dto.Description,
                        Address = dto.Address,
                        Email = dto.Email,
                        Phone = dto.Phone,
                        Website = dto.Website,
                        Logo = logoBytes,
                    }, userId);


                    var identityRole = await _roleManager.FindByNameAsync("Admin");
                    if (identityRole == null)
                        return BadRequest("Admin IdentityRole does not exist.");
                    // Create PracticeRole for this practice
                    var practiceRole = await _practiceRoleService.CreateAsync(new PracticeRole
                    {
                        PracticeId = practice.Id,
                        IdentityRoleId = identityRole.Id
                    });
                    // Assign PracticeRole to the user
                    if (practiceRole.Id != null)
                    {
                        await _userService.CreateUserRoleAsync(new UserRole
                        {
                            UserId = userId,
                            PracticeRoleId = practiceRole.Id,
                            PracticeId = practice.Id
                        });
                    }
                    return Ok(practice);
                }
                else
                {
                    var practice = await _practiceService.UpdateAsync(new Practice
                    {
                        Id = Exists.Id,
                        Name = dto.Name,
                        Type = dto.Type,
                        Description = dto.Description,
                        Address = dto.Address,
                        Email = dto.Email,
                        Phone = dto.Phone,
                        Website = dto.Website,
                        Logo = logoBytes,
                    });

                    return Ok(practice);
                }
            }
            catch (Exception ex)
            {
                throw ex;
            }


        }

        // POST: api/onboarding/location/bulk
        [HttpPost("location/{userId}/bulk")]
        public async Task<IActionResult> SaveLocations(string userId, [FromBody] List<LocationRequest> locations)
        {
            if (locations == null || locations.Count == 0)
                return BadRequest("Locations data is required.");

            var createdLocations = new List<Location>();
            foreach (var dto in locations)
            {
                var Exist = await _locationService.GetByIdAsync(dto.Id);
                if (Exist != null)
                {
                    Exist.Name = dto.Name;
                    Exist.Address = dto.Address;
                    Exist.City = dto.City;
                    Exist.State = dto.State;
                    Exist.PostalCode = dto.PostalCode;
                    Exist.Phone = dto.Phone;
                    Exist.PracticeId = dto.PracticeId;
                    Exist.UpdatedAt = DateTime.UtcNow;
                    Exist.UpdatedBy = userId;

                    var updatedLocation = await _locationService.UpdateAsync(Exist);
                    if (updatedLocation)
                        createdLocations.Add(Exist);
                    continue;
                }

                var location = await _locationService.CreateAsync(new Location
                {
                    Name = dto.Name,
                    Address = dto.Address,
                    City = dto.City,
                    State = dto.State,
                    PostalCode = dto.PostalCode,
                    Phone = dto.Phone,
                    PracticeId = dto.PracticeId,
                    CreatedAt = DateTime.UtcNow,
                    CreatedBy = userId
                });
                var userlocation = await _locationService.CreateUserLocationAsync(new UserLocation()
                {
                    UserId = userId,
                    LocationId = location.Id,
                });

                createdLocations.Add(location);
            }

            return Ok(createdLocations);
        }

        // POST: api/onboarding/practicerole/bulk
        [HttpPost("practicerole/bulk")]
        public async Task<IActionResult> SavePracticeRoles([FromBody] List<PracticeRoleRequest> roles)
        {
            if (roles == null || roles.Count == 0)
                return BadRequest("Practice roles data is required.");

            var createdRoles = new List<PracticeRole>();
            foreach (var dto in roles)
            {
                if (dto.Id != null)
                {
                    var Exists = await _practiceRoleService.GetRoleAsync(dto.Id);
                    if (Exists != null)
                    {
                        createdRoles.Add(Exists);
                        continue;
                    }
                }
                var identityRole = await _practiceRoleService.CreateIdentityRoleAsync(dto.Name);
                var practiceRole = await _practiceRoleService.CreateAsync(new PracticeRole
                {
                    Id = new Guid(),
                    PracticeId = dto.PracticeId,
                    IdentityRoleId = identityRole.Id // Link to IdentityRole
                });
                createdRoles.Add(practiceRole);
            }
            var rolesres = new List<object>();
            foreach (var role in createdRoles)
            {
                rolesres.Add(new
                {
                    Id = role.Id,
                    Name = role.IdentityRole.Name,
                    PracticeId = role.PracticeId,
                });
            }
            return Ok(rolesres);
        }

        // POST: api/onboarding/user/bulk
        [HttpPost("user/{userId}/bulk")]
        public async Task<IActionResult> SaveUsers(string userId, [FromBody] List<UserRequest> users)
        {
            if (users == null || users.Count == 0)
                return BadRequest("Users data is required.");

            var createdUsers = new List<ApplicationUser>();
            var createdPracticeUsers = new List<UserPractice>();
            var createdLocationUsers = new List<UserLocation>();
            var createdUserRoles = new List<UserRole>();

            foreach (var dto in users)
            {
                // 1. Check if ApplicationUser exists by email
                var user = await _userService.GetByEmailAsync(dto.Email);
                if (user == null)
                {
                    var newUser = new ApplicationUser()
                    {
                        UserName = dto.Email,
                        Email = dto.Email,
                        FirstName = dto.FirstName,
                        LastName = dto.LastName,
                        IsTemporary = false,
                        IsOnboarded = false,
                        CreatedAt = DateTime.UtcNow,
                        CreatedBy = "",
                        PhoneNumber = dto.Phone,
                        IsActive = true,
                        LastLogin = DateTime.UtcNow,
                    };
                    user = await _userService.CreateAsync(newUser);
                    if (user == null) continue;
                }
                else
                {
                    // Update user details if changed
                    user.PhoneNumber = dto.Phone;
                    user.FirstName = dto.FirstName;
                    user.LastName = dto.LastName;
                    user.IsOnboarded = true;
                    user.UpdatedAt = DateTime.UtcNow;
                    user.UpdatedBy = userId;
                    await _userService.UpdateAsync(user);
                }
                createdUsers.Add(user);

                // 2. Link user to practice (if PracticeId is provided)
                if (dto.PracticeId != null)
                {
                    var practiceUser = await _userService.GetPracticeUserAsync(user.Id, dto.PracticeId);
                    if (practiceUser == null)
                    {
                        practiceUser = await _userService.CreatePracticeUserAsync(new UserPractice
                        {
                            UserId = user.Id,
                            PracticeId = dto.PracticeId
                        });
                    }
                    createdPracticeUsers.Add(practiceUser);
                }

                // 3. Link user to location (if LocationId is provided)
                if (dto.LocationId != null)
                {
                    var locationUser = await _userService.GetLocationUserAsync(user.Id, dto.LocationId);
                    if (locationUser == null)
                    {
                        locationUser = await _userService.CreateLocationUserAsync(new UserLocation
                        {
                            UserId = user.Id,
                            LocationId = dto.LocationId
                        });
                    }
                    createdLocationUsers.Add(locationUser);
                }

                // 4. Link user to role (if PracticeRoleId is provided)
                if (dto.Role != null)
                {
                    var userRole = await _userService.GetUserRoleAsync(user.Id, dto.Role);
                    if (userRole == null)
                    {
                        userRole = await _userService.CreateUserRoleAsync(new UserRole
                        {
                            UserId = user.Id,
                            PracticeId = dto.PracticeId,
                            PracticeRoleId = dto.Role
                        });
                    }
                    //IdentityRole with IdentityUser
                    if(userRole.PracticeRole.IdentityRole != null)
                    {
                        //var userList = await _userManager.GetUsersInRoleAsync(userRole.PracticeRole.IdentityRole.Name);
                        //if (!userList.Contains(user))
                        await _userManager.AddToRoleAsync(user, userRole.PracticeRole.IdentityRole.Name);
                    }
                    createdUserRoles.Add(userRole);
                }
            }

            return Ok(new
            {
                Users = createdUsers,
                PracticeUsers = createdPracticeUsers,
                LocationUsers = createdLocationUsers,
                UserRoles = createdUserRoles
            });
        }

        // POST: api/onboarding/subscription
        [HttpPost("subscription")]
        public IActionResult SaveSubscription([FromBody] SubscriptionRequest dto)
        {
            // Implement your subscription logic here
            // Example: Save subscription plan and admin primary location
            return Ok(new { success = true });
        }

        // GET: api/onboarding/status
        [HttpGet("{userId}/status")]
        public IActionResult GetOnboardingStatus(string userId)
        {
            return Ok(new { isOnboarded = false, userId });
        }
    }
}