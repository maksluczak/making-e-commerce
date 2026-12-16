import ProductImage from "@/components/ProductImage";

export default function ProductGallery({ imageUrls, alt }: { imageUrls: string[]; alt: string }) {
    if (imageUrls.length === 0) {
        return <ProductImage src={null} alt={alt} className="aspect-[3/4] w-full" />;
    }

    return (
        <div className="flex flex-col gap-px bg-line">
            {imageUrls.map((url) => (
                <ProductImage key={url} src={url} alt={alt} className="aspect-[3/4] w-full bg-white" />
            ))}
        </div>
    );
}
