using ApplyFlow_API.Data;
using Microsoft.Extensions.DependencyInjection;
using System.Net;
using System.Net.Http.Json;
using System.Net.Sockets;
using System.Text;
using static ApplyFlow_API.Tests.ApiFactory;

namespace ApplyFlow_API.Tests
{
    public class ApiTests : IClassFixture<ApiFactory>
    {
        private readonly ApiFactory _api;

        public ApiTests(ApiFactory api)
        {
            _api = api;
        }

        private static object Application(string status = "Applied", string url = "https://example.test/job", int roleId = 1,
            int portalId = 1, string company = "Contoso", string applyDate = "2026-12-01") =>
            new { companyName = company, roleId, portalId, applyDate, url, status, skillSet = "C#" };

        private static async Task<string> Create(HttpClient client)
        {
            var response = await client.PostAsJsonAsync("/api/application/create", Application());
            response.EnsureSuccessStatusCode();
            return (await Json(response)).GetProperty("id").GetString()!;
        }

        [Fact]
        public async Task Data_needs_a_login()
        {
            var client = _api.Anonymous();
            foreach (var url in new[] { "/api/application/get", "/api/profile" })
                Assert.Equal(HttpStatusCode.Unauthorized, (await client.GetAsync(url)).StatusCode);
        }

        [Fact]
        public async Task Users_only_reach_their_own_applications()
        {
            var owner = await _api.LoggedIn("owner@x.test");
            var other = await _api.LoggedIn("other@x.test");
            var id = await Create(owner);

            Assert.Equal(0, (await Json(await other.GetAsync("/api/application/get"))).GetArrayLength());
            Assert.Equal(HttpStatusCode.NotFound, (await other.PutAsJsonAsync($"/api/application/update?id={id}", Application("Offer"))).StatusCode);
            Assert.Equal(HttpStatusCode.NotFound, (await other.DeleteAsync($"/api/application/delete?id={id}")).StatusCode);

            Assert.Equal(HttpStatusCode.NoContent, (await owner.PutAsJsonAsync($"/api/application/update?id={id}", Application("Offer"))).StatusCode);
            var saved = await Json(await owner.GetAsync("/api/application/get"));
            Assert.Equal("Offer", saved[0].GetProperty("status").GetString());
        }

        [Fact]
        public async Task Invalid_applications_are_refused()
        {
            var client = await _api.LoggedIn("invalid@x.test");
            foreach (var application in new[]
            {
                Application(status: "Banana"), Application(url: "javascript:alert(1)"), Application(roleId: 99),
                Application(portalId: 99), Application(company: " "), Application(company: new string('a', 201)),
                Application(applyDate: "0001-01-01")
            })
                Assert.Equal(HttpStatusCode.BadRequest, (await client.PostAsJsonAsync("/api/application/create", application)).StatusCode);

            foreach (var status in new[] { "Applied", "Technical", "HR", "Offer", "Rejected", "Withdrawn" })
                Assert.Equal(HttpStatusCode.OK, (await client.PostAsJsonAsync("/api/application/create", Application(status))).StatusCode);
        }

        [Fact]
        public async Task Five_wrong_passwords_lock_the_account()
        {
            var client = await _api.LoggedIn("locked@x.test");
            for (var i = 0; i < 5; i++)
                Assert.Equal(HttpStatusCode.Unauthorized, (await Login(client, "locked@x.test", "wrong")).StatusCode);

            var locked = await Login(client, "locked@x.test");
            var unknown = await Login(client, "nobody@x.test");
            Assert.Equal(HttpStatusCode.Unauthorized, locked.StatusCode);
            // Both look the same, so nobody can find out which emails are registered.
            Assert.Equal(await unknown.Content.ReadAsStringAsync(), await locked.Content.ReadAsStringAsync());
        }

        [Fact]
        public async Task Changing_the_password_logs_out_other_devices()
        {
            var thisDevice = await _api.LoggedIn("devices@x.test");
            var otherDevice = _api.Anonymous();
            UseToken(otherDevice, await Json(await Login(otherDevice, "devices@x.test")));
            Assert.Equal(HttpStatusCode.OK, (await otherDevice.GetAsync("/api/profile")).StatusCode);

            var changed = await thisDevice.PostAsJsonAsync("/api/profile/change-password", new { currentPassword = Password, newPassword = "Next1!x" });
            Assert.Equal(HttpStatusCode.OK, changed.StatusCode);
            UseToken(thisDevice, await Json(changed));

            Assert.Equal(HttpStatusCode.OK, (await thisDevice.GetAsync("/api/profile")).StatusCode);
            Assert.Equal(HttpStatusCode.Unauthorized, (await otherDevice.GetAsync("/api/profile")).StatusCode);
        }

        [Fact]
        public async Task Deleting_an_account_removes_only_its_own_data()
        {
            var leaving = await _api.LoggedIn("leaving@x.test");
            var staying = await _api.LoggedIn("staying@x.test");
            await Create(leaving);
            await Create(staying);
            Assert.Equal(HttpStatusCode.NoContent, (await leaving.PostAsJsonAsync("/api/feedback", new { message = "Hi" })).StatusCode);

            Assert.Equal(HttpStatusCode.BadRequest, (await leaving.PostAsJsonAsync("/api/profile/delete-account", new { password = "wrong" })).StatusCode);
            Assert.Equal(1, (await Json(await leaving.GetAsync("/api/application/get"))).GetArrayLength());

            Assert.Equal(HttpStatusCode.NoContent, (await leaving.PostAsJsonAsync("/api/profile/delete-account", new { password = Password })).StatusCode);
            Assert.Equal(HttpStatusCode.Unauthorized, (await leaving.GetAsync("/api/application/get")).StatusCode);
            Assert.Equal(1, (await Json(await staying.GetAsync("/api/application/get"))).GetArrayLength());

            using var scope = _api.Services.CreateScope();
            var database = scope.ServiceProvider.GetRequiredService<ApplyFlowDBContext>();
            Assert.DoesNotContain(database.Application.ToList(), a => !database.Users.Any(u => u.Id == a.UserId));
            Assert.Empty(database.Feedback.ToList());
        }

        [Fact]
        public async Task New_databases_come_with_roles_and_sources()
        {
            var client = _api.Anonymous();
            Assert.Equal(6, (await Json(await client.GetAsync("/api/dropdown/role"))).GetArrayLength());
            Assert.Equal(6, (await Json(await client.GetAsync("/api/dropdown/portal"))).GetArrayLength());
        }

        [Fact]
        public async Task Too_many_attempts_are_refused()
        {
            using var api = new ApiFactory { Settings = { ["RateLimit:SensitivePerMinute"] = "2" } };
            var client = api.Anonymous();
            await Login(client, "a@x.test");
            await Login(client, "b@x.test");
            var refused = await Login(client, "c@x.test");

            Assert.Equal(HttpStatusCode.TooManyRequests, refused.StatusCode);
            Assert.Contains("wait a minute", (await Json(refused)).GetProperty("message").GetString());
            Assert.Equal(HttpStatusCode.OK, (await client.GetAsync("/api/dropdown/role")).StatusCode);
        }

        [Fact]
        public async Task Unexpected_errors_are_hidden_but_readable_by_the_website()
        {
            using var api = new ApiFactory();
            var client = api.Anonymous();
            client.DefaultRequestHeaders.Add("Origin", "http://localhost:5173");
            Assert.Equal(HttpStatusCode.OK, (await client.GetAsync("/health")).StatusCode);

            using (var scope = api.Services.CreateScope())
                scope.ServiceProvider.GetRequiredService<ApplyFlowDBContext>().Database.EnsureDeleted();
            var failed = await client.GetAsync("/api/dropdown/role");

            Assert.Equal(HttpStatusCode.InternalServerError, failed.StatusCode);
            Assert.Equal("Something went wrong. Please try again.", (await Json(failed)).GetProperty("message").GetString());
            Assert.Equal("http://localhost:5173", failed.Headers.GetValues("Access-Control-Allow-Origin").Single());
        }

        [Fact]
        public async Task Forgotten_passwords_can_be_reset_from_the_email()
        {
            using var mailServer = new TcpListener(IPAddress.Loopback, 0);
            mailServer.Start();
            var received = ReceiveEmail(mailServer);
            using var api = new ApiFactory
            {
                Settings =
                {
                    ["Smtp:Host"] = "127.0.0.1",
                    ["Smtp:Port"] = ((IPEndPoint)mailServer.LocalEndpoint).Port.ToString(),
                    ["Smtp:EnableSsl"] = "false",
                    ["Smtp:From"] = "noreply@x.test"
                }
            };
            var client = await api.LoggedIn("forgot@x.test");
            var known = await client.PostAsJsonAsync("/api/auth/forgot-password", new { email = "forgot@x.test" });
            var unknown = await client.PostAsJsonAsync("/api/auth/forgot-password", new { email = "nobody@x.test" });
            Assert.Equal(await unknown.Content.ReadAsStringAsync(), await known.Content.ReadAsStringAsync());

            var email = await received.WaitAsync(TimeSpan.FromSeconds(15));
            Assert.Contains("forgot@x.test", email);
            var token = Uri.UnescapeDataString(email.Split("&token=")[1].Split('\r', '\n')[0]);
            var reset = await client.PostAsJsonAsync("/api/auth/reset-password", new { email = "forgot@x.test", token, newPassword = "Next1!x" });

            Assert.Equal(HttpStatusCode.OK, reset.StatusCode);
            Assert.Equal(HttpStatusCode.OK, (await Login(client, "forgot@x.test", "Next1!x")).StatusCode);
        }

        // The smallest mail server that accepts one message, and returns its decoded text.
        private static async Task<string> ReceiveEmail(TcpListener server)
        {
            using var connection = await server.AcceptTcpClientAsync();
            using var stream = connection.GetStream();
            using var reader = new StreamReader(stream);
            using var writer = new StreamWriter(stream) { AutoFlush = true, NewLine = "\r\n" };
            var message = new StringBuilder();
            await writer.WriteLineAsync("220 ready");
            while (await reader.ReadLineAsync() is { } line)
            {
                if (line != "DATA")
                {
                    await writer.WriteLineAsync("250 ok");
                    continue;
                }
                await writer.WriteLineAsync("354 go");
                while (await reader.ReadLineAsync() is { } text && text != ".")
                    message.AppendLine(text);
                await writer.WriteLineAsync("250 ok");
                // Undo quoted-printable: soft line breaks, encoded line breaks and =3D.
                return message.ToString().Replace("=\r\n", "").Replace("=0D=0A", "\r\n").Replace("=3D", "=");
            }
            return "";
        }
    }
}
