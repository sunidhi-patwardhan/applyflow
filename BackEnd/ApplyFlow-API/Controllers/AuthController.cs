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

        public AuthController(UserManager<User> user, IConfiguration configuration)
        {
            _userManager = user;
            _configuration = configuration;
        }

        [HttpPost("register")]
        public async Task<IActionResult> RegisterUser (RegisterDTO register)
        {
            var user = new User
            {
                FirstName = register.FirstName,
                LastName = register.LastName,
                UserName = register.FirstName,
                Email = register.Email,

            };
            var result = await _userManager.CreateAsync(user, register.Password);
            if (!result.Succeeded)           
                return BadRequest(result.Errors);

            return Ok("User registered successfully");
            
        }

        [HttpPost("login")]
        public async Task <IActionResult> Login (LoginDTO login)
        {
            var user = await _userManager.FindByEmailAsync(login.Email);
            if (user == null)
                return Unauthorized("User not registered");
            var validPassword = await _userManager.CheckPasswordAsync(user, login.Password);
            if (!validPassword)
                return Unauthorized("Password doesn't match");
            var token = GenerateJwtToken(user);
            return Ok(new { token });

        }

        [HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword (ForgetPasswordDTO forget)
        {
            var user = await _userManager.FindByEmailAsync(forget.Email);
            if (user == null)
                return Ok();
            var token = await _userManager.GeneratePasswordResetTokenAsync(user);
            return Ok(new { token });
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
