import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { generatedImage, getSlot, showSlotGuides } from "@/content/imageSlots";

interface ImageSlotProps {
  slot: string;
  className?: string;
  sizes?: string;
  /** Override the alt text from the manifest */
  alt?: string;
}

/**
 * Shows the image for a slot from src/assets/generated if it has been added,
 * otherwise the slot's fallback photo, otherwise a neutral placeholder.
 * The wrapper sets the shape; the image always covers it.
 */
export function ImageSlot({ slot, className, sizes = "(min-width: 1024px) 40vw, 100vw", alt }: ImageSlotProps) {
  const spec = getSlot(slot);
  if (!spec) return null;

  const generated = generatedImage(slot);
  const altText = alt ?? spec.alt;

  let content: React.ReactNode;
  if (generated) {
    content = (
      <img
        src={generated}
        alt={altText}
        width={spec.width}
        height={spec.height}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    );
  } else if (spec.fallback) {
    content = (
      <img
        src={spec.fallback.src}
        srcSet={spec.fallback.srcSet}
        sizes={sizes}
        alt={altText === "" ? "" : spec.fallback.alt}
        width={spec.fallback.width}
        height={spec.fallback.height}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
        style={{ objectPosition: spec.fallbackPosition }}
      />
    );
  } else {
    content = (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-secondary text-muted-foreground">
        <ImageOff className="h-6 w-6" aria-hidden="true" />
        <span className="text-xs uppercase tracking-[0.2em]">Photo to be added</span>
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-secondary", className)} data-image-slot={spec.file}>
      {content}
      {showSlotGuides && !generated && (
        <span className="pointer-events-none absolute left-2 top-2 bg-background/80 px-2 py-1 font-mono text-[10px] text-foreground">
          slot: {spec.file} · {spec.width}×{spec.height}
        </span>
      )}
    </div>
  );
}
