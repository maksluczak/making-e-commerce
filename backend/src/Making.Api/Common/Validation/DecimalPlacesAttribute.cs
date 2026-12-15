using System.ComponentModel.DataAnnotations;

namespace Making.Api.Common.Validation;

public sealed class DecimalPlacesAttribute(int maxPlaces) : ValidationAttribute
{
    public override bool IsValid(object? value)
    {
        return value is not decimal number || decimal.Round(number, maxPlaces) == number;
    }
}
