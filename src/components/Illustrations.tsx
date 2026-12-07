export function Monogram() {
  return <svg viewBox="0 0 100 100" className="monogram-art" role="img" aria-label="Monograma RB en rosa y verde menta">
    <circle cx="50" cy="50" r="47" fill="var(--white)" stroke="var(--rose-text)" strokeWidth=".8" />
    <circle cx="50" cy="50" r="40" fill="var(--mint)" stroke="var(--green-text)" strokeDasharray="1 4" />
    <text x="50" y="61" textAnchor="middle" fontFamily="Georgia,serif" fontStyle="italic" fontSize="35" fill="var(--green-text)">RB</text>
    <path d="M24 73 Q50 85 76 73" fill="none" stroke="var(--rose-text)" />
    <path d="M50 14 C43 7 36 17 50 25 C64 17 57 7 50 14" fill="var(--pink)" />
  </svg>;
}

export function Flower() {
  return <svg viewBox="0 0 100 95" className="flower-art" aria-hidden="true">
    <path d="M50 88 Q55 50 42 18 M50 73 Q78 45 80 14" stroke="var(--mint-strong)" strokeWidth="1.5" fill="none" />
    <path d="M46 51 Q15 48 21 29 Q46 29 46 51 M51 70 Q77 64 76 45 Q52 48 51 70 M69 40 Q51 29 58 14 Q77 22 69 40" fill="var(--mint)" stroke="var(--mint-strong)" />
    <g fill="var(--pink)" stroke="var(--pink-outline)" strokeWidth=".6"><ellipse cx="39" cy="13" rx="7" ry="12"/><ellipse cx="49" cy="22" rx="12" ry="7"/><ellipse cx="30" cy="23" rx="12" ry="7"/><ellipse cx="39" cy="30" rx="7" ry="10"/><circle cx="39" cy="22" r="5" fill="var(--pale-pink)"/></g>
  </svg>;
}

export function CoverIllustration() {
  return <svg viewBox="0 0 340 225" className="cover-art" role="img" aria-label="Libro abierto, corazón, flores y símbolos matemáticos">
    <path d="M78 202 V104 A92 92 0 0 1 262 104 V202 Z" fill="var(--mint)" />
    <path d="M68 205 V104 A102 102 0 0 1 272 104 V205" fill="none" stroke="var(--mint-strong)" strokeWidth="1.2" />
    <circle cx="170" cy="100" r="70" stroke="var(--white)" strokeDasharray="2 5" fill="none" />
    <path d="M94 160 L163 185 L250 151 L250 168 L163 203 L94 178 Z" fill="var(--mint-strong)" stroke="var(--green-text)" />
    <path d="M94 160 L163 188 L250 151 L250 168 L163 194 L94 174 Z" fill="var(--mint)" stroke="var(--green-text)" />
    <path d="M103 143 L173 166 L239 141 L239 153 L173 180 L103 156 Z" fill="var(--white)" stroke="var(--rose-text)" />
    <path d="M103 143 L173 168 L239 141 L168 115 Z" fill="var(--pink)" stroke="var(--rose-text)" />
    <path d="M99 96 Q136 85 170 110 Q204 85 241 96 V146 Q204 136 170 160 Q136 136 99 146 Z" fill="var(--white)" stroke="var(--green-text)" strokeWidth="1.6" />
    <path d="M170 110 V160 M111 108 Q137 102 159 118 M111 119 Q137 114 159 129 M111 130 Q137 126 159 140 M181 118 Q205 102 229 108 M181 129 Q205 114 229 119 M181 140 Q205 126 229 130" fill="none" stroke="var(--pink-outline)" strokeWidth="1.2" />
    <path d="M148 72 C136 58 118 69 125 83 C130 93 148 102 160 108 C172 102 190 93 195 83 C202 69 184 58 172 72 L160 82 Z" fill="var(--pink)" stroke="var(--rose-text)" />
    <g fill="var(--pink)" stroke="var(--pink-outline)" strokeWidth=".8"><circle cx="49" cy="116" r="6"/><circle cx="39" cy="109" r="6"/><circle cx="43" cy="97" r="6"/><circle cx="55" cy="97" r="6"/><circle cx="61" cy="108" r="6"/><circle cx="283" cy="116" r="6"/><circle cx="273" cy="109" r="6"/><circle cx="277" cy="97" r="6"/><circle cx="289" cy="97" r="6"/><circle cx="295" cy="108" r="6"/></g>
    <circle cx="49" cy="107" r="3" fill="var(--pale-pink)"/><circle cx="283" cy="107" r="3" fill="var(--pale-pink)"/>
    <path d="M48 124 Q49 154 35 184 M58 128 Q71 145 70 173 M282 124 Q281 154 295 184 M272 128 Q259 145 260 173" fill="none" stroke="var(--mint-strong)" strokeWidth="1.6"/>
    <path d="M46 156 Q24 146 26 132 Q48 138 46 156 M62 160 Q82 146 82 136 Q61 141 62 160 M284 156 Q306 146 304 132 Q282 138 284 156 M268 160 Q248 146 248 136 Q269 141 268 160" fill="var(--mint)" stroke="var(--mint-strong)"/>
    <g fill="var(--mint-strong)" fontFamily="Georgia,serif" fontSize="22"><text x="16" y="74">π</text><text x="18" y="104">√</text><text x="304" y="73">∞</text><text x="300" y="104">∑</text></g>
    <g fill="var(--pink-outline)"><path d="M82 47l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M256 51l2.5 6.5 6.5 2.5-6.5 2.5L256 69l-2.5-7.5L247 59l6.5-2.5z"/><circle cx="108" cy="39" r="2"/><circle cx="230" cy="40" r="2"/></g>
    <path d="M62 214 H278" stroke="var(--mint-strong)" strokeWidth="1" />
  </svg>;
}

export function TimelineIllustration() {
  return <svg viewBox="0 0 440 260" className="timeline-art" role="img" aria-label="Computador con una línea del tiempo académica de 2025 a 2032">
    <rect x="24" y="15" width="392" height="222" rx="12" fill="var(--white)" stroke="var(--mint-strong)" strokeWidth="2" />
    <path d="M24 27a12 12 0 0 1 12-12h368a12 12 0 0 1 12 12v12H24z" fill="var(--external-gold-soft)" />
    <circle cx="40" cy="27" r="4" fill="var(--external-wine)"/><circle cx="53" cy="27" r="4" fill="var(--rose-text)"/><circle cx="66" cy="27" r="4" fill="var(--white)"/>
    <path d="M24 39h110v180H24z" fill="var(--external-wine)"/>
    <circle cx="79" cy="68" r="18" fill="none" stroke="var(--pink)"/><text x="79" y="73" textAnchor="middle" fill="var(--pale-pink)" fontFamily="Georgia,serif" fontStyle="italic" fontSize="13">RB</text>
    <g fill="var(--pale-pink)" fontFamily="Arial,sans-serif" fontSize="8"><text x="42" y="107">Inicio</text><text x="42" y="126">Mi historia</text><text x="42" y="145">Línea del tiempo</text><text x="42" y="164">Mis electivas</text><text x="42" y="183">Mi progreso</text><text x="42" y="202">Mi gran meta</text></g>
    <text x="274" y="61" textAnchor="middle" fill="var(--external-wine)" fontFamily="Arial,sans-serif" fontWeight="bold" fontSize="12">MI CAMINO HACIA LA DOCENCIA</text>
    <path d="M158 78v126" stroke="var(--external-gold)" strokeWidth="2"/>
    <g fontFamily="Arial,sans-serif" fontSize="10" fill="var(--external-wine)">{['2025','2026','2027','2028','2029','2030','2031','2032'].map((year,i)=><g key={year}><circle cx="158" cy={81+i*17} r="5" fill="var(--external-gold)"/><rect x="174" y={72+i*17} width="218" height="17" rx="5" fill={['var(--menu-pink)','var(--rose-text)','var(--external-wine)','var(--external-rose)','var(--pink)','var(--external-gold-soft)','var(--external-wine-soft)','var(--external-gold)'][i]}/><text x="187" y={84+i*17} fill={i===5?'var(--external-wine)':'var(--white)'}>{year}</text></g>)}</g>
    <path d="M10 240h420l-24 15H34z" fill="var(--mint-strong)"/>
  </svg>;
}

export function StoryIllustration() {
  return <svg viewBox="0 0 360 250" className="story-art" role="img" aria-label="Tablero con una expresión matemática, triángulo, libro abierto y corazón">
    <circle cx="180" cy="112" r="101" fill="var(--mint)"/><circle cx="180" cy="112" r="111" fill="none" stroke="var(--mint-strong)"/>
    <rect x="99" y="43" width="162" height="117" rx="10" fill="var(--green-text)" stroke="#80BBA7" strokeWidth="4"/>
    <text x="180" y="86" textAnchor="middle" fill="var(--white)" fontFamily="Georgia,serif" fontSize="21">a² + b² = c²</text>
    <path d="M132 101v33h47z M132 123h11v11" fill="none" stroke="var(--mint)" strokeWidth="2"/><text x="213" y="132" fill="var(--pink)" fontFamily="Georgia,serif" fontSize="32">π</text>
    <path d="M70 181 Q123 153 180 184 Q237 153 290 181 V205 Q237 179 180 214 Q123 179 70 205 Z" fill="var(--white)" stroke="var(--green-text)" strokeWidth="1.5"/><path d="M180 184v30" stroke="var(--mint-strong)"/>
    <path d="M150 165 C135 146 111 161 124 180 C133 192 150 201 162 207 C174 201 191 192 200 180 C213 161 189 146 174 165 L162 176z" fill="var(--pink)" stroke="var(--rose-text)" strokeWidth="1.5"/>
    <g fill="var(--pink)"><path d="M45 62l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/><path d="M315 48l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/><circle cx="62" cy="156" r="4"/><circle cx="298" cy="153" r="4"/></g>
  </svg>;
}

export function GraduationIllustration() {
  return <svg viewBox="0 0 300 200" className="grad-art" role="img" aria-label="Birrete rosado sobre un círculo menta con destellos">
    <circle cx="150" cy="94" r="85" fill="#E2F4ED" stroke="var(--mint-strong)" strokeDasharray="2 5"/>
    <path d="M150 25 L260 75 L150 125 L40 75 Z" fill="var(--pink)" stroke="var(--rose-text)" strokeWidth="1.5"/>
    <path d="M81 94 V126 Q150 175 219 126 V94 L150 125 Z" fill="var(--pink-outline)" stroke="var(--rose-text)"/>
    <path d="M260 75 Q271 112 250 139 V165" stroke="var(--rose-text)" strokeWidth="2.5" fill="none"/><path d="M250 157 l-7 19 h14 Z" fill="var(--pink)" stroke="var(--rose-text)"/>
    <g fill="var(--mint-strong)"><path d="M35 28 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3 Z"/><path d="M264 19 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3 Z"/><circle cx="44" cy="141" r="3"/><circle cx="281" cy="106" r="3"/></g>
  </svg>;
}
