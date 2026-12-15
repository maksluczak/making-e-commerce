using System.Net;
using System.Text.Json;
using AwesomeAssertions;
using Making.Api.IntegrationTests.Infrastructure;

namespace Making.Api.IntegrationTests.Auth;

public sealed class AuthorizationTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    [Fact]
    public async Task Me_WithoutCookie_ReturnsUnauthorizedCode()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        var client = factory.CreateClient();

        var response = await client.GetAsync("/api/v1/auth/me", cancellationToken);
        using var json = JsonDocument.Parse(await response.Content.ReadAsStringAsync(cancellationToken));

        response.StatusCode.Should().Be(HttpStatusCode.Unauthorized);
        json.RootElement.GetProperty("code").GetString().Should().Be("auth.unauthorized");
    }

    [Fact]
    public async Task Post_FromForeignOrigin_IsRejected()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        var client = factory.CreateClient();
        using var request = new HttpRequestMessage(HttpMethod.Post, "/api/v1/auth/logout");
        request.Headers.Add("Origin", "https://evil.example");

        var response = await client.SendAsync(request, cancellationToken);
        using var json = JsonDocument.Parse(await response.Content.ReadAsStringAsync(cancellationToken));

        response.StatusCode.Should().Be(HttpStatusCode.Forbidden);
        json.RootElement.GetProperty("code").GetString().Should().Be("auth.invalid_origin");
    }
}
