using ApplyFlow_API.Data;
using ApplyFlow_API.DTO.Feedback;
using ApplyFlow_API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using System.Security.Claims;

namespace ApplyFlow_API.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/feedback")]
    public class FeedbackController : ControllerBase
    {
        private readonly ApplyFlowDBContext _context;

        public FeedbackController(ApplyFlowDBContext context)
        {
            _context = context;
        }

        [HttpPost]
        [EnableRateLimiting("sensitive")]
        public async Task<IActionResult> SendFeedback(CreateFeedbackDTO create)
        {
            _context.Feedback.Add(new Feedback
            {
                Message = create.Message.Trim(),
                CreatedAt = DateTime.UtcNow,
                UserId = User.FindFirstValue(ClaimTypes.NameIdentifier)!
            });
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
