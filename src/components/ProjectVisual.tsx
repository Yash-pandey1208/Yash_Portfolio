import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface ProjectVisualProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({
  src,
  alt,
  title,
  className = '',
  aspectClassName = 'aspect-[16/10]',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#EFEAE0] ${aspectClassName} ${className}`}
    >
      {hasError ? (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#EFEAE0]"
          role="img"
          aria-label={alt}
        >
          <Layers className="w-8 h-8 text-[#B85A3A]/70 mb-3" />
          <span className="font-display text-base font-medium text-[#1C1B19] tracking-tight">
            {title}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
        />
      )}
    </div>
  );
};
