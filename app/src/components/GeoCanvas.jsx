import styles from './GeoCanvas.module.css'
import MainframeModel from './MainframeModel'

/*
  GeoCanvas — sfondo geografico stilizzato con sagoma Italia
  Milano è posizionata in alto (nord), Roma al centro-sud.
  I cabinet sono sovrapposti ai pin.
  La linea GDPS collega i due siti.
*/

// Sagoma Italia semplificata — path SVG (coordinate normalizzate 0-1 su canvas 560×700)
// Disegnata a mano basandosi sulla silhouette reale della penisola
const ITALY_PATH = `
  M 245 28
  C 250 25 270 22 290 28
  C 310 34 330 30 345 38
  C 360 46 368 55 372 68
  C 376 80 370 90 360 95
  C 375 100 390 108 398 122
  C 406 136 402 152 395 162
  C 388 172 376 178 365 182
  C 372 194 378 210 374 224
  C 370 238 358 248 348 255
  C 338 262 325 265 318 274
  C 311 283 312 296 308 308
  C 304 320 295 330 288 340
  C 281 350 272 358 268 370
  C 264 382 265 396 260 408
  C 255 420 245 430 240 442
  C 248 448 260 452 265 462
  C 270 472 268 485 262 494
  C 256 503 245 508 238 516
  C 242 524 250 530 252 540
  C 254 550 248 560 240 565
  C 232 570 220 568 215 560
  C 208 550 210 538 205 528
  C 200 518 192 510 188 500
  C 184 490 184 478 180 468
  C 176 458 168 450 165 440
  C 162 430 163 418 158 408
  C 154 400 146 394 142 386
  C 138 378 136 368 132 360
  C 128 350 122 342 118 332
  C 114 322 112 310 108 300
  C 104 290 98 282 95 272
  C 92 262 92 250 88 240
  C 84 230 76 222 73 212
  C 70 202 70 190 68 180
  C 66 170 60 162 58 152
  C 56 142 57 130 60 120
  C 63 110 70 103 78 97
  C 86 91 96 88 105 82
  C 100 70 98 56 105 46
  C 112 36 125 30 138 27
  C 151 24 165 26 178 24
  C 191 22 204 18 218 20
  C 232 22 240 26 245 28 Z

  M 298 490
  C 305 484 316 482 324 486
  C 332 490 336 500 334 510
  C 332 520 324 526 316 528
  C 308 530 300 526 296 518
  C 292 510 291 496 298 490 Z

  M 335 455
  C 345 448 360 445 372 450
  C 384 455 390 468 388 480
  C 386 492 376 500 365 502
  C 354 504 343 498 338 488
  C 333 478 325 462 335 455 Z
`

// Posizioni geografiche nel canvas SVG 560×700
// Milano: ~x=215, y=105  (nord-ovest)
// Roma:   ~x=240, y=370  (centro)
const SITES_GEO = {
  milan: { x: 215, y: 108, label: 'Milano' },
  rome:  { x: 242, y: 368, label: 'Roma'   },
}

export default function GeoCanvas({ activeSite, activeSlot, onSiteClick, onSlotClick, sites }) {
  const milanActive = activeSite === 'milan'
  const romeActive  = activeSite === 'rome'

  const gm = SITES_GEO.milan
  const gr = SITES_GEO.rome

  return (
    <div className={styles.wrap}>
      {/* ── Sfondo geografico SVG ── */}
      <svg
        className={styles.map}
        viewBox="0 0 560 700"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="mapBg" cx="50%" cy="45%" r="60%">
            <stop offset="0%"   stopColor="#eef3fa" />
            <stop offset="100%" stopColor="#dde6f5" />
          </radialGradient>
          <filter id="italyShadow" x="-5%" y="-5%" width="115%" height="115%">
            <feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="#b8c8e0" floodOpacity="0.5"/>
          </filter>
          {/* Glow per i pin */}
          <filter id="pinGlowMilan" x="-80%" y="-80%" width="360%" height="360%">
            <feGaussianBlur stdDeviation="8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="pinGlowRome" x="-80%" y="-80%" width="360%" height="360%">
            <feGaussianBlur stdDeviation="8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          {/* Gradiente linea GDPS */}
          <linearGradient id="gdpsLine" x1={gm.x} y1={gm.y} x2={gr.x} y2={gr.y} gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#0f62fe" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
        </defs>

        {/* Sfondo */}
        <rect width="560" height="700" fill="url(#mapBg)" />

        {/* Griglia sottile decorativa */}
        {Array.from({ length: 14 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 50} x2="560" y2={i * 50}
            stroke="#c8d8ed" strokeWidth="0.5" opacity="0.5"/>
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="700"
            stroke="#c8d8ed" strokeWidth="0.5" opacity="0.5"/>
        ))}

        {/* Sagoma Italia */}
        <path
          d={ITALY_PATH}
          fill="#cdddf0"
          stroke="#b0c4de"
          strokeWidth="1.5"
          filter="url(#italyShadow)"
        />

        {/* ── Linea GDPS tra i due siti ── */}
        <line
          x1={gm.x} y1={gm.y}
          x2={gr.x} y2={gr.y}
          stroke="url(#gdpsLine)"
          strokeWidth="2"
          strokeDasharray="8 5"
          opacity="0.7"
        />
        {/* Label GDPS al centro della linea */}
        <text
          x={(gm.x + gr.x) / 2 + 14}
          y={(gm.y + gr.y) / 2}
          fontSize="9" fontWeight="700" fill="#0f62fe"
          fontFamily="sans-serif" letterSpacing="0.5"
          opacity="0.8"
        >GDPS Sync</text>
        <text
          x={(gm.x + gr.x) / 2 + 14}
          y={(gm.y + gr.y) / 2 + 12}
          fontSize="8" fill="#57606a"
          fontFamily="sans-serif"
          opacity="0.8"
        >≤ 10 ms</text>

        {/* ── Pin Milano ── */}
        <circle cx={gm.x} cy={gm.y} r="18"
          fill="#0f62fe" opacity={milanActive ? 0.15 : 0.06}
          filter="url(#pinGlowMilan)"
        />
        <circle cx={gm.x} cy={gm.y} r="7"
          fill={milanActive ? '#0f62fe' : '#fff'}
          stroke="#0f62fe" strokeWidth="2"
        />
        <circle cx={gm.x} cy={gm.y} r="3"
          fill={milanActive ? '#fff' : '#0f62fe'}
        />

        {/* ── Pin Roma ── */}
        <circle cx={gr.x} cy={gr.y} r="18"
          fill="#7c3aed" opacity={romeActive ? 0.15 : 0.06}
          filter="url(#pinGlowRome)"
        />
        <circle cx={gr.x} cy={gr.y} r="7"
          fill={romeActive ? '#7c3aed' : '#fff'}
          stroke="#7c3aed" strokeWidth="2"
        />
        <circle cx={gr.x} cy={gr.y} r="3"
          fill={romeActive ? '#fff' : '#7c3aed'}
        />
      </svg>

      {/* ── Cabinet Milano — posizionato sopra il pin ── */}
      <div
        className={`${styles.cabinetWrap} ${styles.cabinetMilan} ${milanActive ? styles.cabinetActive : styles.cabinetDimmed}`}
        onClick={() => !milanActive && onSiteClick('milan')}
      >
        <MainframeModel
          site={sites.milan}
          activeSlot={milanActive ? activeSlot : null}
          onSlotClick={milanActive ? onSlotClick : () => {}}
          dimmed={false}
        />
      </div>

      {/* ── Cabinet Roma — posizionato sopra il pin ── */}
      <div
        className={`${styles.cabinetWrap} ${styles.cabinetRome} ${romeActive ? styles.cabinetActive : styles.cabinetDimmed}`}
        onClick={() => !romeActive && onSiteClick('rome')}
      >
        <MainframeModel
          site={sites.rome}
          activeSlot={romeActive ? activeSlot : null}
          onSlotClick={romeActive ? onSlotClick : () => {}}
          dimmed={false}
        />
      </div>
    </div>
  )
}
