using Microsoft.AspNetCore.Identity;

namespace ApplyFlow_API.Models
{
    public class User : IdentityUser
    {
        public string FirstName { get; set; } = null!;
        public string LastName { get; set; } = null!;
    }
}
