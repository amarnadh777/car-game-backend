import React from "react";

// Import your assets
import bgImage from "../assets/Start-bg.png";
import logo from "../assets/kanoo.png";
import backBtn from "../assets/backBtn.png";
import nextBtn from "../assets/nextbtn.png";

const mockLeaderboardData = [
  { id: 1, player: "Kataleya Patton", speed: "144 km/h", finished: "00:45 sec", date: "30 January 2026" },
  { id: 2, player: "Moises Hurley", speed: "144 km/h", finished: "00:48 sec", date: "30 January 2026" },
  { id: 3, player: "Priscilla Wiggins", speed: "140 km/h", finished: "00:51 sec", date: "30 January 2026" },
  { id: 4, player: "Ahmed Khalid Al Mansoori", speed: "136 km/h", finished: "00:54 sec", date: "30 January 2026" },
  { id: 5, player: "Arturo Huang", speed: "122 km/h", finished: "00:57 sec", date: "30 January 2026" },
  { id: 6, player: "Hezekiah", speed: "104 km/h", finished: "01:03 sec", date: "30 January 2026" },
  { id: 7, player: "Lynn Dudley", speed: "94 km/h", finished: "01:14 sec", date: "30 January 2026" },
  { id: 8, player: "Wiggins Arturo", speed: "82 km/h", finished: "01:18 sec", date: "30 January 2026" },
  { id: 9, player: "Patton Hurley", speed: "78 km/h", finished: "01:24 sec", date: "30 January 2026" },
  { id: 10, player: "Aziel Moises", speed: "71 km/h", finished: "01:37 sec", date: "30 January 2026" },
];

// --- RANK SVGS (Updated to stretch perfectly) ---
const Rank1SVG = () => (
<svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 152 53" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_g_124_10555)">
<path d="M0 0H143.94C150.543 0 154.303 7.54844 150.325 12.8193L122.401 49.8193C120.889 51.8224 118.525 53 116.015 53H0V0Z" fill="url(#paint0_linear_124_10555)"/>
</g>
<defs>
<filter id="filter0_g_124_10555" x="-25" y="-25" width="201.953" height="103" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feTurbulence type="fractalNoise" baseFrequency="0.99900001287460327 0.99900001287460327" numOctaves="3" seed="7986" result="displacementX" />
<feTurbulence type="fractalNoise" baseFrequency="0.99900001287460327 0.99900001287460327" numOctaves="3" seed="7987" result="displacementY" />
<feColorMatrix in="displacementX" type="matrix" values="0 0 0 1 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0 1" result="displacementXRed" />
<feColorMatrix in="displacementY" type="matrix" values="0 0 0 0 0  0 0 0 1 0  0 0 0 0 0  0 0 0 0 1" />
<feComposite in="displacementXRed" operator="arithmetic" k1="0" k2="1" k3="1" k4="0"/>
<feDisplacementMap in="shape" scale="50" xChannelSelector="R" yChannelSelector="G" width="100%" height="100%" />
<feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
<feComponentTransfer result="sourceDisplacedAlpha">
<feFuncA type="gamma" exponent="0.2" />
</feComponentTransfer>
<feColorMatrix in="shape" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
<feComponentTransfer result="inputSourceAlpha">
<feFuncA type="gamma" exponent="0.2" />
</feComponentTransfer>
<feComposite in="sourceDisplacedAlpha" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="displacementAlphasMultiplied"/>
<feComposite in="displacementAlphasMultiplied"  operator="arithmetic" k1="0" k2="0" k3="-0.5" k4="0.5" result="centeringAdjustment"/>
<feComposite in="displacementX" in2="displacementAlphasMultiplied" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" />
<feComposite in="centeringAdjustment" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
<feColorMatrix  type="matrix" values="0 0 0 1 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0 1" result="displacementXFinal" />
<feComposite in="displacementY" in2="displacementAlphasMultiplied" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" />
<feComposite in="centeringAdjustment" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
<feColorMatrix  type="matrix" values="0 0 0 0 0  0 0 0 1 0  0 0 0 0 0  0 0 0 0 1" result="displacementYFinal" />
<feComposite in="displacementXFinal" in2="displacementYFinal" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
<feComposite in2="displacementAlphasMultiplied" operator="in" result="displacementMap" />
<feFlood flood-color="rgb(127, 127, 127)" flood-opacity="1"/>
<feComposite in2="displacementAlphasMultiplied" operator="out" />
<feComposite in2="displacementMap" operator="over" result="displacementMapWithBg"/>
<feDisplacementMap in="shape" scale="50" xChannelSelector="R" yChannelSelector="G" width="100%" height="100%" result="displacedImage" />
<feColorMatrix in="shape" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 127 0" result="imageOpaque" />
<feDisplacementMap in="imageOpaque" in2="displacementMapWithBg" scale="50" xChannelSelector="R" yChannelSelector="G" width="100%" height="100%" result="displacedImageOpaque" />
<feColorMatrix in="displacedImage" type="matrix" values="0 0 0 1 0  0 0 0 0 0  0 0 0 0 0  0 0 0 127 0" result="displacedImageRed" />
<feColorMatrix in="shape" type="matrix" values="0 0 0 1 0  0 0 0 0 0  0 0 0 0 0  0 0 0 127 0" />
<feComposite in="displacedImageRed"  operator="atop" result="transparencyRedMap"/>
<feColorMatrix in="transparencyRedMap" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="transparencyAlphaMap" />
<feComposite in="displacedImageOpaque" in2="imageOpaque" operator="over" />
<feComposite in2="transparencyAlphaMap" operator="in" result="effect1_texture_124_10555"/>
</filter>
<linearGradient id="paint0_linear_124_10555" x1="0" y1="0" x2="124" y2="53" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="0.28538" stop-color="#DECA7C"/>
<stop offset="1" stop-color="#EFBF04"/>
</linearGradient>
</defs>
</svg>
);

const Rank2SVG = () => (
  <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 152 53" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_g_124_10563)">
<path d="M0 0H143.94C150.543 0 154.303 7.54844 150.325 12.8193L122.401 49.8193C120.889 51.8224 118.525 53 116.015 53H0V0Z" fill="url(#paint0_linear_124_10563)"/>
</g>
<defs>
<filter id="filter0_g_124_10563" x="-25" y="-25" width="201.953" height="103" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feTurbulence type="fractalNoise" baseFrequency="0.99900001287460327 0.99900001287460327" numOctaves="3" seed="1854" result="displacementX" />
<feTurbulence type="fractalNoise" baseFrequency="0.99900001287460327 0.99900001287460327" numOctaves="3" seed="1855" result="displacementY" />
<feColorMatrix in="displacementX" type="matrix" values="0 0 0 1 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0 1" result="displacementXRed" />
<feColorMatrix in="displacementY" type="matrix" values="0 0 0 0 0  0 0 0 1 0  0 0 0 0 0  0 0 0 0 1" />
<feComposite in="displacementXRed" operator="arithmetic" k1="0" k2="1" k3="1" k4="0"/>
<feDisplacementMap in="shape" scale="50" xChannelSelector="R" yChannelSelector="G" width="100%" height="100%" />
<feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
<feComponentTransfer result="sourceDisplacedAlpha">
<feFuncA type="gamma" exponent="0.2" />
</feComponentTransfer>
<feColorMatrix in="shape" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
<feComponentTransfer result="inputSourceAlpha">
<feFuncA type="gamma" exponent="0.2" />
</feComponentTransfer>
<feComposite in="sourceDisplacedAlpha" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="displacementAlphasMultiplied"/>
<feComposite in="displacementAlphasMultiplied"  operator="arithmetic" k1="0" k2="0" k3="-0.5" k4="0.5" result="centeringAdjustment"/>
<feComposite in="displacementX" in2="displacementAlphasMultiplied" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" />
<feComposite in="centeringAdjustment" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
<feColorMatrix  type="matrix" values="0 0 0 1 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0 1" result="displacementXFinal" />
<feComposite in="displacementY" in2="displacementAlphasMultiplied" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" />
<feComposite in="centeringAdjustment" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
<feColorMatrix  type="matrix" values="0 0 0 0 0  0 0 0 1 0  0 0 0 0 0  0 0 0 0 1" result="displacementYFinal" />
<feComposite in="displacementXFinal" in2="displacementYFinal" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
<feComposite in2="displacementAlphasMultiplied" operator="in" result="displacementMap" />
<feFlood flood-color="rgb(127, 127, 127)" flood-opacity="1"/>
<feComposite in2="displacementAlphasMultiplied" operator="out" />
<feComposite in2="displacementMap" operator="over" result="displacementMapWithBg"/>
<feDisplacementMap in="shape" scale="50" xChannelSelector="R" yChannelSelector="G" width="100%" height="100%" result="displacedImage" />
<feColorMatrix in="shape" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 127 0" result="imageOpaque" />
<feDisplacementMap in="imageOpaque" in2="displacementMapWithBg" scale="50" xChannelSelector="R" yChannelSelector="G" width="100%" height="100%" result="displacedImageOpaque" />
<feColorMatrix in="displacedImage" type="matrix" values="0 0 0 1 0  0 0 0 0 0  0 0 0 0 0  0 0 0 127 0" result="displacedImageRed" />
<feColorMatrix in="shape" type="matrix" values="0 0 0 1 0  0 0 0 0 0  0 0 0 0 0  0 0 0 127 0" />
<feComposite in="displacedImageRed"  operator="atop" result="transparencyRedMap"/>
<feColorMatrix in="transparencyRedMap" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="transparencyAlphaMap" />
<feComposite in="displacedImageOpaque" in2="imageOpaque" operator="over" />
<feComposite in2="transparencyAlphaMap" operator="in" result="effect1_texture_124_10563"/>
</filter>
<linearGradient id="paint0_linear_124_10563" x1="0" y1="0" x2="124" y2="53" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="0.28538" stop-color="#D8D8D8"/>
<stop offset="1" stop-color="#ADADAD"/>
</linearGradient>
</defs>
</svg>
);

const Rank3SVG = () => (
<svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 152 53" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_g_124_10571)">
<path d="M0 0H143.94C150.543 0 154.303 7.54844 150.325 12.8193L122.401 49.8193C120.889 51.8224 118.525 53 116.015 53H0V0Z" fill="url(#paint0_linear_124_10571)"/>
</g>
<defs>
<filter id="filter0_g_124_10571" x="-25" y="-25" width="201.953" height="103" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feTurbulence type="fractalNoise" baseFrequency="0.99900001287460327 0.99900001287460327" numOctaves="3" seed="7986" result="displacementX" />
<feTurbulence type="fractalNoise" baseFrequency="0.99900001287460327 0.99900001287460327" numOctaves="3" seed="7987" result="displacementY" />
<feColorMatrix in="displacementX" type="matrix" values="0 0 0 1 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0 1" result="displacementXRed" />
<feColorMatrix in="displacementY" type="matrix" values="0 0 0 0 0  0 0 0 1 0  0 0 0 0 0  0 0 0 0 1" />
<feComposite in="displacementXRed" operator="arithmetic" k1="0" k2="1" k3="1" k4="0"/>
<feDisplacementMap in="shape" scale="50" xChannelSelector="R" yChannelSelector="G" width="100%" height="100%" />
<feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
<feComponentTransfer result="sourceDisplacedAlpha">
<feFuncA type="gamma" exponent="0.2" />
</feComponentTransfer>
<feColorMatrix in="shape" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
<feComponentTransfer result="inputSourceAlpha">
<feFuncA type="gamma" exponent="0.2" />
</feComponentTransfer>
<feComposite in="sourceDisplacedAlpha" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="displacementAlphasMultiplied"/>
<feComposite in="displacementAlphasMultiplied"  operator="arithmetic" k1="0" k2="0" k3="-0.5" k4="0.5" result="centeringAdjustment"/>
<feComposite in="displacementX" in2="displacementAlphasMultiplied" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" />
<feComposite in="centeringAdjustment" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
<feColorMatrix  type="matrix" values="0 0 0 1 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0 1" result="displacementXFinal" />
<feComposite in="displacementY" in2="displacementAlphasMultiplied" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" />
<feComposite in="centeringAdjustment" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
<feColorMatrix  type="matrix" values="0 0 0 0 0  0 0 0 1 0  0 0 0 0 0  0 0 0 0 1" result="displacementYFinal" />
<feComposite in="displacementXFinal" in2="displacementYFinal" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
<feComposite in2="displacementAlphasMultiplied" operator="in" result="displacementMap" />
<feFlood flood-color="rgb(127, 127, 127)" flood-opacity="1"/>
<feComposite in2="displacementAlphasMultiplied" operator="out" />
<feComposite in2="displacementMap" operator="over" result="displacementMapWithBg"/>
<feDisplacementMap in="shape" scale="50" xChannelSelector="R" yChannelSelector="G" width="100%" height="100%" result="displacedImage" />
<feColorMatrix in="shape" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 127 0" result="imageOpaque" />
<feDisplacementMap in="imageOpaque" in2="displacementMapWithBg" scale="50" xChannelSelector="R" yChannelSelector="G" width="100%" height="100%" result="displacedImageOpaque" />
<feColorMatrix in="displacedImage" type="matrix" values="0 0 0 1 0  0 0 0 0 0  0 0 0 0 0  0 0 0 127 0" result="displacedImageRed" />
<feColorMatrix in="shape" type="matrix" values="0 0 0 1 0  0 0 0 0 0  0 0 0 0 0  0 0 0 127 0" />
<feComposite in="displacedImageRed"  operator="atop" result="transparencyRedMap"/>
<feColorMatrix in="transparencyRedMap" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="transparencyAlphaMap" />
<feComposite in="displacedImageOpaque" in2="imageOpaque" operator="over" />
<feComposite in2="transparencyAlphaMap" operator="in" result="effect1_texture_124_10571"/>
</filter>
<linearGradient id="paint0_linear_124_10571" x1="0" y1="0" x2="124" y2="53" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="0.28538" stop-color="#E1B284"/>
<stop offset="1" stop-color="#CD7F32"/>
</linearGradient>
</defs>
</svg>
);

const RankOtherSVG = () => (
  <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 152 53" fill="none" xmlns="http://www.w3.org/2000/svg">
     <path d="M0 0H143.94C150.543 0 154.303 7.54844 150.325 12.8193L122.401 49.8193C120.889 51.8224 118.525 53 116.015 53H0V0Z" fill="url(#paint_other_rank)"/>
     <defs>
      <linearGradient id="paint_other_rank" x1="0" y1="0" x2="152" y2="53" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4ab8f9"/>
        <stop offset="1" stopColor="#208ee8"/>
      </linearGradient>
    </defs>
  </svg>
);

export default function LeaderboardScreen({ onBack, onNext }) {
  const renderRankBackground = (index) => {
    switch (index) {
      case 0: return <Rank1SVG />;
      case 1: return <Rank2SVG />;
      case 2: return <Rank3SVG />;
      default: return <RankOtherSVG />;
    }
  };

  const getRowTextStyle = (index) => {
    if (index === 0 || index === 1) return "text-[#ffd700] font-bold"; 
    return "text-white font-medium";
  };

  // Custom Grid Column Template
  const gridLayout = "grid grid-cols-[10%_32%_15%_16%_25%]";

  return (
    <div className="w-screen h-screen bg-[#051329] flex items-center justify-center overflow-hidden">
      
      {/* Changed to w-full and h-full to remove letterboxing */}
      <div 
        className="relative w-full h-full overflow-hidden font-sans shadow-2xl"
        style={{ containerType: 'inline-size' }}
      >
       <img src={bgImage} alt="bg" className="absolute inset-0 w-full h-full object-cover z-0" />
{/* Gradient Overlay (Using your previous colors with opacity) */}
        
        <div
          className="absolute inset-0  opacity-[80%] w-full h-full z-0"
          style={{
            background: "linear-gradient(180deg, rgba(255, 255, 255, 0.82) 0%, rgba(112, 230, 251, 0.82) 100%)",
          }}
        ></div>

        <div className="absolute top-[4%] left-1/2 -translate-x-1/2 w-[20%] z-10 flex justify-center">
          <img src={logo} alt="Kanoo Logo" className="w-full object-contain" />
        </div>

        <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[85%] h-[68%] flex flex-col z-10 rounded-lg shadow-xl overflow-hidden bg-gradient-to-b from-[#70E6FB] to-[#0B054E] pb-2">
        
          {/* Header */}
          <div className="bg-[#70E6FB] text-[#0B054E] text-center py-[1.2%] font-bold text-[20px]  uppercase tracking-wide">
            Leaderboard
          </div>

          {/* Table Column Titles */}
          <div className="bg-[#70E6FB] text-[#0a235c] font-bold text-[1.5cqi] py-[1%] px-[2%]">
            <div className={`${gridLayout} items-center text-left pl-[1%]`}>
              <span>Rank</span>
              <span>Player</span>
              <span>Speed</span>
              <span>Finished</span>
              <span>Date</span>
            </div>
          </div>

          {/* Table Rows Container */}
          <div className="flex-1 overflow-y-auto bg-gradient-to-b from-[#70E6FB] to-[#0B054E] custom-scrollbar">
            {mockLeaderboardData.map((row, index) => (
              <div 
                key={row.id} 
                className={`${gridLayout} items-center w-full mb-[0.2%] bg-gradient-to-r from-[#174696] to-[#091b45] rounded-r-md text-[1.3cqi] h-[3cqi]`}
              >
                
                {/* --- RANK COLUMN --- */}
                <div className="relative w-full h-full flex items-center shadow-md">
                  {renderRankBackground(index)}
                  <div className={`relative z-10 pl-[25%] font-extrabold text-[1.6cqi] ${index < 3 ? 'text-[#0a235c]' : 'text-white'}`}>
                    {row.id}
                  </div>
                </div>

                {/* Player Data */}
                <div className={`${getRowTextStyle(index)} truncate pr-2 pl-2`}>{row.player}</div>
                <div className={`${getRowTextStyle(index)}`}>{row.speed}</div>
                <div className={`${getRowTextStyle(index)}`}>{row.finished}</div>
                <div className="text-gray-300 font-medium">{row.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 🚗 Buttons */}
        <div className="absolute bottom-[4%] left-1/2 -translate-x-1/2 flex items-center justify-center gap-[5%] w-[40%] z-10">
          <button className="btn-img w-[45%] hover:scale-105 transition-transform" onClick={onBack}>
            <img src={backBtn} alt="back" className="w-full" />
          </button>
          
          <button className="btn-img w-[45%] hover:scale-105 transition-transform" onClick={onNext}>
            <img src={nextBtn} alt="next" className="w-full" />
          </button>
        </div>

        {/* Footer */}
        <p className="absolute bottom-[1.5%] left-1/2 -translate-x-1/2 text-[#0a235c] text-[1.2cqi] font-semibold z-10 w-full text-center">
          Kanoo Daily Rental | E.K.Kanoo B.S.C (c)
        </p>

      </div>
    </div>
  );
}