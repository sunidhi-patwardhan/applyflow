using ApplyFlow_API.Data;
using ApplyFlow_API.DTO.Application;
using ApplyFlow_API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Security.Claims;

namespace ApplyFlow_API.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/application")]
    public class ApplicationController : ControllerBase
    {
        private const string UnknownRoleOrPortal = "Choose a role and a source from the list.";
        private readonly ApplyFlowDBContext _context;
        public ApplicationController(ApplyFlowDBContext context)
        {
            _context = context;
        }
        [HttpGet("get")]
        public async Task<ActionResult<CreateApplicationDTO>> GetAllApplication()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var application = await _context.Application.Where(u => u.UserId == userId).ToListAsync();
            return Ok(application);

        }

        [HttpPost("create")]
        public async Task<IActionResult> CreateApplication(CreateApplicationDTO create)
        {
            if (!await RoleAndPortalExist(create))
                return BadRequest(new { message = UnknownRoleOrPortal });

            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var application = new Application
            {
                Id = new Guid(),
                CompanyName = create.CompanyName,
                ApplyDate = create.ApplyDate,
                URL = create.URL,
                PortalId = create.PortalId,
                RoleId = create.RoleId,
                Status = create.Status,
                SkillSet = create.SkillSet,
                Notes = create.Notes,
                UserId = userId!
            };
            _context.Application.Add(application);
            await _context.SaveChangesAsync();
            return Ok(application);

        }

        [HttpPut("update")]
        public async Task<IActionResult> UpdateApplication(Guid id, UpdateApplicationDTO update)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            //var application = await _context.Application.FindAsync(id);
            var application = await _context.Application.FirstOrDefaultAsync(u => u.Id == id && u.UserId == userId);
            if (application == null)
                return NotFound();
            if (!await RoleAndPortalExist(update))
                return BadRequest(new { message = UnknownRoleOrPortal });

            application.CompanyName = update.CompanyName;
            application.ApplyDate = update.ApplyDate;
            application.URL = update.URL;
            application.PortalId = update.PortalId;
            application.RoleId = update.RoleId;
            application.Status = update.Status;
            application.SkillSet = update.SkillSet;
            application.Notes = update.Notes;

            await _context.SaveChangesAsync();
            return NoContent();

        }

        [HttpDelete("delete")]
        public async Task<IActionResult> RemoveApplication(Guid id)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            var application = await _context.Application.FirstOrDefaultAsync(u => u.Id == id && u.UserId ==userId);
            if (application == null)
                return NotFound();

            _context.Application.Remove(application);
            await _context.SaveChangesAsync();
            return NoContent();
           
        }

        private async Task<bool> RoleAndPortalExist(CreateApplicationDTO application) =>
            await _context.Roles.AnyAsync(r => r.RoleId == application.RoleId)
            && await _context.Portal.AnyAsync(p => p.PortalId == application.PortalId);
    }
}
