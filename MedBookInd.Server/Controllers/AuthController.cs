using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MedBookInd.Server.DTOs;
using MedBookInd.Server.Models;
using MedBookInd.Server.Services;
using MedBookInd.Server.Data;
using Microsoft.Extensions.Logging;
using Microsoft.AspNetCore.Authorization;
using System.Security.Cryptography;
using System.Collections.Concurrent;

namespace MedBookInd.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly SignInManager<ApplicationUser> _signInManager;
        private readonly RoleManager<IdentityRole> _roleManager;
        private readonly JwtService _jwtService;
        private readonly RoleService _roleService;
        private readonly ILogger<AuthController> _logger;
        private readonly IOtpService _otpService;
        private readonly ApplicationDbContext _context;

        public AuthController(
            UserManager<ApplicationUser> userManager,
            SignInManager<ApplicationUser> signInManager,
            RoleManager<IdentityRole> roleManager,
            JwtService jwtService,
            RoleService roleService,
            ILogger<AuthController> logger,
            IOtpService memoryCacheOtpService,
            ApplicationDbContext dbContext
            )
        {
            _userManager = userManager;
            _signInManager = signInManager;
            _roleManager = roleManager;
            _jwtService = jwtService;
            _roleService = roleService;
            _logger = logger;
            _otpService = memoryCacheOtpService;
            _context = dbContext;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            try
            {
                _logger.LogInformation("Attempting login for email: {Email}", dto.Email);

                var user = await _userManager.FindByEmailAsync(dto.Email);
                if (user == null)
                {
                    _logger.LogWarning("User not found for email: {Email}", dto.Email);
                    return Unauthorized("Invalid email or password.");
                }

                _logger.LogInformation("User found: {UserId}, Email: {Email}", user.Id, user.Email);

                var result = await _signInManager.CheckPasswordSignInAsync(user, dto.Password, false);
                if (!result.Succeeded)
                {
                    _logger.LogWarning("Password check failed for user: {UserId}", user.Id);
                    return Unauthorized("Invalid email or password.");
                }

                _logger.LogInformation("Password check succeeded for user: {UserId}", user.Id);

                var token = await _jwtService.GenerateToken(user);
                var roles = await _roleService.GetUserRolesAsync(user);

                _logger.LogInformation("Login successful for user: {UserId}", user.Id);

                return Ok(new
                {
                    token,
                    User = new
                    {
                        Id = user.Id,
                        FirstName = user.FirstName,
                        LastName = user.LastName,
                        Email = user.Email,
                        Role = roles.FirstOrDefault(),
                        IsOnboarded = user.IsOnboarded,
                        PracticeId = await _context.UserPractices.Where(a => a.UserId == user.Id).Select(a => a.PracticeId).FirstOrDefaultAsync()
                    }
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error during login for email: {Email}", dto.Email);
                return StatusCode(500, "An error occurred during login.");
            }
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                // Validate role
                if (dto.Role != "Admin")
                if (dto.Role != "Admin")
                {
                    return BadRequest("Invalid role specified.");
                }

                // Check if user already exists
                var existingUser = await _userManager.FindByEmailAsync(dto.Email);
                if (existingUser != null)
                {
                    return BadRequest("User with this email already exists.");
                }

                // Create user
                var user = new ApplicationUser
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
                    LastLogin = DateTime.UtcNow
                };

                var result = await _userManager.CreateAsync(user, dto.Password);
                if (!result.Succeeded)
                {
                    return BadRequest(result.Errors);
                }

                await _userManager.AddToRoleAsync(user, dto.Role);

                var token = await _jwtService.GenerateToken(user);
                return Ok(new { token, userId = user.Id });
            }
            catch (Exception ex)
            {
                return BadRequest($"Registration failed: {ex.Message}");
            }
        }

        // Helper to generate a 6-digit OTP
        private string GenerateOtp()
        {
            using var rng = RandomNumberGenerator.Create();
            var bytes = new byte[4];
            rng.GetBytes(bytes);
            int otp = BitConverter.ToInt32(bytes, 0) % 1000000;
            otp = Math.Abs(otp);
            return otp.ToString("D6");
        }

        [HttpPost("reset-password-request")]
        public async Task<IActionResult> ResetPasswordRequest([FromBody] string email)
        {
            var user = await _userManager.FindByEmailAsync(email);
            if (user == null) return BadRequest("User not found.");
            if (user == null) return BadRequest("User not found.");

            var code = GenerateOtp();  // Your existing RNG-generated OTP
            var resetToken = await _userManager.GeneratePasswordResetTokenAsync(user);
            await _otpService.StoreAsync(email, code, resetToken, TimeSpan.FromMinutes(10));
            await _otpService.StoreAsync(email, code, resetToken, TimeSpan.FromMinutes(10));

            // await _emailService.SendAsync(...) 
            return Ok("OTP sent.");
            // await _emailService.SendAsync(...) 
            return Ok("OTP sent.");
        }



        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword(ResetPasswordDto dto)
        {
            var user = await _userManager.FindByEmailAsync(dto.Email);
            if (user == null) return BadRequest("User not found.");
            if (user == null) return BadRequest("User not found.");

            if (!_otpService.Validate(dto.Email, dto.Token, out var resetToken))
                return BadRequest("Invalid or expired OTP.");

            var result = await _userManager.ResetPasswordAsync(user, resetToken, dto.NewPassword);
            return result.Succeeded ? Ok("Password reset successful.")
                                   : BadRequest(result.Errors);
        }


        [HttpPost("validate-token")]
        public IActionResult ValidateToken([FromBody] TokenRequest token)
        {
            try
            {
                var principal = _jwtService.ValidateToken(token.Token);
                if (principal == null)
                {
                    return Unauthorized(new { valid = false, message = "Invalid or expired token." });
                }
                return Ok(new { valid = true });
            }
            catch
            {
                return Unauthorized(new { valid = false, message = "Invalid or expired token." });
            }
        }
    }
    public class TokenRequest
    {
        public string Token { get; set; }
    }
}