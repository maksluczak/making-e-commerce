using System.Text.Json.Serialization;
using Making.Api.Common.Extensions;
using Making.Api.Common.Security;
using Making.Api.Common.Validation;
using Making.Api.Modules.Admin;
using Making.Api.Modules.Auth;
using Making.Api.Modules.Cart;
using Making.Api.Modules.Catalog;
using Making.Api.Modules.Orders;
using Scalar.AspNetCore;
using Serilog;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSerilog((services, logger) => logger
    .ReadFrom.Configuration(builder.Configuration)
    .ReadFrom.Services(services)
    .Enrich.FromLogContext()
    .WriteTo.Console());

builder.Services.AddAppOptions();
builder.Services.AddAppErrorHandling();
builder.Services.AddDatabase();
builder.Services.AddAppSecurity();

builder.Services.AddCatalogModule();
builder.Services.AddAuthModule();
builder.Services.AddCartModule();
builder.Services.AddOrdersModule();
builder.Services.AddAdminModule();

builder.Services
    .AddControllers(options => options.ModelMetadataDetailsProviders.Add(new ValidationCodeMetadataProvider()))
    .AddJsonOptions(options => options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));
builder.Services.AddOpenApi();
builder.Services.AddHealthChecks();

var app = builder.Build();

app.UseSerilogRequestLogging();
app.UseExceptionHandler();
app.UseStatusCodePages();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

app.UseCors(SecurityExtensions.FrontendCorsPolicy);
app.UseMiddleware<OriginCheckMiddleware>();
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

app.MapHealthChecks("/health");
app.MapControllers();

app.Run();
