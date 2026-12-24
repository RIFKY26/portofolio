export function HeroArt() {
  return <div className="hero-art" aria-hidden="true">
    <svg viewBox="0 0 460 360" className="orbit-art">
      <defs>
        <linearGradient id="orbit" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#dbfb75"/><stop offset="1" stopColor="#52b8a3" stopOpacity=".35"/></linearGradient>
        <radialGradient id="glow"><stop stopColor="#4ba98f" stopOpacity=".27"/><stop offset="1" stopColor="#4ba98f" stopOpacity="0"/></radialGradient>
        <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#a9d4c7" opacity=".25"/></pattern>
      </defs>
      <rect x="10" y="8" width="440" height="340" rx="18" fill="url(#dots)"/>
      <circle cx="242" cy="165" r="155" fill="url(#glow)"/>
      <g fill="none" stroke="url(#orbit)" strokeWidth="1.25" transform="translate(239 164)">
        <ellipse rx="150" ry="52" transform="rotate(-26)"/>
        <ellipse rx="150" ry="52" transform="rotate(26)"/>
        <ellipse rx="150" ry="52" transform="rotate(90)"/>
        <circle r="98" strokeDasharray="3 7" opacity=".5"/>
      </g>
      <g fill="#dafa74"><circle cx="112" cy="224" r="5"/><circle cx="303" cy="47" r="4"/><circle cx="352" cy="199" r="5"/></g>
      <g stroke="#ddfb80" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(202 130)">
        <path d="m20 14-15 20 15 20m34-40 15 20-15 20M43 5 31 64"/>
      </g>
      <path d="M40 55h20m-10-10v20M393 284h18m-9-9v18" stroke="#8ab8a8" strokeWidth="1.5"/>
    </svg>
    <div className="art-label"><span className="art-dot"/> SYSTEM / CREATIVE DEV <span className="art-index">01</span></div>
  </div>;
}

