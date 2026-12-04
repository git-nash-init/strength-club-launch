// Image slots: places on the page that are waiting for a new image.
//
// To fill a slot, save a file with the slot's exact `file` name (any of
// .jpg .jpeg .png .webp) into  src/assets/generated/  and rebuild. Nothing else
// needs editing. Until then the slot shows its fallback (a real gym photo) or,
// if it has none, a neutral placeholder.
//
// The prompts for generating these images are in IMAGE_PROMPTS.md.
import { photos, type Photo } from "./images";

export interface ImageSlotSpec {
  id: string;
  /** File name without extension, e.g. "training-general" */
  file: string;
  /** Size to generate at, in pixels */
  width: number;
  height: number;
  alt: string;
  /** Real photo used until the slot is filled */
  fallback?: Photo;
  /** CSS object-position for the fallback crop */
  fallbackPosition?: string;
  /** CSS object-position for the added image, where a screen size crops it */
  position?: string;
}

export const imageSlots: ImageSlotSpec[] = [
  {
    id: "training-general",
    file: "training-general",
    width: 1200,
    height: 1500,
    alt: "A member training on the gym floor",
    // Tablets show this slot as a wide strip: keep the feet in the frame
    position: "50% 64%",
    fallback: photos.strengthFloor,
    fallbackPosition: "70% 60%",
  },
  {
    id: "training-personal",
    file: "training-personal",
    width: 1200,
    height: 1500,
    alt: "A trainer coaching a member one-to-one",
    position: "50% 58%",
    fallback: photos.studio,
    fallbackPosition: "55% 50%",
  },
  {
    id: "detail-weights",
    file: "detail-weights",
    width: 1200,
    height: 1500,
    alt: "Close-up of weights on the rack",
    fallback: photos.weightsFloor,
    fallbackPosition: "0% 50%",
  },
  {
    id: "join-banner",
    file: "join-banner",
    width: 2400,
    height: 1200,
    alt: "",
    fallback: photos.weightsFloor,
    fallbackPosition: "50% 80%",
  },
  { id: "trainer-1", file: "trainer-1", width: 900, height: 1200, alt: "Coach portrait" },
  { id: "trainer-2", file: "trainer-2", width: 900, height: 1200, alt: "Coach portrait" },
  { id: "trainer-3", file: "trainer-3", width: 900, height: 1200, alt: "Coach portrait" },
];

// Every image dropped into src/assets/generated, keyed by file name without extension
const generatedFiles = import.meta.glob("../assets/generated/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const generated: Record<string, string> = {};
for (const [path, url] of Object.entries(generatedFiles)) {
  const name = path.split("/").pop()!.replace(/\.[^.]+$/, "");
  generated[name] = url;
}

export const getSlot = (id: string) => imageSlots.find((slot) => slot.id === id);
export const generatedImage = (id: string): string | undefined => {
  const slot = getSlot(id);
  return slot ? generated[slot.file] : undefined;
};

// The coach placeholders are shown while developing, and on any page opened
// with ?slots added to the address, for example https://thestrengthclub.in/?slots
export const showSlotGuides =
  import.meta.env.DEV ||
  (typeof window !== "undefined" && new URLSearchParams(window.location.search).has("slots"));
