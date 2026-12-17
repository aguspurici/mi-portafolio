import Image from 'next/image';
import { Network } from 'lucide-react';

interface TechIconProps {
  icon?: string;
  className?: string;
}

export function TechIcon({ icon, className = 'w-8 h-8' }: TechIconProps) {
  if (!icon) {
    return null;
  }

  if (icon === 'rest-apis') {
    return <Network aria-hidden="true" focusable="false" className={className} />;
  }

  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      <Image
        src={`/icons/skills/${icon}.svg`}
        alt=""
        fill
        className="object-contain"
        sizes="32px"
      />
    </div>
  );
}
