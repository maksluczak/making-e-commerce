namespace Making.Api.Infrastructure.Storage;

public interface IFileStorage
{
    Task<string> UploadAsync(Stream content, string contentType, string extension, CancellationToken token);

    Task DeleteAsync(string key, CancellationToken token);
}
