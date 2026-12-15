using System.Net;
using System.Text.Json;
using AwesomeAssertions;
using Making.Api.IntegrationTests.Infrastructure;

namespace Making.Api.IntegrationTests.Common;

public sealed class ErrorResponseTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    [Fact]
    public async Task UnknownEndpoint_ReturnsProblemDetailsWithCode()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        var client = factory.CreateClient();

        var response = await client.GetAsync("/api/v1/does-not-exist", cancellationToken);
        using var json = JsonDocument.Parse(await response.Content.ReadAsStringAsync(cancellationToken));

        response.StatusCode.Should().Be(HttpStatusCode.NotFound);
        response.Content.Headers.ContentType?.MediaType.Should().Be("application/problem+json");
        json.RootElement.GetProperty("code").GetString().Should().Be("common.not_found");
        json.RootElement.TryGetProperty("traceId", out _).Should().BeTrue();
    }
}
