import TextField from "@/components/TextField";
import type { ShippingAddress } from "./types";

interface AddressFieldsProps {
    value: ShippingAddress;
    onChange: (value: ShippingAddress) => void;
    errors: Record<string, string>;
}

export default function AddressFields({ value, onChange, errors }: AddressFieldsProps) {
    const field = (name: keyof ShippingAddress) => ({
        name,
        value: value[name],
        error: errors[`shippingAddress.${name}`],
        onChange: (e: { target: { value: string } }) => onChange({ ...value, [name]: e.target.value }),
    });

    return (
        <fieldset className="grid gap-5 sm:grid-cols-2">
            <legend className="mb-4 text-xs uppercase tracking-widest text-muted">Shipping address</legend>
            <TextField label="Full name" autoComplete="name" required maxLength={100} className="sm:col-span-2" {...field("fullName")} />
            <TextField label="Street and number" autoComplete="street-address" required maxLength={200} className="sm:col-span-2" {...field("street")} />
            <TextField label="Postal code (00-000)" autoComplete="postal-code" required pattern="\d{2}-\d{3}" {...field("postalCode")} />
            <TextField label="City" autoComplete="address-level2" required maxLength={100} {...field("city")} />
            <TextField label="Phone" type="tel" autoComplete="tel" required {...field("phone")} />
        </fieldset>
    );
}
