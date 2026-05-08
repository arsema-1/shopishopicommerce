import React from "react";

const WavyBackground = () => {
  return (
    <svg
      viewBox="0 0 1440 800"
      className="w-full h-full object-cover"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <filter id="layer-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="-5" dy="5" stdDeviation="10" floodOpacity="0.15" />
        </filter>
      </defs>
      
      {/* Base Layer */}
      <rect width="1440" height="800" fill="#2d91a1" />
      
      {/* Layer 1 */}
      <path
        d="M1440 0 L1440 800 L950 800 C1050 600 800 450 1000 250 C1100 150 1300 100 1440 0 Z"
        fill="#36a8ba"
        filter="url(#layer-shadow)"
      />
      
      {/* Layer 2 */}
      <path
        d="M1440 0 L1440 800 L1100 800 C1200 650 950 500 1150 300 C1250 200 1350 150 1440 0 Z"
        fill="#43bdcf"
        filter="url(#layer-shadow)"
      />
      
      {/* Layer 3 */}
      <path
        d="M1440 0 L1440 800 L1250 800 C1300 700 1100 550 1300 350 C1380 250 1400 150 1440 0 Z"
        fill="#55cfdf"
        filter="url(#layer-shadow)"
      />

      {/* Layer 4 */}
      <path
        d="M1440 0 L1440 800 L1350 800 C1400 750 1250 600 1400 400 C1450 300 1420 150 1440 0 Z"
        fill="#72e0ee"
        filter="url(#layer-shadow)"
      />

      {/* Layer 5 (Top-most) */}
      <path
        d="M1440 0 L1440 400 C1380 350 1400 200 1440 100 Z"
        fill="#9cf1fa"
        filter="url(#layer-shadow)"
      />
    </svg>
  );
};

export default WavyBackground;
