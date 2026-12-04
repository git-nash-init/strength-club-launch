// The real photographs of the gym, optimised by scripts/optimise_images.py.
import weights1080 from "@/assets/gym/weights-floor-1080.webp";
import weights640 from "@/assets/gym/weights-floor-640.webp";
import studio1080 from "@/assets/gym/studio-1080.webp";
import studio640 from "@/assets/gym/studio-640.webp";
import strength1080 from "@/assets/gym/strength-floor-1080.webp";
import strength640 from "@/assets/gym/strength-floor-640.webp";
import recovery1080 from "@/assets/gym/recovery-room-1080.webp";
import recovery640 from "@/assets/gym/recovery-room-640.webp";
import logo96 from "@/assets/gym/logo-96.webp";
import logo192 from "@/assets/gym/logo-192.webp";
import logo384 from "@/assets/gym/logo-384.webp";
import logo512 from "@/assets/gym/logo-512.webp";

export interface Photo {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
}

const photo = (large: string, small: string, width: number, height: number, alt: string): Photo => ({
  src: large,
  srcSet: `${small} 640w, ${large} 1080w`,
  width,
  height,
  alt,
});

export const photos = {
  weightsFloor: photo(
    weights1080,
    weights640,
    1080,
    1053,
    "Free-weight floor at The Strength Club: adjustable benches in front of a long dumbbell rack"
  ),
  studio: photo(
    studio1080,
    studio640,
    1080,
    779,
    "Functional studio with exercise mats, a turf strip, wall bars and a heavy bag"
  ),
  strengthFloor: photo(
    strength1080,
    strength640,
    1080,
    1075,
    "Strength floor with power racks, cable machines and plate-loaded stations"
  ),
  recoveryRoom: photo(recovery1080, recovery640, 1080, 1054, "Private recovery room with a treatment table"),
} as const;

export const logo = { small: logo96, medium: logo192, large: logo384, xlarge: logo512 };
