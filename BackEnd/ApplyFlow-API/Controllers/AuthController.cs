using ApplyFlow_API.DTO.Auth;
using ApplyFlow_API.Models;
using ApplyFlow_API.Services;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace ApplyFlow_API.Controllers
{
    [ApiController]
    [Route("api/auth")]
    [EnableRateLimiting("sensitive")]
    public class AuthController : ControllerBase
    {
        private readonly UserManager<User> _userManager;
        private readonly IConfiguration _configuration;
        private readonly SignInManager<User> _signInManager;
        private readonly TokenService _tokens;
        private readonly EmailService _email;

        public AuthController(UserManager<User> user, SignInManager<User> signInManager, IConfiguration configuration, TokenService tokens, EmailService email)
        {
            _userManager = user;
            _configuration = configuration;
            _signInManager = signInManager;
            _tokens = tokens;
            _email = email;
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
            var valid = user != null
                && (await _signInManager.CheckPasswordSignInAsync(user, login.Password, lockoutOnFailure: true)).Succeeded;

            // Same message for an unknown email, a wrong password and a locked account, so callers cannot tell which emails are registered.
            if (!valid)
                return Unauthorized(new { message = "Invalid email or password. After 5 wrong tries, wait 5 minutes before trying again." });
            return Ok(new { token = _tokens.Create(user!) });

        }

        [HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword (ForgetPasswordDTO forget)
        {
            var user = await _userManager.FindByEmailAsync(forget.Email);
            if (user != null)
            {
                var token = await _userManager.GeneratePasswordResetTokenAsync(user);

                // The link must never be returned in the response.
                // The values follow '#', so browsers never send them to a server or write them to access logs.
                var link = $"{_configuration["CORS:AllowedOrigins:0"]}/reset-password#email={Uri.EscapeDataString(user.Email!)}&token={Uri.EscapeDataString(token)}";
                // Not awaited: waiting for the mail server would show callers which emails are registered.
                _ = _email.SendPasswordResetAsync(user.Email!, link);
            }

            // Same response either way, so callers cannot tell which emails are registered.
            return Ok(new { message = "If that email is registered, password reset instructions will be sent." });
        }

        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword (ResetPasswordDTO reset)
        {
            var user = await _userManager.FindByEmailAsync(reset.Email);

            // Same message for an unknown email and a bad token, so callers cannot tell which emails are registered.
            const string invalidLink = "This reset link is invalid or has expired. Please request a new one.";
            if (user == null)
                return BadRequest(new { message = invalidLink });

            var result = await _userManager.ResetPasswordAsync(user, reset.Token, reset.NewPassword);
            if (!result.Succeeded)
            {
                var errors = result.Errors
                    .Select(e => e.Code == nameof(IdentityErrorDescriber.InvalidToken) ? invalidLink : e.Description);
                return BadRequest(new { message = string.Join(" ", errors) });
            }
            return Ok("Password has been reset!!");
        }

    }
}
