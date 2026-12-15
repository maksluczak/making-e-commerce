namespace Making.Api.Modules.Admin.Dtos;

public sealed record AdminColorResponse(Guid Id, string Name, IReadOnlyList<string> ImageUrls, IReadOnlyList<AdminVariantResponse> Variants);
