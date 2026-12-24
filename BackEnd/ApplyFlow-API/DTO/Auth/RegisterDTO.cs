using System.ComponentModel.DataAnnotations;

namespace ApplyFlow_API.DTO.Auth
{
    public class RegisterDTO
    {
        [Required, StringLength(100)]
        public string FirstName { get; set; } = null!;
        [Required, StringLength(100)]
        public string LastName { get; set; } = null!;
        [Required, EmailAddress, StringLength(256)]
        public string Email { get; set; } = null!;
        public string Password { get; set; } = null!;
    }
}
