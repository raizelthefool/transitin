import Image from "next/image";
import type { Place } from "@/lib/places";

export default function PlacePhoto({
  place,
  className,
  priority = false,
  sizes = "(max-width: 700px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: {
  place: Place;
  className: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      alt={place.photo.alt}
      className={className}
      height={place.photo.height}
      priority={priority}
      sizes={sizes}
      src={place.photo.src}
      width={place.photo.width}
    />
  );
}
