using ApplyFlow_API.Data;
using ApplyFlow_API.DTO.Application;
using ApplyFlow_API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ApplyFlow_API.Controllers
{

    [ApiController]
    [Route("api/dropdown")]
    public class DropDownController : ControllerBase
    {
        private readonly ApplyFlowDBContext _context;

        public DropDownController(ApplyFlowDBContext context)
        {
            _context = context;
        }

        [HttpGet("role")]
        public async Task<ActionResult<List<DropDownDTO>>> GetRoles()
        {
            var roles = await _context.Roles
                .AsNoTracking()
                .OrderBy(r => r.RoleName)
                .Select(r => new DropDownDTO
                {
                    Id = r.RoleId,
                    Name = r.RoleName
                })
                .ToListAsync();

            return Ok(roles);
        }

        [HttpGet("portal")]
        public async Task<ActionResult<List<DropDownDTO>>> FetchPortalDetails()
        {
            var portal = await _context.Portal
                .AsNoTracking()
                .OrderBy(p => p.PortalName)
                .Select(p => new DropDownDTO
                {
                    Id = p.PortalId,
                    Name = p.PortalName
                })
                .ToListAsync();

            return Ok(portal);
        }
    }
}
