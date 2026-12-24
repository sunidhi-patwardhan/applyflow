# applyflow

ApplyFlow is a job application tracking tool designed to help you manage your job search process efficiently. With ApplyFlow, you can easily keep track of your applications, and organize your job search in one place.

Key Features

- Track your job applications in one place.
- Organize your job search with customizable categories.
- Visualize your job search progress with charts and graphs.


## Run it on your computer

You need [.NET 11 SDK](https://dotnet.microsoft.com/download), [Node.js](https://nodejs.org) and SQL Server LocalDB, which comes with Visual Studio's "ASP.NET and web development" workload.

1. Start the API. In Visual Studio, open `BackEnd/ApplyFlow-API/ApplyFlow-API.slnx` and press Run. Or use a terminal:

   ```
   dotnet dev-certs https --trust
   dotnet run --project BackEnd/ApplyFlow-API
   ```

   The first start creates the database, with its roles and application sources.

2. Start the website, then open http://localhost:5173:

   ```
   cd FrontEnd
   npm install
   npm run dev
   ```

### Optional settings

Set these from `BackEnd/ApplyFlow-API` with `dotnet user-secrets set "<name>" "<value>"`. On a server, use environment variables instead, with `__` in place of `:`.

| Name | What it does |
| --- | --- |
| `Jwt:Key` | Signs logins, at least 32 characters. Without it, you have to log in again each time the API restarts. Required outside development. |
| `ConnectionStrings:DefaultConnection` | Uses another SQL Server, for example on Mac or Linux. Required outside development. |
| `Smtp:Host`, `Smtp:Port`, `Smtp:From`, `Smtp:UserName`, `Smtp:Password` | Sends password reset emails. Without a host, development writes the reset link to the API's log. |

Outside development the API does not change the database by itself. Run `dotnet ef database update` when you deploy. `/health` reports whether the API can reach the database.

## Run the tests

```
dotnet test BackEnd/ApplyFlow-API.Tests
npm test --prefix FrontEnd
```
