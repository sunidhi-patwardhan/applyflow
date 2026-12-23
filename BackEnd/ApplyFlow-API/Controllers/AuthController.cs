using ApplyFlow_API.DTO.Auth;
using ApplyFlow_API.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Identity.Client;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace ApplyFlow_API.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        private readonly UserManager<User> _userManager;
        private readonly IConfiguration _configuration;
        private readonly IWebHostEnvironment _environment;
        private readonly ILogger<AuthController> _logger;

        public AuthController(UserManager<User> user, IConfiguration configuration, IWebHostEnvironment environment, ILogger<AuthController> logger)
        {
            _userManager = user;
            _configuration = configuration;
            _environment = environment;
            _logger = logger;
        }

        [HttpPost("register")]
        public async Task<IActionResult> RegisterUser (RegisterDTO register)
        {
            var user = new User
            {
                FirstName = register.FirstName,
                LastName = register.LastName,
                UserName = register.Email,
                Email = register.Email,

            };
            var result = await _userManager.CreateAsync(user, register.Password);
            if (!result.Succeeded)
            {
                // The email is also the username, so a duplicate is reported twice. Keep only the email error.
                var errors = result.Errors
                    .Where(e => e.Code != nameof(IdentityErrorDescriber.DuplicateUserName))
                    .Select(e => e.Description);
                return BadRequest(new { message = string.Join(" ", errors) });
            }

            return Ok("User registered successfully");
            
        }

        [HttpPost("login")]
        public async Task <IActionResult> Login (LoginDTO login)
        {
            var user = await _userManager.FindByEmailAsync(login.Email);
            if (user == null)
                return Unauthorized("Invalid email or password.");
            var validPassword = await _userManager.CheckPasswordAsync(user, login.Password);
            if (!validPassword)
                return Unauthorized("Invalid email or password.");
            var token = GenerateJwtToken(user);
            return Ok(new { token });

        }

        [HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword (ForgetPasswordDTO forget)
        {
            var user = await _userManager.FindByEmailAsync(forget.Email);
            if (user != null)
            {
                var token = await _userManager.GeneratePasswordResetTokenAsync(user);

                // TODO: email the token to the user. It must never be returned in the response.
                if (_environment.IsDevelopment())
                    _logger.LogInformation("Development only - password reset token for user {UserId}: {Token}", user.Id, token);
            }

            // Same response either way, so callers cannot tell which emails are registered.
            return Ok(new { message = "If that email is registered, password reset instructions will be sent." });
        }

        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword (ResetPasswordDTO reset)
        {
            var user = await _userManager.FindByEmailAsync(reset.Email);

            if (user == null)
                return BadRequest("User doesn't exist");

            var result = await _userManager.ResetPasswordAsync(user, reset.Token, reset.NewPassword);
            if (!result.Succeeded)
                return BadRequest(result.Errors);
            return Ok("Password has been reset!!");
        }



        private string GenerateJwtToken(User user)
        {
            var claims = new[]
            {
                //claim is  piece of identity information about the user.
                new Claim(ClaimTypes.NameIdentifier, user.Id),
                new Claim(ClaimTypes.Email, user.Email!),
                new Claim(ClaimTypes.Name, user.UserName!)

            };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]!));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256); 
            //HMAC: Hash Based Message Authentication Code

            var token = new JwtSecurityToken(claims: claims, expires: DateTime.UtcNow.AddHours(2), signingCredentials: creds);

            return new JwtSecurityTokenHandler().WriteToken(token);

        }

    }
}
