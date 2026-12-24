using System.ComponentModel.DataAnnotations;

namespace ApplyFlow_API.DTO.Feedback
{
    public class CreateFeedbackDTO
    {
        [Required, MaxLength(2000)]
        public string Message { get; set; } = null!;
    }
}
