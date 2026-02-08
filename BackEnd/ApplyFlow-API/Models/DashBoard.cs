using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;

namespace ApplyFlow_API.Models
{
    public class DashBoard
    {
        [Required]
        public string  CompanyName { get; set; }
        [Required]
        public Role Roles { get; set; }
        [Required]
        public DateTime DateOfApplication { get; set; }
        [Required]
        public JobSource ApplicationSource { get; set; }
        [Required]
        public string ApplicationURL { get; set; }
        [Required]
        public JobStatus Status { get; set; }
        public string? Notes { get; set; }



    }
}
