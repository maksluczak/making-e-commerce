using System.Net;
using System.Text.Json;
using AwesomeAssertions;
using Making.Api.IntegrationTests.Infrastructure;

namespace Making.Api.IntegrationTests.Catalog;

public sealed class ProductsEndpointsTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    [Fact]
    public async Task GetProducts_ReturnPagedResponse()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        var client = factory.CreateClient();

        var response = await client.GetAsync("/api/v1/products", cancellationToken);
        using var json = JsonDocument.Parse(await response.Content.ReadAsStreamAsync(cancellationToken));

        response.StatusCode.Should().Be(HttpStatusCode.OK);
        json.RootElement.GetProperty("page").GetInt32().Should().Be(1);
        json.RootElement.GetProperty("items").GetArrayLength().Should().Be(0);
    }

    [Fact]
    public async Task GetProducts_WithToLargePageSize_ReturnsValidationError()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        var client = factory.CreateClient();

        var response = await client.GetAsync("/api/v1/products?pageSize=100", cancellationToken);
        using var json = JsonDocument.Parse(await response.Content.ReadAsStreamAsync(cancellationToken));

        response.StatusCode.Should().Be(HttpStatusCode.BadRequest);
        json.RootElement.GetProperty("code").GetString().Should().Be("common.validation_failed");
        json.RootElement.GetProperty("errors").GetProperty("pageSize")[0].GetString().Should().Be("validation.range");
    }

    [Fact]
    public async Task GetProduct_WithUnknownSlug_ReturnsNotFoundCode()
    {
        var cancellationToken = TestContext.Current.CancellationToken;
        var client = factory.CreateClient();

        var response = await client.GetAsync("/api/v1/products/does-not-exist", cancellationToken);
        using var json = JsonDocument.Parse(await response.Content.ReadAsStreamAsync(cancellationToken));

        response.StatusCode.Should().Be(HttpStatusCode.NotFound);
        json.RootElement.GetProperty("code").GetString().Should().Be("catalog.product_not_found");
    }
}
