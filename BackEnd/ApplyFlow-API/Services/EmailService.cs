using System.Net;
using System.Net.Mail;

namespace ApplyFlow_API.Services
{
    public class EmailService
    {
        private readonly IConfiguration _configuration;
        private readonly IWebHostEnvironment _environment;
        private readonly ILogger<EmailService> _logger;

        public EmailService(IConfiguration configuration, IWebHostEnvironment environment, ILogger<EmailService> logger)
        {
            _configuration = configuration;
            _environment = environment;
            _logger = logger;
        }

        public async Task SendPasswordResetAsync(string to, string link)
        {
            var smtp = _configuration.GetSection("Smtp");
            if (string.IsNullOrWhiteSpace(smtp["Host"]))
            {
                // The link lets anyone reset the password, so it is only ever logged in development.
                if (_environment.IsDevelopment())
                    _logger.LogInformation("Development only - password reset link: {Link}", link);
                else
                    _logger.LogError("A password reset email was not sent because Smtp:Host is not set.");
                return;
            }

            try
            {
                using var client = new SmtpClient(smtp["Host"], smtp.GetValue<int>("Port"))
                {
                    EnableSsl = smtp.GetValue<bool>("EnableSsl"),
                    Credentials = new NetworkCredential(smtp["UserName"], smtp["Password"])
                };
                using var message = new MailMessage(smtp["From"]!, to)
                {
                    Subject = "Reset your ApplyFlow password",
                    Body = $"Open this link to choose a new password:\r\n\r\n{link}\r\n\r\nIf you didn't ask for this, you can ignore this email."
                };
                await client.SendMailAsync(message);
            }
            catch (Exception exception)
            {
                _logger.LogError(exception, "A password reset email could not be sent.");
            }
        }
    }
}
