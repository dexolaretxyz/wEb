"use client"

import { motion, useReducedMotion } from 'framer-motion'

export default function ContainerHero() {
  const shouldReduce = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduce ? {} : { opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
      className="w-full max-w-xl mx-auto lg:mx-0"
    >
      <svg
        width="100%"
        viewBox="0 0 680 420"
        role="img"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title>Dexolaret branded data center container</title>
        <desc>
          An animated shipping container with Dexolaret branding, server rack
          lights, solar panels, and glowing green infrastructure details
        </desc>

        <defs>
          <radialGradient id="bgGlow" cx="50%" cy="60%" r="55%">
            <stop offset="0%" stopColor="#032b0a" stopOpacity="1" />
            <stop offset="100%" stopColor="#010d02" stopOpacity="1" />
          </radialGradient>
          <radialGradient id="groundGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#39FF14" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#39FF14" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="containerBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a2e1b" />
            <stop offset="100%" stopColor="#0f1a10" />
          </linearGradient>
          <linearGradient id="containerTop" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#223524" />
            <stop offset="100%" stopColor="#1a2e1b" />
          </linearGradient>
          <linearGradient id="containerSide" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0d1a0e" />
            <stop offset="100%" stopColor="#152215" />
          </linearGradient>
          <linearGradient id="solarPanel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0a1f2e" />
            <stop offset="100%" stopColor="#071628" />
          </linearGradient>
        </defs>

        <style>{`
          @keyframes blink1 { 0%,100%{opacity:1} 50%{opacity:0.2} }
          @keyframes blink2 { 0%,100%{opacity:0.3} 40%{opacity:1} 70%{opacity:0.5} }
          @keyframes blink3 { 0%,100%{opacity:1} 30%{opacity:0.1} 60%{opacity:0.8} }
          @keyframes pulse  { 0%,100%{opacity:0.6} 50%{opacity:1} }
          @keyframes vent   { 0%{opacity:0.4} 50%{opacity:0.9} 100%{opacity:0.4} }
          @keyframes cableFlow { 0%{stroke-dashoffset:20} 100%{stroke-dashoffset:0} }
          .b1    { animation: blink1 1.8s infinite; }
          .b2    { animation: blink2 2.4s infinite 0.3s; }
          .b3    { animation: blink3 1.2s infinite 0.7s; }
          .pulse { animation: pulse  3s ease-in-out infinite; }
          .vent  { animation: vent   2s ease-in-out infinite; }
          .cable { animation: cableFlow 1.5s linear infinite; }
        `}</style>

        {/* Background */}
        <rect width="680" height="420" fill="url(#bgGlow)" />

        {/* Ground glow */}
        <ellipse cx="340" cy="370" rx="280" ry="40" fill="url(#groundGlow)" />

        {/* Dot grid */}
        <defs>
          <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#39FF14" />
          </pattern>
        </defs>
        <rect width="680" height="420" fill="url(#dots)" opacity="0.06" />

        {/* ── SOLAR PANELS ── */}
        <g transform="translate(60,60)">
          <rect x="0" y="0" width="110" height="65" rx="3" fill="#0a1a2e" stroke="#1a3d2e" strokeWidth="1" />
          <g fill="url(#solarPanel)" stroke="#0d3d5c" strokeWidth="0.5">
            <rect x="4"  y="4"  width="24" height="18" rx="1" />
            <rect x="31" y="4"  width="24" height="18" rx="1" />
            <rect x="58" y="4"  width="24" height="18" rx="1" />
            <rect x="85" y="4"  width="22" height="18" rx="1" />
            <rect x="4"  y="25" width="24" height="18" rx="1" />
            <rect x="31" y="25" width="24" height="18" rx="1" />
            <rect x="58" y="25" width="24" height="18" rx="1" />
            <rect x="85" y="25" width="22" height="18" rx="1" />
            <rect x="4"  y="46" width="24" height="14" rx="1" />
            <rect x="31" y="46" width="24" height="14" rx="1" />
            <rect x="58" y="46" width="24" height="14" rx="1" />
            <rect x="85" y="46" width="22" height="14" rx="1" />
          </g>
          <rect x="0" y="0" width="110" height="65" rx="3" fill="#39FF14" opacity="0.03" />
          <text x="55" y="80" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#39FF14" opacity="0.5">SOLAR ARRAY</text>
        </g>

        {/* Energy cable */}
        <path d="M 115 125 Q 130 140 140 145" fill="none" stroke="#39FF14" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.5" className="cable" />

        {/* ── CONTAINER ── */}
        {/* Shadow */}
        <ellipse cx="312" cy="358" rx="230" ry="14" fill="#000" opacity="0.4" />

        {/* Top face */}
        <path d="M 90 140 L 540 140 L 555 125 L 105 125 Z" fill="url(#containerTop)" stroke="#2a4a2c" strokeWidth="1" />

        {/* Right side face */}
        <path d="M 540 140 L 555 125 L 555 320 L 540 340 Z" fill="url(#containerSide)" stroke="#1a3a1c" strokeWidth="1" />

        {/* Front face */}
        <rect x="90" y="140" width="450" height="200" fill="url(#containerBody)" stroke="#2a4a2c" strokeWidth="1.5" />

        {/* Corrugation ribs */}
        <g stroke="#1a3d1c" strokeWidth="0.8" opacity="0.6">
          {[135,180,225,270,315,360,405,450,495].map(x => (
            <line key={x} x1={x} y1="140" x2={x} y2="340" />
          ))}
        </g>

        {/* Frame bars */}
        <rect x="90" y="140" width="450" height="8"  fill="#1e361f" stroke="#2a4a2c" strokeWidth="0.5" />
        <rect x="90" y="332" width="450" height="8"  fill="#1e361f" stroke="#2a4a2c" strokeWidth="0.5" />

        {/* ── SERVER RACK WINDOW ── */}
        <rect x="105" y="162" width="160" height="160" rx="2" fill="#070f07" stroke="#1a3d1c" strokeWidth="1" />

        {/* Rack units */}
        {[165,181,197,213,229,245,261,277,293,309].map((y,i) => (
          <rect key={y} x="108" y={y} width="154" height={i===9?11:14} rx="1"
            fill={i%2===0?'#0c180c':'#0d1a0d'} stroke="#1a3d1c" strokeWidth="0.5" />
        ))}

        {/* LEDs */}
        {[172,188,204,220,236,252,268,284,300].map((y,i) => (
          <g key={y}>
            <circle cx="118" cy={y} r="2.5" fill={i===2||i===4?'#f59e0b':'#39FF14'} className={['b1','b2','b3','b1','b2','b3','b1','b2','b3'][i]} />
            <circle cx="126" cy={y} r="2.5" fill={i===1||i===6?'#f59e0b':'#39FF14'} className={['b2','b1','b1','b3','b1','b2','b3','b1','b2'][i]} />
            <circle cx="134" cy={y} r="2.5" fill={i===0||i===8?'#f59e0b':'#39FF14'} className={['b3','b3','b2','b2','b3','b1','b2','b3','b1'][i]} />
          </g>
        ))}

        {/* Drive bays */}
        <g fill="#0f1f0f" stroke="#1a3d1c" strokeWidth="0.3">
          {[167,179,191,203,215,227,239,251].map(y => (
            <rect key={y} x="200" y={y} width="58" height="10" rx="1" />
          ))}
        </g>

        {/* Activity bars */}
        {[168,184,200,216,232].map((y,i) => (
          <g key={y}>
            <rect x="143" y={y} width="40" height="4" rx="1" fill="#0a1a0a" />
            <rect x="143" y={y} width={[28,35,20,38,15][i]} height="4" rx="1"
              fill={i===2?'#f59e0b':'#39FF14'} opacity="0.6"
              className={['pulse','b2','b3','pulse','b1'][i]} />
          </g>
        ))}

        {/* ── BRAND LOGO ── */}
        <rect x="285" y="195" width="220" height="95" rx="3" fill="#0a170a" stroke="#1a3d1c" strokeWidth="1" />

        {/* "de" */}
        <text x="302" y="258"
          fontFamily="'Space Grotesk', Arial, sans-serif"
          fontWeight="700" fontSize="42" fill="#39FF14" letterSpacing="-1">
          de
        </text>

        {/* Bowtie × */}
        <g transform="translate(348,218)">
          <polygon points="0,0 22,16 0,32"  fill="#39FF14" />
          <polygon points="24,0 2,16 24,32" fill="#39FF14" />
        </g>

        {/* "olaret" */}
        <text x="376" y="258"
          fontFamily="'Space Grotesk', Arial, sans-serif"
          fontWeight="700" fontSize="42" fill="#39FF14" letterSpacing="-1">
          olaret
        </text>

        {/* Logo glow pulse */}
        <rect x="285" y="195" width="220" height="95" rx="3" fill="#39FF14" opacity="0.03" className="pulse" />

        {/* ── VENTILATION FANS ── */}
        {/* Fan 1 */}
        <rect x="430" y="165" width="90" height="75" rx="2" fill="#080f08" stroke="#1a3d1c" strokeWidth="1" />
        <circle cx="475" cy="202" r="28" fill="#0c1a0c" stroke="#1a3d1c" strokeWidth="1" />
        <circle cx="475" cy="202" r="20" fill="#0f1f0f" stroke="#223d22" strokeWidth="0.5" />
        <g transform="translate(475,202)" className="vent">
          <path d="M0,-18 Q6,-8 0,-2 Q-6,-8 0,-18"  fill="#1a3d1c" />
          <path d="M18,0 Q8,6 2,0 Q8,-6 18,0"       fill="#1a3d1c" />
          <path d="M0,18 Q-6,8 0,2 Q6,8 0,18"       fill="#1a3d1c" />
          <path d="M-18,0 Q-8,-6 -2,0 Q-8,6 -18,0"  fill="#1a3d1c" />
        </g>
        <circle cx="475" cy="202" r="3" fill="#39FF14" opacity="0.4" className="pulse" />

        {/* Fan 2 */}
        <rect x="430" y="252" width="90" height="75" rx="2" fill="#080f08" stroke="#1a3d1c" strokeWidth="1" />
        <circle cx="475" cy="289" r="28" fill="#0c1a0c" stroke="#1a3d1c" strokeWidth="1" />
        <circle cx="475" cy="289" r="20" fill="#0f1f0f" stroke="#223d22" strokeWidth="0.5" />
        <g transform="translate(475,289)" className="vent" style={{ animationDelay: '0.8s' }}>
          <path d="M0,-18 Q6,-8 0,-2 Q-6,-8 0,-18"  fill="#1a3d1c" />
          <path d="M18,0 Q8,6 2,0 Q8,-6 18,0"       fill="#1a3d1c" />
          <path d="M0,18 Q-6,8 0,2 Q6,8 0,18"       fill="#1a3d1c" />
          <path d="M-18,0 Q-8,-6 -2,0 Q-8,6 -18,0"  fill="#1a3d1c" />
        </g>
        <circle cx="475" cy="289" r="3" fill="#39FF14" opacity="0.4" className="b2" />

        {/* ── STATUS PANEL ── */}
        <rect x="290" y="305" width="215" height="28" rx="2" fill="#080f08" stroke="#1a3d1c" strokeWidth="0.8" />
        {[
          { label:'PWR', x:302, cx:326, color:'#39FF14', cls:'pulse' },
          { label:'NET', x:338, cx:362, color:'#39FF14', cls:'b1'    },
          { label:'GPU', x:374, cx:398, color:'#f59e0b', cls:'b3'    },
          { label:'TEMP',x:410, cx:440, color:'#39FF14', cls:'b2'    },
        ].map(s => (
          <g key={s.label}>
            <text x={s.x} y="322" fontFamily="monospace" fontSize="8" fill={s.color} opacity="0.7">{s.label}</text>
            <circle cx={s.cx} cy="318" r="3" fill={s.color} className={s.cls} />
          </g>
        ))}
        <text x="452" y="322" fontFamily="monospace" fontSize="8" fill="#39FF14" opacity="0.5">OK</text>

        {/* ── FOUNDATION ── */}
        <rect x="90" y="338" width="450" height="12" fill="#0a150a" stroke="#1a3d1c" strokeWidth="0.8" />
        {[90,200,410,520].map((x,i) => (
          <rect key={x} x={x} y="348" width={i===0||i===3?20:16} height="16" fill="#0d1a0d" stroke="#1a3d1c" strokeWidth="0.8" />
        ))}
        <line x1="75" y1="364" x2="560" y2="364" stroke="#1a3d1c" strokeWidth="1" opacity="0.5" />

        {/* ── FLOATING BADGES ── */}
        <g transform="translate(570,155)">
          <rect x="0" y="0" width="88" height="28" rx="14" fill="#0c1a0c" stroke="#1a3d1c" strokeWidth="1" />
          <text x="14" y="19" fontFamily="monospace" fontSize="10" fill="#39FF14">Cloud PaaS</text>
        </g>
        <g transform="translate(10,220)">
          <rect x="0" y="0" width="85" height="28" rx="14" fill="#0c1a0c" stroke="#1a3d1c" strokeWidth="1" />
          <text x="12" y="19" fontFamily="monospace" fontSize="10" fill="#f59e0b">AI Compute</text>
        </g>
        <g transform="translate(565,295)">
          <rect x="0" y="0" width="90" height="28" rx="14" fill="#0c1a0c" stroke="#1a3d1c" strokeWidth="1" />
          <text x="12" y="19" fontFamily="monospace" fontSize="10" fill="#39FF14">Blockchain</text>
        </g>

        {/* Badge connector lines */}
        <line x1="570" y1="169" x2="540" y2="169" stroke="#1a3d1c" strokeWidth="0.8" strokeDasharray="3,2" opacity="0.5" />
        <line x1="95"  y1="234" x2="105" y2="234" stroke="#1a3d1c" strokeWidth="0.8" strokeDasharray="3,2" opacity="0.5" />
        <line x1="565" y1="309" x2="540" y2="309" stroke="#1a3d1c" strokeWidth="0.8" strokeDasharray="3,2" opacity="0.5" />

        {/* ── POWER STATUS PANEL ── */}
        <g transform="translate(520,90)">
          <rect x="0" y="0" width="120" height="35" rx="4" fill="#0a170a" stroke="#1a3d1c" strokeWidth="1" />
          <text x="10" y="13" fontFamily="monospace" fontSize="8"  fill="#39FF14" opacity="0.5">POWER STATUS</text>
          <text x="10" y="28" fontFamily="monospace" fontSize="11" fill="#39FF14" fontWeight="bold">● ONLINE</text>
          <circle cx="107" cy="22" r="5" fill="#39FF14" opacity="0.2" className="pulse" />
          <circle cx="107" cy="22" r="3" fill="#39FF14"             className="pulse" />
        </g>
        <path d="M 540 125 Q 540 132 530 140" fill="none" stroke="#39FF14" strokeWidth="1" strokeDasharray="3,2" opacity="0.3" className="cable" />
      </svg>
    </motion.div>
  )
}
