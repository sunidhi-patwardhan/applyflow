using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;

namespace ApplyFlow_API.Models
{
    public class User : IdentityUser
    {
        public string FirstName { get; set; } = null!;
        public string LastName { get; set; } = null!;
        [MaxLength(100)]
        public string? Location { get; set; }
        [MaxLength(100)]
        public string? JobTitle { get; set; }
        [MaxLength(300)]
        public string? LinkedInUrl { get; set; }
        public string? ProfilePicture { get; set; }
    }
}
