import Image from "next/image";
import Link from "next/link";
import { Photo, dims, src } from "@/lib/photos";

export default function PhotoCard({ photo }: { photo: Photo }) {
  const { width, height } = dims(photo, 0.5);
  return (
    <Link href={`/photos/${photo.id}`} className="photo-card">
      <Image
        src={src(photo, 0.5)}
        alt={`${photo.title} by ${photo.author}`}
        width={width}
        height={height}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />
      <span className="photo-card__overlay">
        <span className="photo-card__top">
          <span className="photo-card__badge">{photo.category}</span>
        </span>
        <span className="photo-card__meta">
          <span className="photo-card__title">{photo.title}</span>
          <span className="photo-card__author">by {photo.author}</span>
        </span>
      </span>
    </Link>
  );
}

export function PhotoGrid({ photos }: { photos: Photo[] }) {
  return (
    <div className="masonry">
      {photos.map((p) => (
        <PhotoCard key={p.id} photo={p} />
      ))}
    </div>
  );
}
