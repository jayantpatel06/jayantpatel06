```aura width=780 height=280 inline align=center
<div style={{ display: 'flex', width: 780, height: 280, background: '#0b0f19', borderRadius: 28, position: 'relative', overflow: 'hidden', alignItems: 'center', padding: '0 54px' }}>
  <svg width="780" height="280" viewBox="0 0 780 280" style={{ position: 'absolute', top: 0, left: 0 }}>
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
    <ellipse cx="150" cy="68" rx="245" ry="165" fill="url(#gViolet)">
      <animateTransform attributeName="transform" type="translate" values="0 0; 110 45; -30 20; 0 0" dur="4.5s" repeatCount="indefinite" />
    </ellipse>
    <ellipse cx="720" cy="235" rx="235" ry="155" fill="url(#gCyan)">
      <animateTransform attributeName="transform" type="translate" values="0 0; -105 -45; 30 -15; 0 0" dur="5.2s" repeatCount="indefinite" />
    </ellipse>
    <ellipse cx="520" cy="30" rx="200" ry="115" fill="url(#gPink)">
      <animateTransform attributeName="transform" type="translate" values="0 0; 75 50; -45 20; 0 0" dur="5.8s" repeatCount="indefinite" />
    </ellipse>
    <circle cx="700" cy="145" r="78" fill="none" stroke="#7c6cff" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="12 10">
      <animateTransform attributeName="transform" type="rotate" values="0 700 145; 360 700 145" dur="14s" repeatCount="indefinite" />
    </circle>
    <circle cx="700" cy="145" r="52" fill="none" stroke="#22d3ee" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="8 8">
      <animateTransform attributeName="transform" type="rotate" values="360 700 145; 0 700 145" dur="10s" repeatCount="indefinite" />
    </circle>
    <circle cx="755" cy="65" r="2.8" fill="#fff"><animate attributeName="opacity" values="0.15;1;0.15" dur="1.8s" repeatCount="indefinite" /></circle>
    <circle cx="645" cy="130" r="2" fill="#22d3ee"><animate attributeName="opacity" values="1;0.15;1" dur="2.1s" repeatCount="indefinite" /></circle>
    <circle cx="570" cy="85" r="2.2" fill="#fff"><animate attributeName="opacity" values="0.15;1;0.15" dur="2.4s" repeatCount="indefinite" /></circle>
    <circle cx="785" cy="190" r="2.5" fill="#c4b5fd"><animate attributeName="opacity" values="1;0.2;1" dur="1.6s" repeatCount="indefinite" /></circle>
    <circle cx="615" cy="225" r="2" fill="#f472b6"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.2s" repeatCount="indefinite" /></circle>
    <rect x="1" y="1" width="778" height="278" rx="27" fill="none" stroke="#ffffff" strokeOpacity="0.12" />
    <rect x="1" y="1" width="778" height="278" rx="27" fill="none" stroke="url(#topShimmer)" strokeWidth="1.5" strokeDasharray="170 1940">
      <animate attributeName="stroke-dashoffset" values="0;-2110" dur="5s" repeatCount="indefinite" />
    </rect>
  </svg>
  <div style={{ display: 'flex', flexDirection: 'column' }}>
    <div style={{ display: 'flex', fontSize: 17, color: '#9aa4c7', letterSpacing: 4, textTransform: 'uppercase' }}>Hi, I'm</div>
    <div style={{ display: 'flex', fontSize: 62, fontWeight: 700, color: '#ffffff', marginTop: 6 }}>Jayant Patel</div>
    <div style={{ display: 'flex', fontSize: 24, color: '#c4b5fd', marginTop: 8 }}>AI-Native Full-Stack Developer</div>
    <div style={{ display: 'flex', fontSize: 17, color: '#8b94b3', marginTop: 14 }}>Building fast, real-time & AI-powered web apps  ·  India</div>
  </div>
</div>
```

<!-- -->

```aura width=420 height=230 inline align=center
<div style={{ display: 'flex', width: 420, height: 230, paddingRight: 14 }}>
  <div style={{ display: 'flex', flexDirection: 'column', width: 406, height: 230, background: '#0b0f19', borderRadius: 22, padding: '24px 26px', border: '1px solid #232a40', position: 'relative', overflow: 'hidden' }}>
    <svg width="406" height="230" viewBox="0 0 406 230" style={{ position: 'absolute', top: 0, left: 0 }}>
      <defs>
        <radialGradient id="aboutGlow"><stop offset="0%" stopColor="#7c6cff" stopOpacity="0.4" /><stop offset="100%" stopColor="#7c6cff" stopOpacity="0" /></radialGradient>
        <linearGradient id="aboutShim" x1="0" x2="1" y1="0" y2="0"><stop offset="0%" stopColor="#7c6cff" stopOpacity="0" /><stop offset="50%" stopColor="#7c6cff" stopOpacity="0.12" /><stop offset="100%" stopColor="#7c6cff" stopOpacity="0" /></linearGradient>
      </defs>
      <ellipse cx="375" cy="190" rx="170" ry="110" fill="url(#aboutGlow)">
        <animateTransform attributeName="transform" type="translate" values="0 0; -45 -25; 0 0" dur="4.8s" repeatCount="indefinite" />
      </ellipse>
      <rect x="0" y="0" width="155" height="230" fill="url(#aboutShim)">
        <animate attributeName="x" values="-155;406" dur="5.5s" repeatCount="indefinite" />
      </rect>
    </svg>
    <div style={{ display: 'flex', fontSize: 14, color: '#7c6cff', letterSpacing: 3, textTransform: 'uppercase' }}>About</div>
    <div style={{ display: 'flex', fontSize: 15, color: '#e6e9f5', marginTop: 12, lineHeight: 1.48 }}>I design and ship production-ready web applications, combining strong engineering fundamentals with modern AI tooling to move fast without compromising architecture.</div>
    <div style={{ display: 'flex', fontSize: 14, color: '#8b94b3', marginTop: 16 }}>Strong logic + modern AI = fast, reliable delivery.</div>
  </div>
</div>
```

```aura width=360 height=230 link="https://chatnexus.me" inline align=center
<div style={{ display: 'flex', flexDirection: 'column', width: 360, height: 230, background: '#0b0f19', borderRadius: 22, padding: '24px 26px', border: '1px solid #232a40', position: 'relative', overflow: 'hidden', justifyContent: 'space-between' }}>
  <svg width="360" height="230" viewBox="0 0 360 230" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <radialGradient id="pGlow1"><stop offset="0%" stopColor="#7c6cff" stopOpacity="0.5" /><stop offset="100%" stopColor="#7c6cff" stopOpacity="0" /></radialGradient>
      <radialGradient id="pGlow2"><stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" /><stop offset="100%" stopColor="#22d3ee" stopOpacity="0" /></radialGradient>
      <linearGradient id="pBorder" x1="0" x2="1" y1="0" y2="0"><stop offset="0%" stopColor="#7c6cff" stopOpacity="0" /><stop offset="50%" stopColor="#22d3ee" stopOpacity="0.75" /><stop offset="100%" stopColor="#7c6cff" stopOpacity="0" /></linearGradient>
    </defs>
    <ellipse cx="330" cy="40" rx="175" ry="115" fill="url(#pGlow1)">
      <animateTransform attributeName="transform" type="translate" values="0 0; -50 25; 0 0" dur="4.5s" repeatCount="indefinite" />
    </ellipse>
    <ellipse cx="260" cy="200" rx="160" ry="95" fill="url(#pGlow2)">
      <animateTransform attributeName="transform" type="translate" values="0 0; 45 -25; 0 0" dur="5.2s" repeatCount="indefinite" />
    </ellipse>
    <rect x="1" y="1" width="358" height="228" rx="21" fill="none" stroke="url(#pBorder)" strokeWidth="1.5" strokeDasharray="125 1050">
      <animate attributeName="stroke-dashoffset" values="0;-1175" dur="4.2s" repeatCount="indefinite" />
    </rect>
    <g transform="translate(130, 182) scale(0.75)">
      <path d="M5 12h14" fill="none" stroke="#22d3ee" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 6l6 6-6 6" fill="none" stroke="#22d3ee" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
  <div style={{ display: 'flex', flexDirection: 'column' }}>
    <div style={{ display: 'flex', fontSize: 14, color: '#22d3ee', letterSpacing: 3, textTransform: 'uppercase' }}>Featured Project</div>
    <div style={{ display: 'flex', fontSize: 32, fontWeight: 700, color: '#ffffff', marginTop: 10 }}>ChatNexus</div>
    <div style={{ display: 'flex', fontSize: 15, color: '#c9cde3', marginTop: 10, lineHeight: 1.45 }}>Real-time messaging platform with 1-on-1 DMs, community chatrooms & matchmaking.</div>
  </div>
  <div style={{ display: 'flex', alignItems: 'center', fontSize: 15, color: '#22d3ee', fontWeight: 500 }}>chatnexus.me</div>
</div>
```

<p align="center">
  <a href="https://git-wrapped.com/2026/jayantpatel06">
    <img src="https://git-wrapped.com/api/github/wrapped-card?username=jayantpatel06&theme=0" alt="@jayantpatel06's GitHub Wrapped 2026" width="780" />
  </a>
</p>

<!-- SOCIALS_START -->
```aura width=138 height=44 link="https://linkedin.com/in/jayantpatel06" inline align=center
<div style={{ display: 'flex', width: 138, height: 44, alignItems: 'center', justifyContent: 'center', background: '#000000', borderRadius: 22, position: 'relative', gap: 7 }}>
  <svg width="138" height="44" viewBox="0 0 138 44" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <linearGradient id="smb-grad-LinkedIn" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="30%" stopColor="#082032" />
        <stop offset="60%" stopColor="#7dd3fc" />
        <stop offset="80%" stopColor="#082032" />
        <stop offset="100%" stopColor="#0ea5e9" />
        <animateTransform attributeName="gradientTransform" type="rotate" from="0 0.5 0.5" to="360 0.5 0.5" dur="4s" repeatCount="indefinite" />
      </linearGradient>
    </defs>
    <rect x="1.25" y="1.25" width="135.5" height="41.5" rx="20.75" ry="20.75" fill="none" stroke="url(#smb-grad-LinkedIn)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="0.25" y="0.25" width="137.5" height="43.5" rx="21.75" ry="21.75" fill="none" stroke="#AAAAAA" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
  <img src="data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjMEE2NkMyIiB2aWV3Qm94PSIwIDAgMjQgMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiByeD0iNCIgZmlsbD0iIzBBNjZDMiIvPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik03LjUgMTlINC44di05aDIuN3Y5ek02LjE1IDguODVhMS41NyAxLjU3IDAgMSAxIDAtMy4xNCAxLjU3IDEuNTcgMCAwIDEgMCAzLjE0ek0xOS41IDE5aC0yLjd2LTQuNGMwLTEuMDUtLjAyLTIuNC0xLjQ2LTIuNC0xLjQ2IDAtMS42OSAxLjE0LTEuNjkgMi4zMlYxOUgxMXYtOWgyLjU5djEuMjNoLjA0Yy4zNi0uNjggMS4yNC0xLjQgMi41NS0xLjQgMi43MyAwIDMuMjMgMS44IDMuMjMgNC4xM1YxOXoiLz48L3N2Zz4=" width={18} height={18} />
  <span style={{ color: '#f5f5f5', fontSize: 14, fontWeight: 600 }}>LinkedIn</span>
</div>
```
```aura width=138 height=44 link="https://leetcode.com/u/jayantpatel06" inline align=center
<div style={{ display: 'flex', width: 138, height: 44, alignItems: 'center', justifyContent: 'center', background: '#000000', borderRadius: 22, position: 'relative', gap: 7 }}>
  <svg width="138" height="44" viewBox="0 0 138 44" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <linearGradient id="smb-grad-LeetCode" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffa116" />
        <stop offset="30%" stopColor="#2a1903" />
        <stop offset="60%" stopColor="#fcd34d" />
        <stop offset="80%" stopColor="#2a1903" />
        <stop offset="100%" stopColor="#f59e0b" />
        <animateTransform attributeName="gradientTransform" type="rotate" from="0 0.5 0.5" to="360 0.5 0.5" dur="4s" begin="0.5s" repeatCount="indefinite" />
      </linearGradient>
    </defs>
    <rect x="1.25" y="1.25" width="135.5" height="41.5" rx="20.75" ry="20.75" fill="none" stroke="url(#smb-grad-LeetCode)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="0.25" y="0.25" width="137.5" height="43.5" rx="21.75" ry="21.75" fill="none" stroke="#AAAAAA" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
  <img src="data:image/svg+xml;base64,PHN2ZyBmaWxsPSJub25lIiB2aWV3Qm94PSIwIDAgMjQgMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEzLjQ4MyAwYTEuMzc0IDEuMzc0IDAgMCAwLS45NjEuNDM4TDcuMTE2IDYuMjI2bC0zLjg1NCA0LjEyNmE1LjI2NiA1LjI2NiAwIDAgMC0xLjIwOSAyLjEwNCA1LjM1IDUuMzUgMCAwIDAtLjEyNS41MTMgNS41MjcgNS41MjcgMCAwIDAgLjA2MiAyLjM2MiA1LjgzIDUuODMgMCAwIDAgLjM0OSAxLjAxNyA1LjkzOCA1LjkzOCAwIDAgMCAxLjI3MSAxLjgxOGw0LjI3NyA0LjE5My4wMzkuMDM4YzIuMjQ4IDIuMTY1IDUuODUyIDIuMTMzIDguMDYzLS4wNzRsMi4zOTYtMi4zOTJjLjU0LS41NC41NC0xLjQxNC4wMDMtMS45NTVhMS4zNzggMS4zNzggMCAwIDAtMS45NTEtLjAwM2wtMi4zOTYgMi4zOTJhMy4wMjEgMy4wMjEgMCAwIDEtNC4yMDUuMDM4bC0uMDItLjAxOS00LjI3Ni00LjE5M2MtLjY1Mi0uNjQtLjk3Mi0xLjQ2OS0uOTQ4LTIuMjYzYTIuNjggMi42OCAwIDAgMSAuMDY2LS41MjMgMi41NDUgMi41NDUgMCAwIDEgLjYxOS0xLjE2NEw5LjEzIDguMTE0YzEuMDU4LTEuMTM0IDMuMjA0LTEuMjcgNC40My0uMjc4bDMuNTAxIDIuODMxYy41OTMuNDggMS40NjEuMzg3IDEuOTQtLjIwN2ExLjM4NCAxLjM4NCAwIDAgMC0uMjA3LTEuOTQzbC0zLjUtMi44MzFjLS44LS42NDctMS43NjYtMS4wNDUtMi43NzQtMS4yMDJsMi4wMTUtMi4xNThBMS4zODQgMS4zODQgMCAwIDAgMTMuNDgzIDB6bS0yLjg2NiAxMi44MTVhMS4zOCAxLjM4IDAgMCAwLTEuMzggMS4zODIgMS4zOCAxLjM4IDAgMCAwIDEuMzggMS4zODJIMjAuNzlhMS4zOCAxLjM4IDAgMCAwIDEuMzgtMS4zODIgMS4zOCAxLjM4IDAgMCAwLTEuMzgtMS4zODJ6IiBmaWxsPSIjRkZBMTE2Ii8+PC9zdmc+" width={18} height={18} />
  <span style={{ color: '#f5f5f5', fontSize: 14, fontWeight: 600 }}>LeetCode</span>
</div>
```
```aura width=138 height=44 link="https://chatnexus.me" inline align=center
<div style={{ display: 'flex', width: 138, height: 44, alignItems: 'center', justifyContent: 'center', background: '#000000', borderRadius: 22, position: 'relative', gap: 7 }}>
  <svg width="138" height="44" viewBox="0 0 138 44" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <linearGradient id="smb-grad-ChatNexus" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#7c6cff" />
        <stop offset="30%" stopColor="#1b1442" />
        <stop offset="60%" stopColor="#22d3ee" />
        <stop offset="80%" stopColor="#1b1442" />
        <stop offset="100%" stopColor="#a78bfa" />
        <animateTransform attributeName="gradientTransform" type="rotate" from="0 0.5 0.5" to="360 0.5 0.5" dur="4s" begin="1s" repeatCount="indefinite" />
      </linearGradient>
    </defs>
    <rect x="1.25" y="1.25" width="135.5" height="41.5" rx="20.75" ry="20.75" fill="none" stroke="url(#smb-grad-ChatNexus)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="0.25" y="0.25" width="137.5" height="43.5" rx="21.75" ry="21.75" fill="none" stroke="#AAAAAA" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
  <img src="data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEyIDJDNi40NzcgMiAyIDYuMDMgMiAxMWMwIDIuMjEuODggNC4yNCAyLjM0IDUuODJMMyAyMWw0LjQ5LTEuNDhDOC44NyAyMC4xNSAxMC40IDIwLjUgMTIgMjAuNWM1LjUyMyAwIDEwLTQuMDMgMTAtOS41UzE3LjUyMyAyIDEyIDJ6IiBmaWxsPSIjN2M2Y2ZmIi8+PGNpcmNsZSBjeD0iOC41IiBjeT0iMTEiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTEiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIvPjxjaXJjbGUgY3g9IjE1LjUiIGN5PSIxMSIgcj0iMS40IiBmaWxsPSIjZmZmZmZmIi8+PC9zdmc+" width={18} height={18} />
  <span style={{ color: '#f5f5f5', fontSize: 14, fontWeight: 600 }}>ChatNexus</span>
</div>
```
```aura width=138 height=44 link="https://instagram.com/_jayantpatel_" inline align=center
<div style={{ display: 'flex', width: 138, height: 44, alignItems: 'center', justifyContent: 'center', background: '#000000', borderRadius: 22, position: 'relative', gap: 7 }}>
  <svg width="138" height="44" viewBox="0 0 138 44" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <linearGradient id="smb-grad-Instagram" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f472b6" />
        <stop offset="30%" stopColor="#2e0a16" />
        <stop offset="60%" stopColor="#fb7185" />
        <stop offset="80%" stopColor="#2e0a16" />
        <stop offset="100%" stopColor="#e4405f" />
        <animateTransform attributeName="gradientTransform" type="rotate" from="0 0.5 0.5" to="360 0.5 0.5" dur="4s" begin="1.5s" repeatCount="indefinite" />
      </linearGradient>
    </defs>
    <rect x="1.25" y="1.25" width="135.5" height="41.5" rx="20.75" ry="20.75" fill="none" stroke="url(#smb-grad-Instagram)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="0.25" y="0.25" width="137.5" height="43.5" rx="21.75" ry="21.75" fill="none" stroke="#AAAAAA" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
  <img src="data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJpZ0ciIHgxPSIwIiB5MT0iMjQiIHgyPSIyNCIgeTI9IjAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmVkYTc1Ii8+PHN0b3Agb2Zmc2V0PSI0MCUiIHN0b3AtY29sb3I9IiNmYTdlMWUiLz48c3RvcCBvZmZzZXQ9IjcwJSIgc3RvcC1jb2xvcj0iI2Q2Mjk3NiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzk2MmZiZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgcng9IjYiIGZpbGw9InVybCgjaWdHKSIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjQuMiIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjIiIGZpbGw9Im5vbmUiLz48Y2lyY2xlIGN4PSIxNy4yIiBjeT0iNi44IiByPSIxLjMiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=" width={18} height={18} />
  <span style={{ color: '#f5f5f5', fontSize: 14, fontWeight: 600 }}>Instagram</span>
</div>
```
<!-- SOCIALS_END -->

<!-- MOBILE_ICONS_START -->
```aura width=44 height=44 inline align=center
<div style={{ display: 'flex', width: 44, height: 44, alignItems: 'center', justifyContent: 'center', background: '#000000', borderRadius: 22, position: 'relative' }}>
  <svg width="44" height="44" viewBox="0 0 44 44" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <linearGradient id="smb-m-LinkedIn" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="30%" stopColor="#082032" />
        <stop offset="60%" stopColor="#7dd3fc" />
        <stop offset="80%" stopColor="#082032" />
        <stop offset="100%" stopColor="#0ea5e9" />
        <animateTransform attributeName="gradientTransform" type="rotate" from="0 0.5 0.5" to="360 0.5 0.5" dur="4s" repeatCount="indefinite" />
      </linearGradient>
    </defs>
    <rect x="1.25" y="1.25" width="41.5" height="41.5" rx="20.75" ry="20.75" fill="none" stroke="url(#smb-m-LinkedIn)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="0.25" y="0.25" width="43.5" height="43.5" rx="21.75" ry="21.75" fill="none" stroke="#AAAAAA" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
  <img src="data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjMEE2NkMyIiB2aWV3Qm94PSIwIDAgMjQgMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiByeD0iNCIgZmlsbD0iIzBBNjZDMiIvPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik03LjUgMTlINC44di05aDIuN3Y5ek02LjE1IDguODVhMS41NyAxLjU3IDAgMSAxIDAtMy4xNCAxLjU3IDEuNTcgMCAwIDEgMCAzLjE0ek0xOS41IDE5aC0yLjd2LTQuNGMwLTEuMDUtLjAyLTIuNC0xLjQ2LTIuNC0xLjQ2IDAtMS42OSAxLjE0LTEuNjkgMi4zMlYxOUgxMXYtOWgyLjU5djEuMjNoLjA0Yy4zNi0uNjggMS4yNC0xLjQgMi41NS0xLjQgMi43MyAwIDMuMjMgMS44IDMuMjMgNC4xM1YxOXoiLz48L3N2Zz4=" width={20} height={20} />
</div>
```
```aura width=44 height=44 inline align=center
<div style={{ display: 'flex', width: 44, height: 44, alignItems: 'center', justifyContent: 'center', background: '#000000', borderRadius: 22, position: 'relative' }}>
  <svg width="44" height="44" viewBox="0 0 44 44" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <linearGradient id="smb-m-LeetCode" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffa116" />
        <stop offset="30%" stopColor="#2a1903" />
        <stop offset="60%" stopColor="#fcd34d" />
        <stop offset="80%" stopColor="#2a1903" />
        <stop offset="100%" stopColor="#f59e0b" />
        <animateTransform attributeName="gradientTransform" type="rotate" from="0 0.5 0.5" to="360 0.5 0.5" dur="4s" begin="0.5s" repeatCount="indefinite" />
      </linearGradient>
    </defs>
    <rect x="1.25" y="1.25" width="41.5" height="41.5" rx="20.75" ry="20.75" fill="none" stroke="url(#smb-m-LeetCode)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="0.25" y="0.25" width="43.5" height="43.5" rx="21.75" ry="21.75" fill="none" stroke="#AAAAAA" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
  <img src="data:image/svg+xml;base64,PHN2ZyBmaWxsPSJub25lIiB2aWV3Qm94PSIwIDAgMjQgMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEzLjQ4MyAwYTEuMzc0IDEuMzc0IDAgMCAwLS45NjEuNDM4TDcuMTE2IDYuMjI2bC0zLjg1NCA0LjEyNmE1LjI2NiA1LjI2NiAwIDAgMC0xLjIwOSAyLjEwNCA1LjM1IDUuMzUgMCAwIDAtLjEyNS41MTMgNS41MjcgNS41MjcgMCAwIDAgLjA2MiAyLjM2MiA1LjgzIDUuODMgMCAwIDAgLjM0OSAxLjAxNyA1LjkzOCA1LjkzOCAwIDAgMCAxLjI3MSAxLjgxOGw0LjI3NyA0LjE5My4wMzkuMDM4YzIuMjQ4IDIuMTY1IDUuODUyIDIuMTMzIDguMDYzLS4wNzRsMi4zOTYtMi4zOTJjLjU0LS41NC41NC0xLjQxNC4wMDMtMS45NTVhMS4zNzggMS4zNzggMCAwIDAtMS45NTEtLjAwM2wtMi4zOTYgMi4zOTJhMy4wMjEgMy4wMjEgMCAwIDEtNC4yMDUuMDM4bC0uMDItLjAxOS00LjI3Ni00LjE5M2MtLjY1Mi0uNjQtLjk3Mi0xLjQ2OS0uOTQ4LTIuMjYzYTIuNjggMi42OCAwIDAgMSAuMDY2LS41MjMgMi41NDUgMi41NDUgMCAwIDEgLjYxOS0xLjE2NEw5LjEzIDguMTE0YzEuMDU4LTEuMTM0IDMuMjA0LTEuMjcgNC40My0uMjc4bDMuNTAxIDIuODMxYy41OTMuNDggMS40NjEuMzg3IDEuOTQtLjIwN2ExLjM4NCAxLjM4NCAwIDAgMC0uMjA3LTEuOTQzbC0zLjUtMi44MzFjLS44LS42NDctMS43NjYtMS4wNDUtMi43NzQtMS4yMDJsMi4wMTUtMi4xNThBMS4zODQgMS4zODQgMCAwIDAgMTMuNDgzIDB6bS0yLjg2NiAxMi44MTVhMS4zOCAxLjM4IDAgMCAwLTEuMzggMS4zODIgMS4zOCAxLjM4IDAgMCAwIDEuMzggMS4zODJIMjAuNzlhMS4zOCAxLjM4IDAgMCAwIDEuMzgtMS4zODIgMS4zOCAxLjM4IDAgMCAwLTEuMzgtMS4zODJ6IiBmaWxsPSIjRkZBMTE2Ii8+PC9zdmc+" width={20} height={20} />
</div>
```
```aura width=44 height=44 inline align=center
<div style={{ display: 'flex', width: 44, height: 44, alignItems: 'center', justifyContent: 'center', background: '#000000', borderRadius: 22, position: 'relative' }}>
  <svg width="44" height="44" viewBox="0 0 44 44" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <linearGradient id="smb-m-ChatNexus" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#7c6cff" />
        <stop offset="30%" stopColor="#1b1442" />
        <stop offset="60%" stopColor="#22d3ee" />
        <stop offset="80%" stopColor="#1b1442" />
        <stop offset="100%" stopColor="#a78bfa" />
        <animateTransform attributeName="gradientTransform" type="rotate" from="0 0.5 0.5" to="360 0.5 0.5" dur="4s" begin="1s" repeatCount="indefinite" />
      </linearGradient>
    </defs>
    <rect x="1.25" y="1.25" width="41.5" height="41.5" rx="20.75" ry="20.75" fill="none" stroke="url(#smb-m-ChatNexus)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="0.25" y="0.25" width="43.5" height="43.5" rx="21.75" ry="21.75" fill="none" stroke="#AAAAAA" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
  <img src="data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEyIDJDNi40NzcgMiAyIDYuMDMgMiAxMWMwIDIuMjEuODggNC4yNCAyLjM0IDUuODJMMyAyMWw0LjQ5LTEuNDhDOC44NyAyMC4xNSAxMC40IDIwLjUgMTIgMjAuNWM1LjUyMyAwIDEwLTQuMDMgMTAtOS41UzE3LjUyMyAyIDEyIDJ6IiBmaWxsPSIjN2M2Y2ZmIi8+PGNpcmNsZSBjeD0iOC41IiBjeT0iMTEiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTEiIHI9IjEuNCIgZmlsbD0iI2ZmZmZmZiIvPjxjaXJjbGUgY3g9IjE1LjUiIGN5PSIxMSIgcj0iMS40IiBmaWxsPSIjZmZmZmZmIi8+PC9zdmc+" width={20} height={20} />
</div>
```
```aura width=44 height=44 inline align=center
<div style={{ display: 'flex', width: 44, height: 44, alignItems: 'center', justifyContent: 'center', background: '#000000', borderRadius: 22, position: 'relative' }}>
  <svg width="44" height="44" viewBox="0 0 44 44" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <linearGradient id="smb-m-Instagram" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f472b6" />
        <stop offset="30%" stopColor="#2e0a16" />
        <stop offset="60%" stopColor="#fb7185" />
        <stop offset="80%" stopColor="#2e0a16" />
        <stop offset="100%" stopColor="#e4405f" />
        <animateTransform attributeName="gradientTransform" type="rotate" from="0 0.5 0.5" to="360 0.5 0.5" dur="4s" begin="1.5s" repeatCount="indefinite" />
      </linearGradient>
    </defs>
    <rect x="1.25" y="1.25" width="41.5" height="41.5" rx="20.75" ry="20.75" fill="none" stroke="url(#smb-m-Instagram)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="0.25" y="0.25" width="43.5" height="43.5" rx="21.75" ry="21.75" fill="none" stroke="#AAAAAA" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
  <img src="data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJpZ0ciIHgxPSIwIiB5MT0iMjQiIHgyPSIyNCIgeTI9IjAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZmVkYTc1Ii8+PHN0b3Agb2Zmc2V0PSI0MCUiIHN0b3AtY29sb3I9IiNmYTdlMWUiLz48c3RvcCBvZmZzZXQ9IjcwJSIgc3RvcC1jb2xvcj0iI2Q2Mjk3NiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzk2MmZiZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHg9IjIiIHk9IjIiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgcng9IjYiIGZpbGw9InVybCgjaWdHKSIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjQuMiIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjIiIGZpbGw9Im5vbmUiLz48Y2lyY2xlIGN4PSIxNy4yIiBjeT0iNi44IiByPSIxLjMiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=" width={20} height={20} />
</div>
```
<!-- MOBILE_ICONS_END -->

<!-- -->

```aura width=780 height=90 inline align=center
<div style={{ display: 'flex', width: 780, height: 90, alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
  <svg width="780" height="90" viewBox="0 0 780 90" style={{ position: 'absolute', top: 0, left: 0 }}>
    <defs>
      <linearGradient id="wave" x1="0" x2="1" y1="0" y2="0"><stop offset="0%" stopColor="#7c6cff" stopOpacity="0" /><stop offset="50%" stopColor="#22d3ee" /><stop offset="100%" stopColor="#f472b6" stopOpacity="0" /></linearGradient>
    </defs>
    <path d="M0 55 Q 98 25 195 55 T 390 55 T 585 55 T 780 55" fill="none" stroke="url(#wave)" strokeWidth="3" strokeDasharray="14 10">
      <animate attributeName="stroke-dashoffset" values="0;-96" dur="2s" repeatCount="indefinite" />
    </path>
  </svg>
  <div style={{ display: 'flex', fontSize: 17, color: '#8b94b3', marginBottom: 46 }}></div>
</div>
```
