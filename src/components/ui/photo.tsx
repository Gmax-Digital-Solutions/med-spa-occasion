import Image from "next/image";
import { images, type ImageKey, type SitePhoto } from "@/config/images";

type Props = {
  image: ImageKey;
  /** Size and place of the frame. */
  className?: string;
  /** For the photo at the top of a page: loads straight away. */
  first?: boolean;
  sizes?: string;
  focus?: string;
};

/** A photo that settles into its frame as it comes into view. */
export function Photo({ image, className = "", first, sizes = "100vw", focus }: Props) {
  const photo: SitePhoto = images[image];
  return (
    <div className={`relative overflow-hidden bg-night ${className}`}>
      <Image
        data-m="settle"
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={first}
        className="object-cover"
        style={{ objectPosition: focus ?? photo.focus }}
      />
    </div>
  );
}
