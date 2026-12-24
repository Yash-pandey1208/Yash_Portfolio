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
  aspectClassName = 'aspect-[4/3]',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#141821] ${aspectClassName} ${className}`}
    >
      {hasError ? (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#141821] via-[#0F1218] to-[#0B0D11]"
          role="img"
          aria-label={alt}
        >
          <Layers className="w-8 h-8 text-[#E5A93B]/70 mb-3" />
          <span className="font-display text-sm font-semibold text-[#F3F5F8] tracking-tight">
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
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D11]/65 via-transparent to-transparent"
      />
    </div>
  );
};
