using System.ComponentModel.DataAnnotations;

namespace ApplyFlow_API.DTO.Application
{
    public class CreateApplicationDTO
    {
        [Required, StringLength(200)]
        public string CompanyName { get; set; } = null!;
        public int RoleId { get; set; }
        public int PortalId { get; set; }
        [Range(typeof(DateOnly), "2000-01-01", "2100-01-01", ParseLimitsInInvariantCulture = true, ErrorMessage = "Enter a valid application date.")]
        public DateOnly ApplyDate { get; set; }
        [Required, StringLength(2000)]
        [RegularExpression(@"(?i)https?://\S+", ErrorMessage = "The job link must start with http:// or https://.")]
        public string URL { get; set; } = null!;
        // Keep in step with STATUS_OPTIONS in FrontEnd/src/utils/applications.js.
        [Required]
        [AllowedValues("Applied", "Technical", "HR", "Offer", "Rejected", "Withdrawn", ErrorMessage = "Choose a valid status.")]
        public string Status { get; set; } = null!;
        [Required, StringLength(500)]
        public string SkillSet { get; set; } = null!;
        [StringLength(4000)]
        public string? Notes { get; set; }
    }
}
