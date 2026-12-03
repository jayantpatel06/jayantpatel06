```aura width=900 height=300
<div style={{ display: 'flex', width: 900, height: 300, background: '#0b0f19', borderRadius: 28, position: 'relative', overflow: 'hidden', alignItems: 'center', padding: '0 64px' }}>
  <svg width="900" height="300" viewBox="0 0 900 300" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <radialGradient id="gViolet"><stop offset="0%" stopColor="#7c6cff" stopOpacity="0.75" /><stop offset="100%" stopColor="#7c6cff" stopOpacity="0" /></radialGradient>
      <radialGradient id="gCyan"><stop offset="0%" stopColor="#22d3ee" stopOpacity="0.6" /><stop offset="100%" stopColor="#22d3ee" stopOpacity="0" /></radialGradient>
      <radialGradient id="gPink"><stop offset="0%" stopColor="#f472b6" stopOpacity="0.5" /><stop offset="100%" stopColor="#f472b6" stopOpacity="0" /></radialGradient>
    </defs>
    <ellipse cx="170" cy="70" rx="260" ry="170" fill="url(#gViolet)">
      <animateTransform attributeName="transform" type="translate" values="0 0; 70 30; 0 0" dur="9s" repeatCount="indefinite" />
    </ellipse>
    <ellipse cx="780" cy="250" rx="240" ry="150" fill="url(#gCyan)">
      <animateTransform attributeName="transform" type="translate" values="0 0; -60 -30; 0 0" dur="11s" repeatCount="indefinite" />
    </ellipse>
    <ellipse cx="560" cy="30" rx="200" ry="110" fill="url(#gPink)">
      <animateTransform attributeName="transform" type="translate" values="0 0; 40 40; 0 0" dur="13s" repeatCount="indefinite" />
    </ellipse>
    <circle cx="820" cy="70" r="3" fill="#fff"><animate attributeName="opacity" values="0.1;1;0.1" dur="3s" repeatCount="indefinite" /></circle>
    <circle cx="700" cy="140" r="2" fill="#fff"><animate attributeName="opacity" values="1;0.1;1" dur="4s" repeatCount="indefinite" /></circle>
    <circle cx="610" cy="90" r="2" fill="#fff"><animate attributeName="opacity" values="0.1;1;0.1" dur="5s" repeatCount="indefinite" /></circle>
    <circle cx="850" cy="190" r="2.5" fill="#fff"><animate attributeName="opacity" values="1;0.2;1" dur="3.5s" repeatCount="indefinite" /></circle>
    <rect x="1" y="1" width="898" height="298" rx="27" fill="none" stroke="#ffffff" strokeOpacity="0.12" />
  </svg>
  <div style={{ display: 'flex', flexDirection: 'column' }}>
    <div style={{ display: 'flex', fontSize: 18, color: '#9aa4c7', letterSpacing: 4, textTransform: 'uppercase' }}>Hi, I'm</div>
    <div style={{ display: 'flex', fontSize: 68, fontWeight: 700, color: '#ffffff', marginTop: 6 }}>Jayant Patel</div>
    <div style={{ display: 'flex', fontSize: 26, color: '#c4b5fd', marginTop: 8 }}>AI-Native Full-Stack Developer</div>
    <div style={{ display: 'flex', fontSize: 18, color: '#8b94b3', marginTop: 14 }}>Building impactful AI apps  ·  India</div>
  </div>
</div>
```

```aura width=900 height=240
<div style={{ display: 'flex', width: 900, height: 240, gap: 20 }}>
  <div style={{ display: 'flex', flexDirection: 'column', flex: 1.4, background: '#0b0f19', borderRadius: 22, padding: '28px 32px', border: '1px solid #232a40' }}>
    <div style={{ display: 'flex', fontSize: 15, color: '#7c6cff', letterSpacing: 3, textTransform: 'uppercase' }}>About</div>
    <div style={{ display: 'flex', fontSize: 20, color: '#e6e9f5', marginTop: 12, lineHeight: 1.45 }}>I design and ship real-world web applications, using LLMs and modern AI tooling to move fast without cutting corners on architecture.</div>
    <div style={{ display: 'flex', fontSize: 17, color: '#8b94b3', marginTop: 16 }}>Strong logic + modern AI = fast delivery.</div>
  </div>
  <div style={{ display: 'flex', flexDirection: 'column', flex: 1, background: '#0b0f19', borderRadius: 22, padding: '28px 32px', border: '1px solid #232a40' }}>
    <div style={{ display: 'flex', fontSize: 15, color: '#22d3ee', letterSpacing: 3, textTransform: 'uppercase' }}>Currently</div>
    <div style={{ display: 'flex', flexDirection: 'column', marginTop: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', fontSize: 19, color: '#e6e9f5', marginBottom: 12 }}><div style={{ display: 'flex', width: 8, height: 8, borderRadius: 4, background: '#22d3ee', marginRight: 14 }} />Building AI-native web apps</div>
      <div style={{ display: 'flex', alignItems: 'center', fontSize: 19, color: '#e6e9f5', marginBottom: 12 }}><div style={{ display: 'flex', width: 8, height: 8, borderRadius: 4, background: '#22d3ee', marginRight: 14 }} />Practising DSA on LeetCode</div>
      <div style={{ display: 'flex', alignItems: 'center', fontSize: 19, color: '#e6e9f5' }}><div style={{ display: 'flex', width: 8, height: 8, borderRadius: 4, background: '#22d3ee', marginRight: 14 }} />Studying system design</div>
    </div>
  </div>
</div>
```

## Tech Stack

```aura width=900 height=170
<div style={{ display: 'flex', flexDirection: 'column', width: 900, height: 170, background: '#0b0f19', borderRadius: 22, padding: '24px 32px', border: '1px solid #232a40', position: 'relative', overflow: 'hidden' }}>
  <svg width="900" height="170" viewBox="0 0 900 170" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs><linearGradient id="shim" x1="0" x2="1" y1="0" y2="0"><stop offset="0%" stopColor="#7c6cff" stopOpacity="0" /><stop offset="50%" stopColor="#7c6cff" stopOpacity="0.14" /><stop offset="100%" stopColor="#7c6cff" stopOpacity="0" /></linearGradient></defs>
    <rect x="0" y="0" width="260" height="170" fill="url(#shim)">
      <animate attributeName="x" values="-260;900" dur="8s" repeatCount="indefinite" />
    </rect>
  </svg>
  <div style={{ display: 'flex', marginBottom: 14 }}>
    <div style={{ display: 'flex', width: 110, fontSize: 15, color: '#7c6cff', letterSpacing: 2, textTransform: 'uppercase', paddingTop: 7 }}>Frontend</div>
    <div style={{ display: 'flex', flex: 1, flexWrap: 'wrap' }}>
      <div style={{ display: 'flex', background: '#161b2e', color: '#dfe3f5', padding: '6px 16px', borderRadius: 999, marginRight: 10, fontSize: 17 }}>React</div>
      <div style={{ display: 'flex', background: '#161b2e', color: '#dfe3f5', padding: '6px 16px', borderRadius: 999, marginRight: 10, fontSize: 17 }}>JavaScript</div>
      <div style={{ display: 'flex', background: '#161b2e', color: '#dfe3f5', padding: '6px 16px', borderRadius: 999, marginRight: 10, fontSize: 17 }}>Tailwind CSS</div>
      <div style={{ display: 'flex', background: '#161b2e', color: '#dfe3f5', padding: '6px 16px', borderRadius: 999, marginRight: 10, fontSize: 17 }}>Framer Motion</div>
      <div style={{ display: 'flex', background: '#161b2e', color: '#dfe3f5', padding: '6px 16px', borderRadius: 999, fontSize: 17 }}>Radix UI</div>
    </div>
  </div>
  <div style={{ display: 'flex', marginBottom: 14 }}>
    <div style={{ display: 'flex', width: 110, fontSize: 15, color: '#22d3ee', letterSpacing: 2, textTransform: 'uppercase', paddingTop: 7 }}>Backend</div>
    <div style={{ display: 'flex', flex: 1, flexWrap: 'wrap' }}>
      <div style={{ display: 'flex', background: '#161b2e', color: '#dfe3f5', padding: '6px 16px', borderRadius: 999, marginRight: 10, fontSize: 17 }}>Python</div>
      <div style={{ display: 'flex', background: '#161b2e', color: '#dfe3f5', padding: '6px 16px', borderRadius: 999, marginRight: 10, fontSize: 17 }}>FastAPI</div>
      <div style={{ display: 'flex', background: '#161b2e', color: '#dfe3f5', padding: '6px 16px', borderRadius: 999, marginRight: 10, fontSize: 17 }}>MongoDB</div>
      <div style={{ display: 'flex', background: '#161b2e', color: '#dfe3f5', padding: '6px 16px', borderRadius: 999, fontSize: 17 }}>JWT Auth</div>
    </div>
  </div>
  <div style={{ display: 'flex' }}>
    <div style={{ display: 'flex', width: 110, fontSize: 15, color: '#f472b6', letterSpacing: 2, textTransform: 'uppercase', paddingTop: 7 }}>AI & Tools</div>
    <div style={{ display: 'flex', flex: 1, flexWrap: 'wrap' }}>
      <div style={{ display: 'flex', background: '#161b2e', color: '#dfe3f5', padding: '6px 16px', borderRadius: 999, marginRight: 10, fontSize: 17 }}>LLM APIs</div>
      <div style={{ display: 'flex', background: '#161b2e', color: '#dfe3f5', padding: '6px 16px', borderRadius: 999, marginRight: 10, fontSize: 17 }}>Prompt Engineering</div>
      <div style={{ display: 'flex', background: '#161b2e', color: '#dfe3f5', padding: '6px 16px', borderRadius: 999, marginRight: 10, fontSize: 17 }}>Git & GitHub</div>
      <div style={{ display: 'flex', background: '#161b2e', color: '#dfe3f5', padding: '6px 16px', borderRadius: 999, fontSize: 17 }}>Cloudinary</div>
    </div>
  </div>
</div>
```

## Featured Project

```aura width=900 height=280 link="https://github.com/jayantpatel06/LifeOS"
<div style={{ display: 'flex', width: 900, height: 280, background: '#0b0f19', borderRadius: 22, padding: '30px 36px', border: '1px solid #232a40', position: 'relative', overflow: 'hidden' }}>
  <svg width="900" height="280" viewBox="0 0 900 280" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <radialGradient id="pGlow"><stop offset="0%" stopColor="#7c6cff" stopOpacity="0.45" /><stop offset="100%" stopColor="#7c6cff" stopOpacity="0" /></radialGradient>
    </defs>
    <ellipse cx="800" cy="40" rx="260" ry="160" fill="url(#pGlow)">
      <animate attributeName="opacity" values="0.5;1;0.5" dur="6s" repeatCount="indefinite" />
    </ellipse>
  </svg>
  <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
    <div style={{ display: 'flex', fontSize: 15, color: '#22d3ee', letterSpacing: 3, textTransform: 'uppercase' }}>Full-stack · Gamified productivity · PWA</div>
    <div style={{ display: 'flex', fontSize: 42, fontWeight: 700, color: '#ffffff', marginTop: 12 }}>LifeOS</div>
    <div style={{ display: 'flex', fontSize: 20, color: '#c9cde3', marginTop: 14, lineHeight: 1.45, maxWidth: 640 }}>Tasks, notes, budgets and a Pomodoro timer in one app, with XP, levels, streaks and a contribution-style activity graph to keep habits sticky.</div>
    <div style={{ display: 'flex', marginTop: 26 }}>
      <div style={{ display: 'flex', background: '#161b2e', color: '#a5b4fc', padding: '6px 14px', borderRadius: 999, marginRight: 10, fontSize: 16 }}>React</div>
      <div style={{ display: 'flex', background: '#161b2e', color: '#a5b4fc', padding: '6px 14px', borderRadius: 999, marginRight: 10, fontSize: 16 }}>FastAPI</div>
      <div style={{ display: 'flex', background: '#161b2e', color: '#a5b4fc', padding: '6px 14px', borderRadius: 999, marginRight: 10, fontSize: 16 }}>MongoDB</div>
      <div style={{ display: 'flex', background: '#161b2e', color: '#a5b4fc', padding: '6px 14px', borderRadius: 999, fontSize: 16 }}>Offline-ready PWA</div>
    </div>
  </div>
</div>
```

<p align="center"><a href="https://lifemanageros.vercel.app">Live demo</a> · <a href="https://github.com/jayantpatel06/LifeOS">Source code</a></p>

## Let's Connect

```aura width=150 height=46 link="https://linkedin.com/in/jayantpatel06" inline align=center
<div style={{ display: 'flex', width: 150, height: 46, alignItems: 'center', justifyContent: 'center', background: '#0b0f19', borderRadius: 23, color: '#e6e9f5', fontSize: 17, position: 'relative', overflow: 'hidden' }}>
  <svg width="150" height="46" viewBox="0 0 150 46" style={{ position: 'absolute', top: 0, left: 0 }}>
    <rect x="1" y="1" width="148" height="44" rx="22" fill="none" stroke="#0a66c2" strokeOpacity="0.3" strokeWidth="1.5" />
    <rect x="1" y="1" width="148" height="44" rx="22" fill="none" stroke="#0a66c2" strokeWidth="2" strokeDasharray="60 340">
      <animate attributeName="stroke-dashoffset" values="0;-400" dur="4s" repeatCount="indefinite" />
    </rect>
  </svg>
  LinkedIn
</div>
```
```aura width=150 height=46 link="https://leetcode.com/u/jayantpatel06" inline align=center
<div style={{ display: 'flex', width: 150, height: 46, alignItems: 'center', justifyContent: 'center', background: '#0b0f19', borderRadius: 23, color: '#e6e9f5', fontSize: 17, position: 'relative', overflow: 'hidden' }}>
  <svg width="150" height="46" viewBox="0 0 150 46" style={{ position: 'absolute', top: 0, left: 0 }}>
    <rect x="1" y="1" width="148" height="44" rx="22" fill="none" stroke="#ffa116" strokeOpacity="0.3" strokeWidth="1.5" />
    <rect x="1" y="1" width="148" height="44" rx="22" fill="none" stroke="#ffa116" strokeWidth="2" strokeDasharray="60 340">
      <animate attributeName="stroke-dashoffset" values="0;-400" dur="4s" repeatCount="indefinite" />
    </rect>
  </svg>
  LeetCode
</div>
```
```aura width=150 height=46 link="https://chatnexus.me" inline align=center
<div style={{ display: 'flex', width: 150, height: 46, alignItems: 'center', justifyContent: 'center', background: '#0b0f19', borderRadius: 23, color: '#e6e9f5', fontSize: 17, position: 'relative', overflow: 'hidden' }}>
  <svg width="150" height="46" viewBox="0 0 150 46" style={{ position: 'absolute', top: 0, left: 0 }}>
    <rect x="1" y="1" width="148" height="44" rx="22" fill="none" stroke="#7c6cff" strokeOpacity="0.3" strokeWidth="1.5" />
    <rect x="1" y="1" width="148" height="44" rx="22" fill="none" stroke="#7c6cff" strokeWidth="2" strokeDasharray="60 340">
      <animate attributeName="stroke-dashoffset" values="0;-400" dur="4s" repeatCount="indefinite" />
    </rect>
  </svg>
  Website
</div>
```
```aura width=150 height=46 link="https://instagram.com/_jayantpatel_" inline align=center
<div style={{ display: 'flex', width: 150, height: 46, alignItems: 'center', justifyContent: 'center', background: '#0b0f19', borderRadius: 23, color: '#e6e9f5', fontSize: 17, position: 'relative', overflow: 'hidden' }}>
  <svg width="150" height="46" viewBox="0 0 150 46" style={{ position: 'absolute', top: 0, left: 0 }}>
    <rect x="1" y="1" width="148" height="44" rx="22" fill="none" stroke="#e4405f" strokeOpacity="0.3" strokeWidth="1.5" />
    <rect x="1" y="1" width="148" height="44" rx="22" fill="none" stroke="#e4405f" strokeWidth="2" strokeDasharray="60 340">
      <animate attributeName="stroke-dashoffset" values="0;-400" dur="4s" repeatCount="indefinite" />
    </rect>
  </svg>
  Instagram
</div>
```

```aura width=900 height=90
<div style={{ display: 'flex', width: 900, height: 90, alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
  <svg width="900" height="90" viewBox="0 0 900 90" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <linearGradient id="wave" x1="0" x2="1" y1="0" y2="0"><stop offset="0%" stopColor="#7c6cff" stopOpacity="0" /><stop offset="50%" stopColor="#22d3ee" /><stop offset="100%" stopColor="#f472b6" stopOpacity="0" /></linearGradient>
    </defs>
    <path d="M0 55 Q 112 25 225 55 T 450 55 T 675 55 T 900 55" fill="none" stroke="url(#wave)" strokeWidth="3" strokeDasharray="14 10">
      <animate attributeName="stroke-dashoffset" values="0;-96" dur="3s" repeatCount="indefinite" />
    </path>
  </svg>
  <div style={{ display: 'flex', fontSize: 17, color: '#8b94b3', marginBottom: 46 }}>Code is never finished, just committed.</div>
</div>
```