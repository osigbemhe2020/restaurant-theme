import Image from 'next/image';
import type { GalleryImage } from '@/data/gallery';
import { HOVER } from '@/components/animate/motion';
import { Reveal } from '@/components/animate/reveal';

interface GalleryImageCardProps {
  image: GalleryImage;
}

export default function GalleryImageCard({ image }: GalleryImageCardProps) {
  return (
    <Reveal className={`gallery-image gallery-image-${image.layout} group`} distance={16}>
      <div className="gallery-photograph">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 640px"
          className={`object-cover ${HOVER.imageZoom}`}
        />
      </div>
      <div className="gallery-caption">
        <h3 className="caption-title">{image.caption}</h3>
        <span className="caption-detail">{image.detail}</span>
      </div>
    </Reveal>
  );
}
