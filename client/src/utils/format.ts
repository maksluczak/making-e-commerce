const priceFormat = new Intl.NumberFormat("en-GB", { style: "currency", currency: "PLN" });
const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" });

export const formatPrice = (value: number) => priceFormat.format(value);

export const formatDate = (isoDate: string) => dateFormat.format(new Date(isoDate));
