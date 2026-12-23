namespace ApplyFlow_API.DTO.Auth
{
    public class ResetPasswordDTO
    {
        public string Email { get; set; }
        public string NewPassword { get; set; } = null!;
        public string Token { get; set; } = null!;
    }
}
