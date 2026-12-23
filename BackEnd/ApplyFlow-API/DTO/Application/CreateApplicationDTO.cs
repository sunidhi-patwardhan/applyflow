using ApplyFlow_API.Models;
using System.ComponentModel.DataAnnotations;

namespace ApplyFlow_API.DTO.Application
{
    public class CreateApplicationDTO
    {
        public string CompanyName { get; set; } = null!;
        public int RoleId { get; set; }
        public int PortalId { get; set; }
        public DateOnly ApplyDate { get; set; }
        public string URL { get; set; } = null!;
        public string Status { get; set; }
        public string SkillSet { get; set; } = null!;
        public string? Notes { get; set; }
    }
}
