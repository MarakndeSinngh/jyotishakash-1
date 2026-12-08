import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  showSubtitle = true
}) => {
  const titleSize = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img src="/gemstone-assets/leo-family-logo.webp" alt="LEO Family Occult Gyan" className="w-9 h-9 rounded-xl object-contain shadow-sm" />
      <div>
        <div className={`font-playfair font-bold text-slate-800 ${titleSize} tracking-wide`}>
          LEO FAMILY
        </div>
        {showSubtitle && (
          <div className="text-[9px] font-mono tracking-[0.2em] text-[#C6A15B] uppercase font-bold">
            Cosmic Numerology
          </div>
        )}
      </div>
    </div>
  );
};

export default BrandLogo;
