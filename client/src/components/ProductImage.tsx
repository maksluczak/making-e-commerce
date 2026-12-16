interface ProductImageProps {
    src: string | null;
    alt: string;
    className?: string;
}

export default function ProductImage({ src, alt, className = "" }: ProductImageProps) {
    if (!src) {
        return <div className={`flex items-center justify-center bg-soft text-xs uppercase tracking-widest text-muted ${className}`}>No photo</div>;
    }

    return <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />;
}
