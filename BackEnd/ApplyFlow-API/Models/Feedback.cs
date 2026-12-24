using System.ComponentModel.DataAnnotations;

namespace ApplyFlow_API.Models
{
    public class Feedback
    {
        public int Id { get; set; }
        [MaxLength(2000)]
        public string Message { get; set; } = null!;
        public DateTime CreatedAt { get; set; }
        public string UserId { get; set; } = null!;
        public User User { get; set; } = null!;
    }
}
