using System.ComponentModel.DataAnnotations;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc.ModelBinding.Metadata;

namespace Making.Api.Common.Validation;

public sealed class ValidationCodeMetadataProvider : IValidationMetadataProvider
{
    public void CreateValidationMetadata(ValidationMetadataProviderContext context)
    {
        foreach (var attribute in context.ValidationMetadata.ValidatorMetadata.OfType<ValidationAttribute>())
        {
            if (attribute.ErrorMessage?.StartsWith("validation.") != true)
            {
                var name = attribute.GetType().Name.Replace("Attribute", "");
                attribute.ErrorMessage = "validation." + JsonNamingPolicy.SnakeCaseLower.ConvertName(name);
            }
        }
    }
}
