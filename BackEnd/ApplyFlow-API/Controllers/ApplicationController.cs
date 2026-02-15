using ApplyFlow_API.Data;
using ApplyFlow_API.DTO;
using ApplyFlow_API.Models;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using static Azure.Core.HttpHeader;

namespace ApplyFlow_API.Controllers
{
    [ApiController]
    [Route("api/application")]
    public class ApplicationController : ControllerBase
    {
        private readonly ApplyFlowDBContext _context;
        public ApplicationController(ApplyFlowDBContext context)
        {
            _context = context;
        }
        [HttpGet("get")]
        public async Task<ActionResult<CreateApplicationDTO>> GetAllApplication()
        {
            var application = await _context.Application.Select(app => new Application
            {
                Id = app.Id,
                CompanyName = app.CompanyName,
                ApplyDate = app.ApplyDate,
                URL = app.URL,
                PortalId = app.PortalId,
                RoleId = app.RoleId,
                Status = app.Status,
                SkillSet = app.SkillSet,
                Notes = app.Notes
            }).ToListAsync();
            return Ok(application);

        }

        [HttpPost("create")]
        public async Task<IActionResult> CreateApplication(CreateApplicationDTO create)
        {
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
                Notes = create.Notes
            };
            _context.Application.AddAsync(application);
            await _context.SaveChangesAsync();
            return Ok(application);

        }

        [HttpPut("update")]
        public async Task<IActionResult> UpdateApplication(Guid id, UpdateApplicationDTO update)
        {
            var application = await _context.Application.FindAsync(id);
            if (application == null)
                return NotFound();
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
            var application = await _context.Application.FindAsync(id);
            if (application == null)
                return NotFound();
            _context.Application.Remove(application);
            await _context.SaveChangesAsync();
            return NoContent();
           
        }
    }
}
