import {useState} from 'react';
import {Camera} from 'lucide-react';
import {portfolioConfig} from '../config/portfolio';
import {useLanguage} from '../context/LanguageContext';

interface ProfilePhotoProps {
  variant: 'hero' | 'about';
  className?: string;
}

/**
 * Dedicated personal photo component.
 * Reads its image source from `portfolioConfig.owner.profileImage`.
 * If the configured image is blank or fails to load, displays a clean
 * dark-themed placeholder asking the owner to add their personal photo.
 */
export function ProfilePhoto({variant, className = ''}: ProfilePhotoProps) {
  const {language} = useLanguage();
  const [failed, setFailed] = useState(false);

  const src = portfolioConfig.owner.profileImage.trim();
  const copy = portfolioConfig.locales[language];
  const showPlaceholder = !src || failed;

  if (showPlaceholder) {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#161616] via-[#0c0c0c] to-[#080808] p-8 text-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="bg-circuit-grid pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-40 w-40 rounded-full bg-[#E50914]/12 blur-3xl"
        />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#E50914]/45 bg-[#E50914]/10 text-[#FF2A2A]">
            <Camera className="h-7 w-7" />
          </div>
          <p className="rtl-reset-tracking font-mono text-xs font-semibold tracking-[0.2em] text-white uppercase">
            {copy.profilePhoto.placeholderTitle}
          </p>
          <p className="max-w-[240px] text-xs leading-relaxed text-[#A1A1AA]">
            {copy.profilePhoto.placeholderHint}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={copy.profilePhoto.alt}
      loading={variant === 'hero' ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out ${
        variant === 'about'
          ? 'group-hover:scale-[1.03]'
          : 'group-hover:scale-[1.025]'
      } ${className}`}
    />
  );
}
