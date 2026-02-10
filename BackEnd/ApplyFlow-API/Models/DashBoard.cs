using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ApplyFlow_API.Models
{
    public class DashBoard
    {
        public Guid Id { get; set; }
        public string CompanyName { get; set; } = null!;
        public DateOnly ApplyDate { get; set; }
        public string? Notes { get; set; }
        public string URL { get; set; } = null!;
        [ForeignKey(nameof(Role))]
        public int RoleId { get; set; }
        [ForeignKey(nameof(Portal))]
        public int PortalId { get; set; }
        public Role Role { get; set; } = null!;
        public Portal Portal { get; set; } = null!;
        
        public Status Status { get; set; }
    }
}
