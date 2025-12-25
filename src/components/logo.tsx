import Image from 'next/image';
import { cn } from '@/lib/utils';
import { getImageUrl } from '@/lib/placeholder-images';

interface LogoProps {
  light?: boolean;
  className?: string;
}

const Logo = ({ light = false, className = "h-20" }: LogoProps) => (
  <div className="flex items-center justify-center select-none py-2">
    <Image 
      src={getImageUrl("logo")}
      alt="Pepe Pérez Logo" 
      width={300}
      height={78}
      className={cn(
        `w-auto object-contain transition-all duration-500 ease-in-out`,
        'dark:brightness-0 dark:invert',
        className
      )}
      priority
      data-ai-hint="logo text"
    />
  </div>
);

export default Logo;
