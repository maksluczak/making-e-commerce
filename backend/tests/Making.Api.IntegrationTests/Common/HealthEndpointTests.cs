using System.Net;
using AwesomeAssertions;
using Making.Api.IntegrationTests.Infrastructure;

namespace Making.Api.IntegrationTests.Common;

public sealed class HealthEndpointTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    [Fact]
    public async Task Health_ReturnsHealthy_WhenDatabaseIsAvailable()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        var client = factory.CreateClient();

        var response = await client.GetAsync("/health", cancellationToken);
        var body = await response.Content.ReadAsStringAsync(cancellationToken);

        response.StatusCode.Should().Be(HttpStatusCode.OK);
        body.Should().Be("Healthy");
    }
}
