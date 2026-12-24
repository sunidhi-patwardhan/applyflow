using ApplyFlow_API.DTO.Profile;
using ApplyFlow_API.Models;
using ApplyFlow_API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using System.Buffers.Text;

namespace ApplyFlow_API.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/profile")]
    public class ProfileController : ControllerBase
    {
        private const string PicturePrefix = "data:image/jpeg;base64,";
        private readonly UserManager<User> _userManager;
        private readonly TokenService _tokens;

        public ProfileController(UserManager<User> userManager, TokenService tokens)
        {
            _userManager = userManager;
            _tokens = tokens;
        }

        [HttpGet]
        public async Task<IActionResult> GetProfile()
        {
            var user = await _userManager.GetUserAsync(User);
            return user == null ? Unauthorized() : Ok(ToResponse(user));
        }

        [HttpPut]
        public async Task<IActionResult> UpdateProfile(UpdateProfileDTO update)
        {
            var picture = update.ProfilePicture;
            if (picture != null && !(picture.StartsWith(PicturePrefix, StringComparison.Ordinal)
                && Base64.IsValid(picture.AsSpan(PicturePrefix.Length))))
                return BadRequest(new { message = "The profile picture must be a JPEG image." });

            var user = await _userManager.GetUserAsync(User);
            if (user == null)
                return Unauthorized();

            user.FirstName = update.FirstName;
            user.LastName = update.LastName;
            user.PhoneNumber = update.PhoneNumber;
            user.Location = update.Location;
            user.JobTitle = update.JobTitle;
            user.LinkedInUrl = update.LinkedInUrl;
            user.ProfilePicture = picture;

            var result = await _userManager.UpdateAsync(user);
            return result.Succeeded ? Ok(ToResponse(user)) : Failed(result);
        }

        [HttpPost("change-password")]
        [EnableRateLimiting("sensitive")]
        public async Task<IActionResult> ChangePassword(ChangePasswordDTO change)
        {
            var user = await _userManager.GetUserAsync(User);
            if (user == null)
                return Unauthorized();

            var result = await _userManager.ChangePasswordAsync(user, change.CurrentPassword, change.NewPassword);
            // The change logs every device out, so give this one a new token.
            return result.Succeeded ? Ok(new { token = _tokens.Create(user) }) : Failed(result);
        }

        [HttpPost("delete-account")]
        [EnableRateLimiting("sensitive")]
        public async Task<IActionResult> DeleteAccount(DeleteAccountDTO delete)
        {
            var user = await _userManager.GetUserAsync(User);
            if (user == null)
                return Unauthorized();
            if (!await _userManager.CheckPasswordAsync(user, delete.Password))
                return BadRequest(new { message = "Your password is incorrect." });

            // The database also deletes the user's applications and feedback (cascade delete).
            var result = await _userManager.DeleteAsync(user);
            return result.Succeeded ? NoContent() : Failed(result);
        }

        private BadRequestObjectResult Failed(IdentityResult result)
        {
            var errors = result.Errors.Select(e =>
                e.Code == nameof(IdentityErrorDescriber.PasswordMismatch) ? "Your current password is incorrect." : e.Description);
            return BadRequest(new { message = string.Join(" ", errors) });
        }

        // Never return the User itself: it also holds the password hash.
        private static object ToResponse(User user) => new
        {
            user.Email,
            user.FirstName,
            user.LastName,
            user.PhoneNumber,
            user.Location,
            user.JobTitle,
            user.LinkedInUrl,
            user.ProfilePicture
        };
    }
}
