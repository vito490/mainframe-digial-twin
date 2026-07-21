import { useState } from 'react'
import styles from './MainframeModel.module.css'

/*
  IBM z17 — SVG isometrico fedele al design reale
  Vista 3/4: faccia frontale (sinistra) + fiancata destra
  Caratteristiche chiave:
  - 4 pannelli con design a diamante/triangolo geometrico
  - Striscia LED blu/colorata verticale tra i pannelli
  - Logo IBM top-right + "Z" sul primo pannello
  - Fiancata con griglie verticali di ventilazione
  - Rotelle in basso
*/

const SLOTS = [
  { key: 'msu',     label: 'MSU / Consumi' },
  { key: 'engines', label: 'Motori' },
  { key: 'lpars',   label: 'LPAR' },
  { key: 'power',   label: 'Potenza' },
]

// Coordinate isometriche canvas 280×380
// Il cabinet è verticale alto: front W=170, H=330, side W=60
const F = {
  x1: 28, y1: 30,   // front top-left
  x2: 198, y2: 30,  // front top-right
  x3: 198, y3: 360, // front bottom-right
  x4: 28, y4: 360,  // front bottom-left
}
// Fiancata destra
const S = {
  x1: 198, y1: 30,
  x2: 258, y2: 2,
  x3: 258, y3: 332,
  x4: 198, y4: 360,
}
// Top
const T = {
  x1: 28,  y1: 30,  // front top-left  (= F.x1, F.y1)
  x2: 198, y2: 30,  // front top-right (= F.x2, F.y2)
  x3: 258, y3: 2,   // back top-right  (= S.x2, S.y2)
  x4: 88,  y4: 2,   // back top-left   (= x1+60, y1-28)
}

function pts(...coords) {
  const pairs = []
  for (let i = 0; i < coords.length; i += 2) pairs.push(`${coords[i]},${coords[i+1]}`)
  return pairs.join(' ')
}

// I 4 pannelli front occupano quasi tutta la faccia, separati da gap sottili
const GAP = 5
const PANEL_TOP = F.y1 + 28      // sotto il branding strip
const PANEL_BOT = F.y3 - 20      // sopra le rotelle
const PANEL_H = (PANEL_BOT - PANEL_TOP - GAP * 3) / 4
const PX1 = F.x1 + 4
const PX2 = F.x2 - 4

// Calcola y1 del pannello i (0-3)
function panelY(i) { return PANEL_TOP + i * (PANEL_H + GAP) }

// Centro X della striscia LED (vicino al bordo destro dei pannelli)
const LED_X = PX2 - 14

export default function MainframeModel({ site, activeSlot, onSlotClick, dimmed }) {
  const [hover, setHover] = useState(null)
  const accent    = site.accent   // blu IBM o viola DR
  const isOnline  = site.status === 'online'
  const ledColor  = isOnline ? accent : '#f59e0b'

  return (
    <div className={`${styles.scene} ${dimmed ? styles.dimmed : ''}`}>
      <svg width="280" height="410" viewBox="0 0 280 410" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Gradiente frontale: nero quasi piatto con leggero highlight sinistro */}
          <linearGradient id={`gf-${site.id}`} x1={F.x1} y1="0" x2={F.x2} y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#2a2d35" />
            <stop offset="18%"  stopColor="#1e2028" />
            <stop offset="100%" stopColor="#16181f" />
          </linearGradient>

          {/* Gradiente fiancata: più scuro */}
          <linearGradient id={`gs-${site.id}`} x1={S.x1} y1="0" x2={S.x2} y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#111318" />
            <stop offset="100%" stopColor="#0c0e12" />
          </linearGradient>

          {/* Gradiente top */}
          <linearGradient id={`gt-${site.id}`} x1="0" y1={T.y1} x2="0" y2={T.y4} gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#2e3240" />
            <stop offset="100%" stopColor="#1a1d26" />
          </linearGradient>

          {/* Pannello: sfondo scuro con highlight angolare */}
          <linearGradient id={`gp-${site.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="#252830" />
            <stop offset="100%" stopColor="#14161c" />
          </linearGradient>

          {/* Pannello hover */}
          <linearGradient id={`gph-${site.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="#2e3240" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#1a1d26" stopOpacity="0.9" />
          </linearGradient>

          {/* Triangolo bianco (riflessione) */}
          <linearGradient id={`gw-${site.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#d0d4e0" />
            <stop offset="100%" stopColor="#7080a0" />
          </linearGradient>

          {/* Triangolo scuro */}
          <linearGradient id={`gd-${site.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="#0a0b10" />
            <stop offset="100%" stopColor="#1a1c24" />
          </linearGradient>

          {/* Glow LED */}
          <filter id={`glow-${site.id}`} x="-80%" y="-20%" width="260%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>

          {/* Drop shadow cabinet */}
          <filter id={`shadow-${site.id}`} x="-5%" y="-2%" width="120%" height="110%">
            <feDropShadow dx="4" dy="6" stdDeviation="8" floodColor="#000" floodOpacity="0.5"/>
          </filter>
        </defs>

        {/* ══ TOP ══ */}
        <polygon
          points={pts(T.x1,T.y1, T.x2,T.y2, T.x3,T.y3, T.x4,T.y4)}
          fill={`url(#gt-${site.id})`}
          stroke="#0a0b10" strokeWidth="1"
        />
        {/* Bordo superiore del top */}
        <line x1={T.x1} y1={T.y1} x2={T.x2} y2={T.y2} stroke="#3a3f50" strokeWidth="1.2"/>
        <line x1={T.x2} y1={T.y2} x2={T.x3} y2={T.y3} stroke="#22252e" strokeWidth="1"/>

        {/* ══ FIANCATA DESTRA ══ */}
        <polygon
          points={pts(S.x1,S.y1, S.x2,S.y2, S.x3,S.y3, S.x4,S.y4)}
          fill={`url(#gs-${site.id})`}
          stroke="#0a0b10" strokeWidth="1"
        />
        {/* Griglie ventilazione verticali sulla fiancata */}
        {Array.from({ length: 14 }, (_, i) => {
          const t = (i + 0.5) / 14
          const sx = S.x1 + (S.x2 - S.x1) * t + 2
          const sy1 = S.y1 + (S.y2 - S.y1) * t + 55
          const sy2 = S.y4 + (S.y3 - S.y4) * t - 22
          return (
            <line key={i} x1={sx} y1={sy1} x2={sx + 1} y2={sy2}
              stroke="#1e2230" strokeWidth="2.5" strokeLinecap="round"/>
          )
        })}
        {/* IBM watermark fiancata */}
        <text
          x={S.x1 + (S.x2 - S.x1) * 0.5 + 2}
          y={S.y1 + (S.y4 - S.y1) * 0.5 + 4}
          fontSize="9" fontWeight="800" fill="#1a1e28"
          fontFamily="Arial, sans-serif" letterSpacing="3"
          textAnchor="middle" transform={`rotate(90, ${S.x1 + (S.x2-S.x1)*0.5+2}, ${S.y1+(S.y4-S.y1)*0.5+4})`}
        >IBM</text>

        {/* ══ CORPO FRONTALE ══ */}
        <polygon
          points={pts(F.x1,F.y1, F.x2,F.y2, F.x3,F.y3, F.x4,F.y4)}
          fill={`url(#gf-${site.id})`}
          stroke="#0a0b10" strokeWidth="1.2"
          filter={`url(#shadow-${site.id})`}
        />

        {/* ── Branding strip in alto ── */}
        <rect x={PX1} y={F.y1 + 4} width={PX2 - PX1} height={20} rx="2"
          fill="#111318" stroke="#1e222c" strokeWidth="0.8"/>
        {/* IBM logo */}
        <text x={PX2 - 8} y={F.y1 + 17} fontSize="8" fontWeight="900"
          fill="#c8ccd8" fontFamily="Arial, sans-serif" letterSpacing="1.5" textAnchor="end">IBM</text>
        {/* "Z" logo sul primo pannello (come in foto) */}
        <text x={PX1 + 10} y={panelY(0) + 22} fontSize="18" fontWeight="900"
          fill="#2a2e3a" fontFamily="Arial Black, sans-serif" letterSpacing="-1">Z</text>

        {/* ══ I 4 PANNELLI con design a diamante ══ */}
        {SLOTS.map((slot, i) => {
          const py = panelY(i)
          const ph = PANEL_H
          const pw = PX2 - PX1
          const cx = PX1 + pw / 2   // centro X pannello
          const cy = py + ph / 2    // centro Y pannello
          const isActive = activeSlot === slot.key
          const isHover  = hover === slot.key

          // Dimensione diamante: circa 55% larghezza pannello
          const dx = pw * 0.44
          const dy = ph * 0.42

          // I 4 punti del diamante (a croce)
          const dTop   = [cx,      cy - dy]
          const dRight = [cx + dx, cy]
          const dBot   = [cx,      cy + dy]
          const dLeft  = [cx - dx, cy]

          // La striscia LED è sul bordo destro del diamante (tra dTop e dRight)
          // Triangolo in basso-sinistra = scuro (ombra)
          // Triangolo in alto = bianco/silver (riflessione)
          // Triangolo in basso-destra = scuro intermedio

          return (
            <g key={slot.key}>
              {/* Sfondo pannello */}
              <rect
                x={PX1} y={py} width={pw} height={ph} rx="3"
                fill={isActive ? '#1e2230' : isHover ? '#1c1f28' : `url(#gp-${site.id})`}
                stroke={isActive ? accent : '#0f1116'}
                strokeWidth={isActive ? 1.5 : 1}
              />

              {/* ── Diamante geometrico ── */}
              {/* Triangolo top (silver/bianco — riflessione) */}
              <polygon
                points={pts(...dTop, ...dRight, ...dLeft)}
                fill={`url(#gw-${site.id})`}
                opacity={isHover || isActive ? 0.85 : 0.7}
              />
              {/* Triangolo bottom-left (scuro — ombra profonda) */}
              <polygon
                points={pts(...dLeft, ...dBot, cx, cy)}
                fill={`url(#gd-${site.id})`}
              />
              {/* Triangolo bottom-right (grigio medio) */}
              <polygon
                points={pts(...dRight, ...dBot, cx, cy)}
                fill="#1c2030"
              />
              {/* Striscia LED verticale — attraversa il diamante (dTop → dRight) */}
              <line
                x1={LED_X} y1={py + 4}
                x2={LED_X} y2={py + ph - 4}
                stroke={ledColor}
                strokeWidth="3"
                strokeLinecap="round"
                opacity={isOnline ? 0.9 : 0.5}
                filter={`url(#glow-${site.id})`}
              />
              {/* Riflesso LED (più sottile, sfumato) */}
              <line
                x1={LED_X} y1={py + 4}
                x2={LED_X} y2={py + ph - 4}
                stroke="#ffffff"
                strokeWidth="0.8"
                strokeLinecap="round"
                opacity="0.15"
              />

              {/* ── Handle laterale (solo primo e terzo pannello, come in foto) ── */}
              {(i === 0 || i === 2) && (
                <rect
                  x={PX2 + 2} y={py + ph * 0.3}
                  width={5} height={ph * 0.4}
                  rx="2" fill="#1a1d26" stroke="#2a2e3c" strokeWidth="0.8"
                />
              )}

              {/* ── Zona cliccabile ── */}
              <rect
                x={PX1} y={py} width={pw} height={ph} rx="3"
                fill="transparent" stroke="transparent"
                style={{ cursor: 'pointer' }}
                onClick={() => onSlotClick(slot.key)}
                onMouseEnter={() => setHover(slot.key)}
                onMouseLeave={() => setHover(null)}
              />

              {/* ── Label on hover/active ── */}
              {(isHover || isActive) && (
                <g style={{ pointerEvents: 'none' }}>
                  <rect
                    x={PX1 + 6} y={py + ph - 18} width={pw - 12} height={13}
                    rx="2" fill={accent} opacity="0.92"
                  />
                  <text
                    x={PX1 + pw / 2} y={py + ph - 8}
                    fontSize="7" fontWeight="700" fill="white"
                    fontFamily="sans-serif" letterSpacing="0.5"
                    textAnchor="middle"
                  >
                    {slot.label.toUpperCase()}
                  </text>
                </g>
              )}
            </g>
          )
        })}

        {/* ── Striscia verticale continua LED tra pannelli (gap) ── */}
        {[0,1,2,3].map(i => (
          <line key={i}
            x1={LED_X} y1={panelY(i) + PANEL_H}
            x2={LED_X} y2={panelY(i) + PANEL_H + GAP}
            stroke={ledColor}
            strokeWidth="2.5"
            opacity={isOnline ? 0.6 : 0.3}
          />
        ))}

        {/* ── Rotelle in basso ── */}
        {[PX1 + 16, PX1 + 50, PX2 - 50, PX2 - 16].map((wx, i) => (
          <g key={i}>
            <ellipse cx={wx} cy={F.y3 + 9} rx="7" ry="6"
              fill="#0d0f14" stroke="#22252e" strokeWidth="1"/>
            <ellipse cx={wx} cy={F.y3 + 9} rx="3" ry="2.5"
              fill="#1a1c24"/>
          </g>
        ))}

        {/* Piede fiancata */}
        <ellipse cx={S.x2 - 12} cy={S.y3 + 14} rx="6" ry="5"
          fill="#0d0f14" stroke="#22252e" strokeWidth="1"/>

        {/* ── Bordo frontale accent (sottilissimo) ── */}
        <line x1={F.x1} y1={F.y1} x2={F.x1} y2={F.y3}
          stroke={accent} strokeWidth="1.5" opacity="0.25"/>

      </svg>

      <div className={styles.label}>
        <div className={styles.labelCity}>{site.city}</div>
        <div className={styles.labelRole}>{site.role}</div>
        <div className={styles.labelModel}>{site.model}</div>
      </div>
    </div>
  )
}
