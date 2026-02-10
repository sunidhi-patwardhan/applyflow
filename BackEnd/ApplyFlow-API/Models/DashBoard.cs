using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;

namespace ApplyFlow_API.Models
{
    public class DashBoard
    {
        public Guid Id { get; set; }
        [Required]
        public string  CompanyName { get; set; }
        public int RoleId { get; set; }
        [Required]
        public Role Role { get; set; }
        [Required]
        public DateTime ApplyDate { get; set; }
        public int PortalId { get; set; }
        [Required]
        public Portal Portal { get; set; }
        [Required]
        public string URL { get; set; }
        [Required]
        public Status Status { get; set; }
        public string? Notes { get; set; }



    }
}
