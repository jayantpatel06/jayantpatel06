```aura width=900 height=300 inline align=center
<div style={{ display: 'flex', width: 900, height: 300, background: '#0b0f19', borderRadius: 28, position: 'relative', overflow: 'hidden', alignItems: 'center', padding: '0 64px' }}>
  <svg width="900" height="300" viewBox="0 0 900 300" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <radialGradient id="gViolet"><stop offset="0%" stopColor="#7c6cff" stopOpacity="0.8" /><stop offset="100%" stopColor="#7c6cff" stopOpacity="0" /></radialGradient>
      <radialGradient id="gCyan"><stop offset="0%" stopColor="#22d3ee" stopOpacity="0.65" /><stop offset="100%" stopColor="#22d3ee" stopOpacity="0" /></radialGradient>
      <radialGradient id="gPink"><stop offset="0%" stopColor="#f472b6" stopOpacity="0.55" /><stop offset="100%" stopColor="#f472b6" stopOpacity="0" /></radialGradient>
      <linearGradient id="topShimmer" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stopColor="#7c6cff" stopOpacity="0" />
        <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#f472b6" stopOpacity="0" />
      </linearGradient>
    </defs>
    <ellipse cx="160" cy="70" rx="260" ry="170" fill="url(#gViolet)">
      <animateTransform attributeName="transform" type="translate" values="0 0; 120 45; -30 20; 0 0" dur="4.5s" repeatCount="indefinite" />
    </ellipse>
    <ellipse cx="780" cy="240" rx="250" ry="160" fill="url(#gCyan)">
      <animateTransform attributeName="transform" type="translate" values="0 0; -110 -45; 30 -15; 0 0" dur="5.2s" repeatCount="indefinite" />
    </ellipse>
    <ellipse cx="560" cy="30" rx="210" ry="120" fill="url(#gPink)">
      <animateTransform attributeName="transform" type="translate" values="0 0; 80 55; -50 20; 0 0" dur="5.8s" repeatCount="indefinite" />
    </ellipse>
    <circle cx="760" cy="150" r="82" fill="none" stroke="#7c6cff" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="12 10">
      <animateTransform attributeName="transform" type="rotate" values="0 760 150; 360 760 150" dur="14s" repeatCount="indefinite" />
    </circle>
    <circle cx="760" cy="150" r="54" fill="none" stroke="#22d3ee" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="8 8">
      <animateTransform attributeName="transform" type="rotate" values="360 760 150; 0 760 150" dur="10s" repeatCount="indefinite" />
    </circle>
    <circle cx="820" cy="65" r="2.8" fill="#fff"><animate attributeName="opacity" values="0.15;1;0.15" dur="1.8s" repeatCount="indefinite" /></circle>
    <circle cx="700" cy="135" r="2" fill="#22d3ee"><animate attributeName="opacity" values="1;0.15;1" dur="2.1s" repeatCount="indefinite" /></circle>
    <circle cx="620" cy="85" r="2.2" fill="#fff"><animate attributeName="opacity" values="0.15;1;0.15" dur="2.4s" repeatCount="indefinite" /></circle>
    <circle cx="850" cy="195" r="2.5" fill="#c4b5fd"><animate attributeName="opacity" values="1;0.2;1" dur="1.6s" repeatCount="indefinite" /></circle>
    <circle cx="670" cy="230" r="2" fill="#f472b6"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.2s" repeatCount="indefinite" /></circle>
    <rect x="1" y="1" width="898" height="298" rx="27" fill="none" stroke="#ffffff" strokeOpacity="0.12" />
    <rect x="1" y="1" width="898" height="298" rx="27" fill="none" stroke="url(#topShimmer)" strokeWidth="1.5" strokeDasharray="180 2200">
      <animate attributeName="stroke-dashoffset" values="0;-2380" dur="5s" repeatCount="indefinite" />
    </rect>
  </svg>
  <div style={{ display: 'flex', flexDirection: 'column' }}>
    <div style={{ display: 'flex', fontSize: 18, color: '#9aa4c7', letterSpacing: 4, textTransform: 'uppercase' }}>Hi, I'm</div>
    <div style={{ display: 'flex', fontSize: 66, fontWeight: 700, color: '#ffffff', marginTop: 6 }}>Jayant Patel</div>
    <div style={{ display: 'flex', fontSize: 25, color: '#c4b5fd', marginTop: 8 }}>AI-Native Full-Stack Developer</div>
    <div style={{ display: 'flex', fontSize: 18, color: '#8b94b3', marginTop: 14 }}>Building fast, real-time & AI-powered web apps  ·  India</div>
  </div>
</div>
```

<!-- -->

```aura width=474 height=230 inline align=center
<div style={{ display: 'flex', width: 474, height: 230, paddingRight: 16 }}>
  <div style={{ display: 'flex', flexDirection: 'column', width: 458, height: 230, background: '#0b0f19', borderRadius: 22, padding: '26px 30px', border: '1px solid #232a40', position: 'relative', overflow: 'hidden' }}>
    <svg width="458" height="230" viewBox="0 0 458 230" style={{ position: 'absolute', top: 0, left: 0 }}>
      <defs>
        <radialGradient id="aboutGlow"><stop offset="0%" stopColor="#7c6cff" stopOpacity="0.4" /><stop offset="100%" stopColor="#7c6cff" stopOpacity="0" /></radialGradient>
        <linearGradient id="aboutShim" x1="0" x2="1" y1="0" y2="0"><stop offset="0%" stopColor="#7c6cff" stopOpacity="0" /><stop offset="50%" stopColor="#7c6cff" stopOpacity="0.12" /><stop offset="100%" stopColor="#7c6cff" stopOpacity="0" /></linearGradient>
      </defs>
      <ellipse cx="395" cy="190" rx="175" ry="115" fill="url(#aboutGlow)">
        <animateTransform attributeName="transform" type="translate" values="0 0; -45 -25; 0 0" dur="4.8s" repeatCount="indefinite" />
      </ellipse>
      <rect x="0" y="0" width="160" height="230" fill="url(#aboutShim)">
        <animate attributeName="x" values="-160;458" dur="5.5s" repeatCount="indefinite" />
      </rect>
    </svg>
    <div style={{ display: 'flex', fontSize: 14, color: '#7c6cff', letterSpacing: 3, textTransform: 'uppercase' }}>About</div>
    <div style={{ display: 'flex', fontSize: 17, color: '#e6e9f5', marginTop: 12, lineHeight: 1.45 }}>I design and ship production-ready web applications, combining strong engineering fundamentals with modern AI tooling to move fast without compromising architecture.</div>
    <div style={{ display: 'flex', fontSize: 15, color: '#8b94b3', marginTop: 16 }}>Strong logic + modern AI = fast, reliable delivery.</div>
  </div>
</div>
```
```aura width=406 height=230 link="https://chatnexus.me" inline align=center
<div style={{ display: 'flex', flexDirection: 'column', width: 406, height: 230, background: '#0b0f19', borderRadius: 22, padding: '26px 30px', border: '1px solid #232a40', position: 'relative', overflow: 'hidden', justifyContent: 'space-between' }}>
  <svg width="406" height="230" viewBox="0 0 406 230" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <radialGradient id="pGlow1"><stop offset="0%" stopColor="#7c6cff" stopOpacity="0.5" /><stop offset="100%" stopColor="#7c6cff" stopOpacity="0" /></radialGradient>
      <radialGradient id="pGlow2"><stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" /><stop offset="100%" stopColor="#22d3ee" stopOpacity="0" /></radialGradient>
      <linearGradient id="pBorder" x1="0" x2="1" y1="0" y2="0"><stop offset="0%" stopColor="#7c6cff" stopOpacity="0" /><stop offset="50%" stopColor="#22d3ee" stopOpacity="0.75" /><stop offset="100%" stopColor="#7c6cff" stopOpacity="0" /></linearGradient>
    </defs>
    <ellipse cx="350" cy="40" rx="185" ry="120" fill="url(#pGlow1)">
      <animateTransform attributeName="transform" type="translate" values="0 0; -55 25; 0 0" dur="4.5s" repeatCount="indefinite" />
    </ellipse>
    <ellipse cx="275" cy="200" rx="165" ry="100" fill="url(#pGlow2)">
      <animateTransform attributeName="transform" type="translate" values="0 0; 45 -25; 0 0" dur="5.2s" repeatCount="indefinite" />
    </ellipse>
    <rect x="1" y="1" width="404" height="228" rx="21" fill="none" stroke="url(#pBorder)" strokeWidth="1.5" strokeDasharray="135 1150">
      <animate attributeName="stroke-dashoffset" values="0;-1285" dur="4.2s" repeatCount="indefinite" />
    </rect>
  </svg>
  <div style={{ display: 'flex', flexDirection: 'column' }}>
    <div style={{ display: 'flex', fontSize: 14, color: '#22d3ee', letterSpacing: 3, textTransform: 'uppercase' }}>Featured Project</div>
    <div style={{ display: 'flex', fontSize: 34, fontWeight: 700, color: '#ffffff', marginTop: 10 }}>ChatNexus</div>
    <div style={{ display: 'flex', fontSize: 16, color: '#c9cde3', marginTop: 10, lineHeight: 1.45 }}>Real-time messaging platform with 1-on-1 DMs, community chatrooms & matchmaking.</div>
  </div>
  <div style={{ display: 'flex', alignItems: 'center', fontSize: 15, color: '#22d3ee', fontWeight: 500 }}>
    chatnexus.me
    <svg width="18" height="18" style={{ marginLeft: 6 }}>
      <g transform="scale(0.75)">
        <path d="M5 12h14" fill="none" stroke="#22d3ee" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 6l6 6-6 6" fill="none" stroke="#22d3ee" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  </div>
</div>
```

<p align="center">
  <a href="https://git-wrapped.com/2026/jayantpatel06">
    <img src="https://git-wrapped.com/api/github/wrapped-card?username=jayantpatel06&theme=0" alt="@jayantpatel06's GitHub Wrapped 2026" width="900" />
  </a>
</p>

```aura width=172 height=48 link="https://linkedin.com/in/jayantpatel06" inline align=center
<div style={{ display: 'flex', width: 172, height: 48, alignItems: 'center', justifyContent: 'center' }}>
  <div style={{ display: 'flex', width: 158, height: 46, alignItems: 'center', justifyContent: 'center', background: '#0b0f19', borderRadius: 23, color: '#e6e9f5', fontSize: 16, position: 'relative', overflow: 'hidden', paddingLeft: 22 }}>
    <svg width="158" height="46" viewBox="0 0 158 46" style={{ position: 'absolute', top: 0, left: 0 }}>
      <rect x="1" y="1" width="156" height="44" rx="22" fill="none" stroke="#0a66c2" strokeOpacity="0.3" strokeWidth="1.5" />
      <rect x="1" y="1" width="156" height="44" rx="22" fill="none" stroke="#0a66c2" strokeWidth="2" strokeDasharray="60 356">
        <animate attributeName="stroke-dashoffset" values="0;-416" dur="2.6s" repeatCount="indefinite" />
      </rect>
      <g transform="translate(30, 14) scale(0.75)">
        <path fill="#38bdf8" d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </g>
    </svg>
    LinkedIn
  </div>
</div>
```
```aura width=172 height=48 link="https://leetcode.com/u/jayantpatel06" inline align=center
<div style={{ display: 'flex', width: 172, height: 48, alignItems: 'center', justifyContent: 'center' }}>
  <div style={{ display: 'flex', width: 158, height: 46, alignItems: 'center', justifyContent: 'center', background: '#0b0f19', borderRadius: 23, color: '#e6e9f5', fontSize: 16, position: 'relative', overflow: 'hidden', paddingLeft: 22 }}>
    <svg width="158" height="46" viewBox="0 0 158 46" style={{ position: 'absolute', top: 0, left: 0 }}>
      <rect x="1" y="1" width="156" height="44" rx="22" fill="none" stroke="#ffa116" strokeOpacity="0.3" strokeWidth="1.5" />
      <rect x="1" y="1" width="156" height="44" rx="22" fill="none" stroke="#ffa116" strokeWidth="2" strokeDasharray="60 356">
        <animate attributeName="stroke-dashoffset" values="0;-416" dur="2.6s" repeatCount="indefinite" />
      </rect>
      <g transform="translate(26, 14) scale(0.75)">
        <polyline points="16 18 22 12 16 6" fill="none" stroke="#ffa116" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="8 6 2 12 8 18" fill="none" stroke="#ffa116" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
    LeetCode
  </div>
</div>
```
```aura width=172 height=48 link="https://chatnexus.me" inline align=center
<div style={{ display: 'flex', width: 172, height: 48, alignItems: 'center', justifyContent: 'center' }}>
  <div style={{ display: 'flex', width: 158, height: 46, alignItems: 'center', justifyContent: 'center', background: '#0b0f19', borderRadius: 23, color: '#e6e9f5', fontSize: 16, position: 'relative', overflow: 'hidden', paddingLeft: 22 }}>
    <svg width="158" height="46" viewBox="0 0 158 46" style={{ position: 'absolute', top: 0, left: 0 }}>
      <rect x="1" y="1" width="156" height="44" rx="22" fill="none" stroke="#7c6cff" strokeOpacity="0.3" strokeWidth="1.5" />
      <rect x="1" y="1" width="156" height="44" rx="22" fill="none" stroke="#7c6cff" strokeWidth="2" strokeDasharray="60 356">
        <animate attributeName="stroke-dashoffset" values="0;-416" dur="2.6s" repeatCount="indefinite" />
      </rect>
      <g transform="translate(22, 14) scale(0.75)">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill="none" stroke="#a78bfa" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
    ChatNexus
  </div>
</div>
```
```aura width=172 height=48 link="https://instagram.com/_jayantpatel_" inline align=center
<div style={{ display: 'flex', width: 172, height: 48, alignItems: 'center', justifyContent: 'center' }}>
  <div style={{ display: 'flex', width: 158, height: 46, alignItems: 'center', justifyContent: 'center', background: '#0b0f19', borderRadius: 23, color: '#e6e9f5', fontSize: 16, position: 'relative', overflow: 'hidden', paddingLeft: 22 }}>
    <svg width="158" height="46" viewBox="0 0 158 46" style={{ position: 'absolute', top: 0, left: 0 }}>
      <rect x="1" y="1" width="156" height="44" rx="22" fill="none" stroke="#e4405f" strokeOpacity="0.3" strokeWidth="1.5" />
      <rect x="1" y="1" width="156" height="44" rx="22" fill="none" stroke="#e4405f" strokeWidth="2" strokeDasharray="60 356">
        <animate attributeName="stroke-dashoffset" values="0;-416" dur="2.6s" repeatCount="indefinite" />
      </rect>
      <g transform="translate(24, 14) scale(0.75)">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="#f472b6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="none" stroke="#f472b6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" fill="none" stroke="#f472b6" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
    Instagram
  </div>
</div>
```

<!-- -->

```aura width=900 height=90 inline align=center
<div style={{ display: 'flex', width: 900, height: 90, alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
  <svg width="900" height="90" viewBox="0 0 900 90" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <linearGradient id="wave" x1="0" x2="1" y1="0" y2="0"><stop offset="0%" stopColor="#7c6cff" stopOpacity="0" /><stop offset="50%" stopColor="#22d3ee" /><stop offset="100%" stopColor="#f472b6" stopOpacity="0" /></linearGradient>
    </defs>
    <path d="M0 55 Q 112 25 225 55 T 450 55 T 675 55 T 900 55" fill="none" stroke="url(#wave)" strokeWidth="3" strokeDasharray="14 10">
      <animate attributeName="stroke-dashoffset" values="0;-96" dur="2s" repeatCount="indefinite" />
    </path>
  </svg>
  <div style={{ display: 'flex', fontSize: 17, color: '#8b94b3', marginBottom: 46 }}></div>
</div>
```
