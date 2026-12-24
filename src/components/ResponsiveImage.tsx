import { assetUrl } from '../utils/assetUrl';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

export function ResponsiveImage({
  src,
  alt,
  className = '',
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  width = 1200,
  height = 800,
  priority = false,
}: ResponsiveImageProps) {
  const isJpg = /\.jpg$/i.test(src);
  const basePath = isJpg ? src.replace(/\.jpg$/i, '') : null;

  return (
    <picture>
      {basePath && (
        <source
          type="image/webp"
          srcSet={`${assetUrl(`${basePath}-640.webp`)} 640w, ${assetUrl(`${basePath}-1280.webp`)} 1280w`}
          sizes={sizes}
        />
      )}
      <img
        src={assetUrl(src)}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
        className={className}
      />
    </picture>
  );
}
