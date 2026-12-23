using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ApplyFlow_API.Models
{
    public class Application
    {
        public Guid Id { get; set; }
        public string CompanyName { get; set; } = null!;
        public DateOnly ApplyDate { get; set; }
        public string? Notes { get; set; }
        public string URL { get; set; } = null!;
        public int RoleId { get; set; }
        public int PortalId { get; set; }
        public string SkillSet { get; set; } = null!;
        public string Status { get; set; } = null!;
        public string UserId { get; set; } = null!;
        public User User { get; set; } = null!;
    }
}
