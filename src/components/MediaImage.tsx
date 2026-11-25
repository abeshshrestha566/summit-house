import { useState } from 'react';
import { Mountain } from 'lucide-react';
import { IMAGES, type ImageKey } from '../data/images';

interface MediaImageProps {
  imageKey: ImageKey;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
  altOverride?: string;
}

export function MediaImage({
  imageKey,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  priority = false,
  altOverride,
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);
  const asset = IMAGES[imageKey];
  const isFramed = 'cropFramed' in asset && Boolean(asset.cropFramed);

  return (
    <div className={`relative overflow-hidden bg-[#F7F8F6] ${aspectClassName} ${className}`}>
      {!failed ? (
        <img
          src={asset.src}
          alt={altOverride ?? asset.alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
            isFramed ? 'scale-[1.16]' : ''
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F7F8F6] p-6 text-center text-[#747A75]">
          <Mountain className="h-7 w-7 stroke-[1.25] text-[#536B5B]" aria-hidden="true" />
          <span className="font-serif text-sm text-[#171A18]">{asset.caption}</span>
        </div>
      )}
    </div>
  );
}
