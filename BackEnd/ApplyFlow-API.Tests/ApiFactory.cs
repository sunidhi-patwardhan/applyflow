using ApplyFlow_API.Controllers;
using ApplyFlow_API.Data;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.DependencyInjection;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;

namespace ApplyFlow_API.Tests
{
    // Runs the real API against an empty in-memory SQLite database, so tests never touch your own data.
    public class ApiFactory : WebApplicationFactory<AuthController>
    {
        public const string Password = "Test1!x";
        public Dictionary<string, string> Settings { get; } = new()
        {
            ["Jwt:Key"] = "only-used-by-the-tests-0123456789abcdef",
            ["RateLimit:SensitivePerMinute"] = "1000"
        };
        private readonly SqliteConnection _connection = new("DataSource=:memory:");

        protected override void ConfigureWebHost(IWebHostBuilder builder)
        {
            builder.UseEnvironment("Testing");
            foreach (var (key, value) in Settings)
                builder.UseSetting(key, value);

            builder.ConfigureTestServices(services =>
            {
                foreach (var service in services.Where(s => s.ServiceType == typeof(DbContextOptions<ApplyFlowDBContext>)
                    || s.ServiceType == typeof(IDbContextOptionsConfiguration<ApplyFlowDBContext>)).ToList())
                    services.Remove(service);
                _connection.Open();
                services.AddDbContext<ApplyFlowDBContext>(options => options.UseSqlite(_connection));

                using var provider = services.BuildServiceProvider();
                using var scope = provider.CreateScope();
                scope.ServiceProvider.GetRequiredService<ApplyFlowDBContext>().Database.EnsureCreated();
            });
        }

        public HttpClient Anonymous() => CreateClient(new() { BaseAddress = new("https://localhost") });

        public async Task<HttpClient> LoggedIn(string email)
        {
            var client = Anonymous();
            var registered = await client.PostAsJsonAsync("/api/auth/register", new { firstName = "Sam", lastName = "Lee", email, password = Password });
            registered.EnsureSuccessStatusCode();
            var login = await Login(client, email);
            login.EnsureSuccessStatusCode();
            UseToken(client, await Json(login));
            return client;
        }

        public static Task<HttpResponseMessage> Login(HttpClient client, string email, string password = Password) =>
            client.PostAsJsonAsync("/api/auth/login", new { email, password });

        public static void UseToken(HttpClient client, JsonElement body) =>
            client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", body.GetProperty("token").GetString());

        public static async Task<JsonElement> Json(HttpResponseMessage response) =>
            (await response.Content.ReadFromJsonAsync<JsonElement>()).Clone();

        protected override void Dispose(bool disposing)
        {
            base.Dispose(disposing);
            _connection.Dispose();
        }
    }
}
