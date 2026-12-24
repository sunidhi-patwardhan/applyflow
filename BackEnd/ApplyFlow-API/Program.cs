using ApplyFlow_API.Data;
using ApplyFlow_API.Models;
using ApplyFlow_API.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Scalar.AspNetCore;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using System.Threading.RateLimiting;

var builder = WebApplication.CreateBuilder(args);

ConfigurationManager configuration = builder.Configuration;

// Never commit this key. Use user-secrets locally and the Jwt__Key environment variable elsewhere.
var jwtKey = configuration["Jwt:Key"];
var usesTemporaryKey = builder.Environment.IsDevelopment() && string.IsNullOrWhiteSpace(jwtKey);
if (usesTemporaryKey)
    configuration["Jwt:Key"] = jwtKey = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32));
if (string.IsNullOrWhiteSpace(jwtKey) || Encoding.UTF8.GetByteCount(jwtKey) < 32)
    throw new InvalidOperationException("Jwt:Key must be set to at least 32 bytes.");

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSingleton<TokenService>();
builder.Services.AddSingleton<EmailService>();
builder.Services.AddDbContext<ApplyFlowDBContext>(options =>
{
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"),
        sql => sql.EnableRetryOnFailure(maxRetryCount: 3, maxRetryDelay: TimeSpan.FromSeconds(5), errorNumbersToAdd: null));
});
builder.Services.AddIdentity<User, IdentityRole>(options => options.User.RequireUniqueEmail = true).AddEntityFrameworkStores<ApplyFlowDBContext>().AddDefaultTokenProviders();
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;

})
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidIssuer = configuration["Jwt:Issuer"],
            ValidAudience = configuration["Jwt:Audience"],
            ValidateIssuerSigningKey = true,
            ValidateLifetime = true,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey))

        };
        options.Events = new JwtBearerEvents
        {
            // Refuse tokens of deleted users, and tokens from before the last password change.
            OnTokenValidated = async context =>
            {
                var users = context.HttpContext.RequestServices.GetRequiredService<UserManager<User>>();
                var user = await users.GetUserAsync(context.Principal!);
                if (user == null || user.SecurityStamp != context.Principal!.FindFirstValue(TokenService.StampClaim))
                    context.Fail("This login is no longer valid.");
            }
        };
    });
builder.Services.AddAuthorization();

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.OnRejected = async (context, cancellationToken) =>
        await context.HttpContext.Response.WriteAsJsonAsync(new { message = "Too many attempts. Please wait a minute and try again." }, cancellationToken);
    // shortcut: counts per IP address in memory, add forwarded headers behind a proxy and a shared store for several servers.
    options.AddPolicy("sensitive", context => RateLimitPartition.GetFixedWindowLimiter(
        context.Connection.RemoteIpAddress?.ToString() ?? "unknown",
        _ => new FixedWindowRateLimiterOptions
        {
            PermitLimit = configuration.GetValue("RateLimit:SensitivePerMinute", 10),
            Window = TimeSpan.FromMinutes(1)
        }));
});

builder.Services.AddCors(options => options.AddPolicy("AllowSpecificOrigins", policy => 
    policy.WithOrigins(configuration.GetSection("CORS:AllowedOrigins").Get<string[]>() ?? new string[] {})
          .AllowAnyHeader().AllowAnyMethod().AllowCredentials()
          .WithExposedHeaders(configuration.GetSection("CORS:ExposedHeaders").Get<string[]>() ?? new string[] { })));

var app = builder.Build();

// Migrations also add the starting roles and sources. Elsewhere, run them as a separate deployment step.
if (app.Environment.IsDevelopment())
{
    if (usesTemporaryKey)
        app.Logger.LogWarning("Jwt:Key is not set, so logins end when the API restarts. To keep them, set it with dotnet user-secrets.");
    using var scope = app.Services.CreateScope();
    await scope.ServiceProvider.GetRequiredService<ApplyFlowDBContext>().Database.MigrateAsync();
}

// Configure the HTTP request pipeline.
// Also writes the exception to the log.
app.UseExceptionHandler(error => error.Run(context =>
    context.Response.WriteAsJsonAsync(new { message = "Something went wrong. Please try again." })));

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference(options =>
    {
        options
        .WithTitle("ApplyFlow")
        .WithTheme(ScalarTheme.Mars)
        .WithDefaultHttpClient(ScalarTarget.CSharp, ScalarClient.HttpClient);
    });
}

app.UseCors("AllowSpecificOrigins");

app.UseHttpsRedirection();

app.UseRateLimiter();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.MapGet("/health", async (ApplyFlowDBContext context, CancellationToken cancellationToken) =>
    await context.Database.CanConnectAsync(cancellationToken)
        ? Results.Ok(new { status = "Healthy" })
        : Results.Json(new { status = "Database unavailable" }, statusCode: StatusCodes.Status503ServiceUnavailable));

app.Run();
