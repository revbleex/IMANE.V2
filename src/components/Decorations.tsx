export function FloatingClouds() {
  return (
    <>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes drift-left {
          0% { transform: translateX(0px); }
          100% { transform: translateX(-100px); }
        }
        .cloud-float {
          animation: float 3s ease-in-out infinite;
        }
        .cloud-drift {
          animation: drift-left 20s linear infinite;
        }
      `}</style>

      <svg className="absolute top-10 left-5 w-20 h-12 text-white drop-shadow-lg cloud-float" viewBox="0 0 100 60" fill="currentColor">
        <ellipse cx="20" cy="40" rx="18" ry="14" />
        <ellipse cx="40" cy="35" rx="22" ry="16" />
        <ellipse cx="60" cy="40" rx="20" ry="14" />
        <ellipse cx="80" cy="38" rx="16" ry="12" />
      </svg>

      <svg className="absolute bottom-20 right-10 w-24 h-14 text-white drop-shadow-lg cloud-float" style={{ animationDelay: '1s' }} viewBox="0 0 100 60" fill="currentColor">
        <ellipse cx="20" cy="40" rx="18" ry="14" />
        <ellipse cx="40" cy="35" rx="22" ry="16" />
        <ellipse cx="60" cy="40" rx="20" ry="14" />
        <ellipse cx="80" cy="38" rx="16" ry="12" />
      </svg>

      <svg className="absolute top-1/3 right-5 w-16 h-10 text-white drop-shadow-lg cloud-float" style={{ animationDelay: '2s' }} viewBox="0 0 100 60" fill="currentColor">
        <ellipse cx="20" cy="40" rx="18" ry="14" />
        <ellipse cx="40" cy="35" rx="22" ry="16" />
        <ellipse cx="60" cy="40" rx="20" ry="14" />
        <ellipse cx="80" cy="38" rx="16" ry="12" />
      </svg>
    </>
  );
}

export function FloatingStars() {
  return (
    <>
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        .star-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }
      `}</style>

      <svg className="absolute top-5 right-1/4 w-4 h-4 text-pink-300 star-twinkle" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="12,2 15.09,10.26 24,12.55 17.77,18.91 19.16,28 12,23.77 4.84,28 6.23,18.91 0,12.55 8.91,10.26" />
      </svg>

      <svg className="absolute bottom-1/3 left-10 w-3 h-3 text-pink-300 star-twinkle" style={{ animationDelay: '1s' }} viewBox="0 0 24 24" fill="currentColor">
        <polygon points="12,2 15.09,10.26 24,12.55 17.77,18.91 19.16,28 12,23.77 4.84,28 6.23,18.91 0,12.55 8.91,10.26" />
      </svg>

      <svg className="absolute top-1/2 right-5 w-3 h-3 text-pink-200 star-twinkle" style={{ animationDelay: '2s' }} viewBox="0 0 24 24" fill="currentColor">
        <polygon points="12,2 15.09,10.26 24,12.55 17.77,18.91 19.16,28 12,23.77 4.84,28 6.23,18.91 0,12.55 8.91,10.26" />
      </svg>

      <svg className="absolute top-20 right-20 w-4 h-4 text-pink-300 star-twinkle" style={{ animationDelay: '1.5s' }} viewBox="0 0 24 24" fill="currentColor">
        <polygon points="12,2 15.09,10.26 24,12.55 17.77,18.91 19.16,28 12,23.77 4.84,28 6.23,18.91 0,12.55 8.91,10.26" />
      </svg>
    </>
  );
}

export function FloatingFlowers() {
  return (
    <>
      <style>{`
        @keyframes rotate-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .flower-rotate {
          animation: rotate-slow 20s linear infinite;
        }
      `}</style>

      <svg className="absolute top-20 left-1/4 w-8 h-8 text-pink-300 flower-rotate" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="2" className="text-yellow-300" fill="currentColor" />
        <circle cx="12" cy="4" r="2.5" fill="currentColor" />
        <circle cx="20" cy="12" r="2.5" fill="currentColor" />
        <circle cx="12" cy="20" r="2.5" fill="currentColor" />
        <circle cx="4" cy="12" r="2.5" fill="currentColor" />
        <circle cx="17.7" cy="6.3" r="2.5" fill="currentColor" />
        <circle cx="17.7" cy="17.7" r="2.5" fill="currentColor" />
        <circle cx="6.3" cy="17.7" r="2.5" fill="currentColor" />
        <circle cx="6.3" cy="6.3" r="2.5" fill="currentColor" />
      </svg>

      <svg className="absolute bottom-32 right-1/4 w-6 h-6 text-pink-300 flower-rotate" style={{ animationDelay: '-5s' }} viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="2" className="text-yellow-300" fill="currentColor" />
        <circle cx="12" cy="4" r="2.5" fill="currentColor" />
        <circle cx="20" cy="12" r="2.5" fill="currentColor" />
        <circle cx="12" cy="20" r="2.5" fill="currentColor" />
        <circle cx="4" cy="12" r="2.5" fill="currentColor" />
      </svg>

      <svg className="absolute top-1/2 left-5 w-5 h-5 text-pink-300 flower-rotate" style={{ animationDelay: '-10s' }} viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="2" className="text-yellow-300" fill="currentColor" />
        <circle cx="12" cy="4" r="2.5" fill="currentColor" />
        <circle cx="20" cy="12" r="2.5" fill="currentColor" />
        <circle cx="12" cy="20" r="2.5" fill="currentColor" />
        <circle cx="4" cy="12" r="2.5" fill="currentColor" />
      </svg>
    </>
  );
}

export function Bows() {
  return (
    <>
      <style>{`
        @keyframes bob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .bow-bob {
          animation: bob 2s ease-in-out infinite;
        }
      `}</style>

      <svg className="absolute top-1/4 right-20 w-6 h-6 text-pink-400 bow-bob" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="6" cy="6" r="4" />
        <circle cx="18" cy="6" r="4" />
        <rect x="10" y="8" width="4" height="6" rx="2" />
      </svg>

      <svg className="absolute bottom-1/4 left-20 w-5 h-5 text-pink-400 bow-bob" style={{ animationDelay: '0.5s' }} viewBox="0 0 24 24" fill="currentColor">
        <circle cx="6" cy="6" r="4" />
        <circle cx="18" cy="6" r="4" />
        <rect x="10" y="8" width="4" height="6" rx="2" />
      </svg>
    </>
  );
}

export function HelloKittyIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="16" y="26" width="48" height="32" rx="16" fill="#ffffff" stroke="#e5e7eb" strokeWidth="2" />
      <path d="M28 26 l-6 -8 l10 4" fill="#ffffff" stroke="#e5e7eb" strokeWidth="2" />
      <path d="M52 26 l6 -8 l-10 4" fill="#ffffff" stroke="#e5e7eb" strokeWidth="2" />
      <circle cx="56" cy="24" r="7" fill="#f472b6" />
      <circle cx="44" cy="24" r="7" fill="#f472b6" />
      <circle cx="50" cy="24" r="4" fill="#f9a8d4" />
      <circle cx="34" cy="42" r="2.2" fill="#111827" />
      <circle cx="46" cy="42" r="2.2" fill="#111827" />
      <ellipse cx="40" cy="46" rx="3.4" ry="2.3" fill="#fbbf24" />
      <line x1="24" y1="42" x2="14" y2="40" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
      <line x1="24" y1="46" x2="14" y2="48" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
      <line x1="24" y1="38" x2="14" y2="36" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
      <line x1="56" y1="42" x2="66" y2="40" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
      <line x1="56" y1="46" x2="66" y2="48" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
      <line x1="56" y1="38" x2="66" y2="36" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
