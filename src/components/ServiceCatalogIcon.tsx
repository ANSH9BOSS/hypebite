import { memo } from 'react';
import type { CatalogIconType } from '../config/services';

export interface ServiceCatalogIconProps {
  icon: CatalogIconType;
}

export const ServiceCatalogIcon = memo(function ServiceCatalogIcon({
  icon,
}: ServiceCatalogIconProps) {
  switch (icon) {
    case 'minecraft':
      return (
        <svg
          width="54"
          height="54"
          viewBox="0 0 54 54"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="icon-mc-bg" x1="0" y1="0" x2="54" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34e868" />
              <stop offset="55%" stopColor="#1cc74d" />
              <stop offset="100%" stopColor="#129437" />
            </linearGradient>
          </defs>
          <rect width="54" height="54" rx="11" fill="url(#icon-mc-bg)" />
          <rect
            x="1"
            y="1"
            width="52"
            height="52"
            rx="10"
            stroke="#a7f3d0"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <rect x="10.5" y="12.5" width="11" height="11" rx="1.4" fill="#07130a" />
          <rect x="32.5" y="12.5" width="11" height="11" rx="1.4" fill="#07130a" />
          <rect x="21.5" y="23.5" width="11" height="8" rx="1" fill="#07130a" />
          <rect x="16" y="29" width="22" height="8.5" rx="1" fill="#07130a" />
          <rect x="16" y="34.5" width="6.5" height="8" rx="1" fill="#07130a" />
          <rect x="31.5" y="34.5" width="6.5" height="8" rx="1" fill="#07130a" />
        </svg>
      );

    case 'discord-bot':
      return (
        <svg
          width="58"
          height="54"
          viewBox="0 0 58 54"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="icon-bot-bg" x1="4" y1="4" x2="54" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="50%" stopColor="#5865f2" />
              <stop offset="100%" stopColor="#4338ca" />
            </linearGradient>
            <linearGradient id="icon-bot-back" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
          <g transform="rotate(11 36 28)">
            <rect x="18" y="7" width="34" height="38" rx="9" fill="url(#icon-bot-back)" opacity="0.88" />
          </g>
          <g transform="rotate(-6 26 28)">
            <rect x="4" y="6" width="44" height="44" rx="11" fill="url(#icon-bot-bg)" />
            <rect
              x="5"
              y="7"
              width="42"
              height="42"
              rx="10"
              stroke="#e0e7ff"
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />
            <rect x="24.5" y="10" width="3" height="5.5" rx="1.5" fill="#e0e7ff" />
            <circle cx="26" cy="9.5" r="2.5" fill="#ffffff" />
            <rect x="12" y="16" width="28" height="22" rx="8.5" fill="#ffffff" />
            <rect x="16" y="20" width="20" height="14" rx="5.5" fill="#171936" />
            <rect x="19.5" y="23.5" width="4" height="6.8" rx="2" fill="#a5b4fc" />
            <rect x="28.5" y="23.5" width="4" height="6.8" rx="2" fill="#a5b4fc" />
          </g>
        </svg>
      );

    case 'vps':
      return (
        <svg
          width="60"
          height="54"
          viewBox="0 0 60 54"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="icon-vps-cloud" x1="8" y1="8" x2="52" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="52%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
            <linearGradient id="icon-vps-highlight" x1="16" y1="8" x2="36" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M17.5 45H44.5C50.8513 45 56 39.8513 56 33.5C56 27.6789 51.6746 22.8669 46.0642 22.1068C44.5602 14.0764 37.5159 8 29.05 8C19.5067 8 11.77 15.7367 11.77 25.28C11.77 25.6275 11.7802 25.9726 11.8004 26.3149C7.35022 27.7176 4 31.8744 4 36.8C4 41.3287 7.67126 45 12.2 45H17.5Z"
            fill="url(#icon-vps-cloud)"
          />
          <ellipse cx="26" cy="18" rx="11" ry="7" fill="url(#icon-vps-highlight)" />
          <rect x="18" y="27" width="24" height="5" rx="2.5" fill="#0b132b" fillOpacity="0.52" />
          <circle cx="21.5" cy="29.5" r="1.4" fill="#7dd3fc" />
          <rect x="26" y="28.7" width="12" height="1.6" rx="0.8" fill="#bae6fd" fillOpacity="0.8" />

          <rect x="18" y="34.5" width="24" height="5" rx="2.5" fill="#0b132b" fillOpacity="0.52" />
          <circle cx="21.5" cy="37" r="1.4" fill="#38bdf8" />
          <rect x="26" y="36.2" width="10" height="1.6" rx="0.8" fill="#93c5fd" fillOpacity="0.8" />
        </svg>
      );
  }
});
