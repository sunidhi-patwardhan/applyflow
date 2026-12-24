using System.ComponentModel.DataAnnotations;

namespace ApplyFlow_API.DTO.Profile
{
    public class UpdateProfileDTO
    {
        [Required, MaxLength(100)]
        public string FirstName { get; set; } = null!;
        [Required, MaxLength(100)]
        public string LastName { get; set; } = null!;
        [Phone, MaxLength(20)]
        public string? PhoneNumber { get; set; }
        [MaxLength(100)]
        public string? Location { get; set; }
        [MaxLength(100)]
        public string? JobTitle { get; set; }
        [Url, MaxLength(300)]
        public string? LinkedInUrl { get; set; }
        // A small JPEG as a data URL. The website shrinks pictures before sending them.
        [MaxLength(200_000)]
        public string? ProfilePicture { get; set; }
    }
}
