import Image from "next/image";
import type { GalleryImage } from "../content";

interface ProductGalleryProps {
  images: readonly GalleryImage[];
}

const LABEL_CLASS = "text-label-sm font-semibold tracking-[0.08em] uppercase";

/** Lookbook photo on top, detail shots in a row below. */
export function ProductGallery({ images }: ProductGalleryProps) {
  const [main, ...details] = images;

  if (!main) {
    return null;
  }

  return (
    <div className="flex flex-col gap-6">
      <figure className="relative aspect-[4/5] w-full overflow-hidden bg-surface-container">
        <Image
          src={main.src}
          alt={main.alt}
          fill
          priority
          sizes="(min-width: 1280px) 44rem, (min-width: 1024px) 58vw, 100vw"
          className="object-cover"
        />
        <figcaption
          className={`absolute bottom-4 left-4 border border-outline-variant bg-surface/90 px-2 py-1 text-on-surface backdrop-blur-sm ${LABEL_CLASS}`}
        >
          {main.caption}
        </figcaption>
      </figure>

      {details.length > 0 && (
        <div className="grid grid-cols-3 gap-6">
          {details.map((image) => (
            <figure key={image.src} className="flex flex-col gap-1">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-container">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1280px) 14rem, (min-width: 1024px) 19vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className={`text-on-surface-variant ${LABEL_CLASS}`}>
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
