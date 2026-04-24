import React from 'react';

const Logo = ({ size = 44, className = "" }) => {
  return (
    <div 
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#d6306d,#4a2fcb)] shadow-lg shadow-black/40 transition-all duration-300 hover:scale-105 active:scale-95 ${className}`} 
      style={{ width: size, height: size }}
    >
      {/* Dark overlay for depth */}
      <div className="absolute inset-0 bg-black/10" />
      {/* Gloss effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.4),transparent)]" />
      
      {/* Animated Orbit Rings (subtle) */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <div className="w-full h-full border border-white rounded-full animate-[spin_10s_linear_infinite]" />
        <div className="absolute w-[80%] h-[80%] border border-white rounded-full animate-[spin_15s_linear_infinite_reverse]" />
      </div>

      <svg 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="relative z-10 w-[65%] h-[65%] text-white"
      >
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeOpacity="0.8"/>
        <path 
          d="M12 2C14.5013 4.82103 15.9189 8.46102 16 12C15.9189 15.539 14.5013 19.179 12 22C9.49872 19.179 8.08112 15.539 8 12C8.08112 8.46102 9.49872 4.82103 12 2Z" 
          stroke="currentColor" 
          strokeWidth="2"
        />
        <path d="M2 12H22" stroke="currentColor" strokeWidth="2" strokeOpacity="0.5"/>
        <circle cx="12" cy="12" r="3" fill="currentColor" />
      </svg>
    </div>
  );
};

export default Logo;
