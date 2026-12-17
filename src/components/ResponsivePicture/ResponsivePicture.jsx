import "./ResponsivePicture.css";

export function ResponsivePicture({
  asset,
  alt,
  sizes,
  className = "",
  pictureClassName = "responsive-picture__frame",
  priority = false
}) {
  return <picture className={pictureClassName}>
      <source type="image/avif" srcSet={asset.avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={asset.webpSrcSet} sizes={sizes} />
      <img
    src={asset.src}
    srcSet={asset.fallbackSrcSet}
    sizes={sizes}
    width={asset.width}
    height={asset.height}
    alt={alt}
    loading={priority ? "eager" : "lazy"}
    decoding={priority ? "sync" : "async"}
    fetchPriority={priority ? "high" : "auto"}
    referrerPolicy="no-referrer"
    className={className}
  />
    </picture>;
}
