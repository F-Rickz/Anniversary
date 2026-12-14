/* ==========================================================================
   Ilustraciones dibujadas a mano (en código), sistema "risografía a 2 tintas":
   - la tinta VERDE hace el trazo
   - la tinta ROSA hace el relleno, impresa ligeramente desplazada (como
     cuando el papel se corre un poquito en la máquina)
   - un filtro de ruido hace temblar las líneas como un dibujo real; en las
     piezas "vivas" ese temblor se anima (line boil, como en animación 2D)
   ========================================================================== */
import { useEffect, useState } from 'react'

const useMovimiento = () => {
  const [ok, setOk] = useState(true)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setOk(!mq.matches)
    const f = () => setOk(!mq.matches)
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [])
  return ok
}

/* Filtros compartidos: se montan una sola vez en el Layout */
export function DefsGarabato() {
  const mover = useMovimiento()
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="garabato" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" result="ruido" />
          <feDisplacementMap in="SourceGraphic" in2="ruido" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="garabato-vivo" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" result="ruido">
            {mover && (
              <animate attributeName="seed" values="3;8;13;5" dur="0.56s" calcMode="discrete" repeatCount="indefinite" />
            )}
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="ruido" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  )
}

const filtro = (vivo) => (vivo ? 'url(#garabato-vivo)' : 'url(#garabato)')

/* --------------------------------------------------------------------------
   PERRITO SALCHICHA
   Su cuerpo es literalmente estirable: `largo` controla el tramo del medio.
   -------------------------------------------------------------------------- */
const FRENTE =
  'M0 40 C6 38 10 32 14 26 C16 16 30 14 38 18 C44 21 54 24 58 28 C60 32 56 35 50 35 C42 36 34 38 28 44 C26 48 24 50 24 52 C22 62 14 68 0 68'
const OREJA = 'M24 22 C17 27 15 39 20 45 C24 47 29 41 29 33 C29 27 27 23 24 22 Z'
const PATAS_ATRAS = [
  'M33 68 L32 84 Q32 87 36 87 L42 87 Q44 87 43 84 L43 68',
  'M47 68 L47 84 Q47 87 51 87 L57 87 Q59 87 58 84 L57 68',
]
const PATAS_FRENTE = [
  'M4 68 L4 84 Q4 87 8 87 L14 87 Q16 87 15 84 L14 67',
  'M17 63 L17 84 Q17 87 21 87 L27 87 Q29 87 28 84 L23 58',
]

export function SalchichaG({ largo = 70, andando = false, gato = false, zzz = false, colaRapida = false }) {
  const x = 30 + largo
  return (
    <g className={`salchicha${andando ? ' andando' : ''}${colaRapida ? ' cola-rapida' : ''}`}>
      {/* tinta rosa (desplazada) */}
      <g className="riso" transform="translate(3 2.5)">
        {PATAS_ATRAS.map((d) => <path key={d} className="r" d={d + 'Z'} />)}
        <path className="r" d="M30 40 C14 40 12 68 30 68 Z" />
        <rect className="r" x={29} y={40} width={largo + 2} height={28} />
        <g transform={`translate(${x} 0)`}>
          {PATAS_FRENTE.map((d) => <path key={d} className="r" d={d + 'Z'} />)}
          <path className="r" d={FRENTE + 'Z'} />
        </g>
      </g>

      {/* tinta verde (trazo) */}
      <g className="trazo">
        <path className="t cola" d="M24 45 C14 40 8 30 4 20" />
        {PATAS_ATRAS.map((d, i) => <path key={d} className={`t pata pata-${i % 2 ? 'b' : 'a'}`} d={d} />)}
        <path className="t" d="M30 40 C14 40 12 68 30 68" />
        <path className="t" d={`M30 40 L${x} 40 M30 68 L${x} 68`} />
        <g transform={`translate(${x} 0)`}>
          {PATAS_FRENTE.map((d, i) => <path key={d} className={`t pata pata-${i % 2 ? 'a' : 'b'}`} d={d} />)}
          <path className="t" d={FRENTE} />
          <path className="ro t" d={OREJA} />
          <path className="t" d="M33 24 Q36 21 39 24" />
          <ellipse className="ro" cx="41" cy="30" rx="3.6" ry="2" opacity=".75" />
          <circle className="tf" cx="57" cy="29" r="2.6" />
          <path className="t fino" d="M52 34.5 Q50 38 46 37" />
          {gato && (
            <g className="orejas-gato">
              <path className="rc" d="M21 20 L24 6 L32 15 Z" />
              <path className="rc" d="M35 15 L41 4 L45 17 Z" />
              <path className="t" d="M21 20 L24 6 L32 15 M35 15 L41 4 L45 17" />
              <path className="t grueso" d="M17 25 C23 13 39 9 48 20" />
            </g>
          )}
          {zzz && (
            <g className="zzz">
              <text x="46" y="8">z</text>
              <text x="56" y="-4">z</text>
            </g>
          )}
        </g>
      </g>
    </g>
  )
}

export function Salchicha({ largo = 70, vivo = false, className = '', ...props }) {
  const ancho = 30 + largo + 66
  return (
    <svg className={`doodle ${className}`} viewBox={`-2 ${props.gato ? -6 : props.zzz ? -14 : 8} ${ancho} ${props.gato ? 98 : props.zzz ? 106 : 84}`} aria-hidden="true">
      <g filter={filtro(vivo)}>
        <SalchichaG largo={largo} {...props} />
      </g>
    </svg>
  )
}

/* --------------------------------------------------------------------------
   LIRIO visto de frente (6 pétalos, estambres, motitas)
   -------------------------------------------------------------------------- */
const PETALO = 'M0 -4 C-11 -16 -12 -36 -2 -52 C-1 -54 1 -54 2 -52 C12 -36 11 -16 0 -4 Z'
const MOTAS = [[-3, -20], [3, -26], [-2, -31], [2, -16], [-4, -26]]

export function LirioG() {
  const petalos = [0, 60, 120, 180, 240, 300]
  return (
    <g className="lirio">
      <g className="riso" transform="translate(3 2.5)">
        {petalos.map((a, i) => (
          <path key={a} className="r" d={PETALO} transform={`rotate(${a + (i % 2 ? 6 : 0)}) scale(${i % 2 ? 0.9 : 1})`} />
        ))}
      </g>
      <g className="trazo">
        {petalos.map((a, i) => (
          <g key={a} transform={`rotate(${a + (i % 2 ? 6 : 0)}) scale(${i % 2 ? 0.9 : 1})`}>
            <path className="t" d={PETALO} />
            <path className="t fino" d="M0 -8 C1 -22 0 -36 0 -46" />
            {MOTAS.map(([mx, my]) => <circle key={mx + '' + my} className="ro" cx={mx} cy={my} r="1.1" />)}
          </g>
        ))}
        {[30, 90, 150, 210, 270, 330].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path className="t fino" d="M0 0 C2 -10 -1 -18 0 -27" />
            <ellipse className="tf" cx="0" cy="-28" rx="1.6" ry="3.2" />
          </g>
        ))}
        <circle className="v t" r="4" />
      </g>
    </g>
  )
}

export function Lirio({ vivo = false, className = '', style }) {
  return (
    <svg className={`doodle ${className}`} style={style} viewBox="-62 -62 124 124" aria-hidden="true">
      <g filter={filtro(vivo)}><LirioG /></g>
    </svg>
  )
}

/* --------------------------------------------------------------------------
   RAMITA DE LIRIO de perfil, con tallo, hojas y un capullo
   -------------------------------------------------------------------------- */
export function RamitaLirio({ vivo = false, className = '', style }) {
  const petalosPerfil = [-48, -16, 16, 46]
  return (
    <svg className={`doodle ${className}`} style={style} viewBox="0 0 130 230" aria-hidden="true">
      <g filter={filtro(vivo)}>
        <g className="riso" transform="translate(3 2.5)">
          <path className="vr" d="M59 182 C40 170 30 152 26 130 C40 142 52 158 59 172 Z" />
          <path className="vr" d="M60 152 C78 142 90 122 94 100 C80 114 68 128 60 142 Z" />
          <path className="vr" d="M58 112 C46 102 40 88 40 74 C50 86 56 96 58 106 Z" />
          <path className="r" d="M82 64 C75 54 77 38 85 30 C91 40 91 54 82 64 Z" />
          <g transform="translate(58 72)">
            {petalosPerfil.map((a) => <path key={a} className="r" d={PETALO} transform={`rotate(${a}) scale(.78 .9)`} />)}
          </g>
        </g>
        <g className="trazo">
          <path className="t" d="M60 226 C58 180 62 124 58 72" />
          <path className="t" d="M59 182 C40 170 30 152 26 130 C40 142 52 158 59 172" />
          <path className="t fino" d="M57 174 C46 162 36 148 30 136" />
          <path className="t" d="M60 152 C78 142 90 122 94 100 C80 114 68 128 60 142" />
          <path className="t fino" d="M62 146 C74 134 84 120 90 106" />
          <path className="t" d="M58 112 C46 102 40 88 40 74 C50 86 56 96 58 106" />
          <path className="t" d="M59 98 C68 90 76 80 81 66" />
          <path className="t" d="M82 64 C75 54 77 38 85 30 C91 40 91 54 82 64" />
          <path className="t fino" d="M83 60 C82 50 83 42 85 34" />
          <g transform="translate(58 72)">
            {petalosPerfil.map((a) => (
              <g key={a} transform={`rotate(${a}) scale(.78 .9)`}>
                <path className="t" d={PETALO} />
                <path className="t fino" d="M0 -8 C1 -22 0 -36 0 -46" />
                {MOTAS.slice(0, 3).map(([mx, my]) => <circle key={mx + '' + my} className="ro" cx={mx} cy={my} r="1.2" />)}
              </g>
            ))}
            {[-14, -4, 6, 16].map((a) => (
              <g key={a} transform={`rotate(${a})`}>
                <path className="t fino" d="M0 0 C1 -14 -1 -24 0 -34" />
                <ellipse className="tf" cx="0" cy="-35" rx="1.6" ry="3.2" />
              </g>
            ))}
          </g>
        </g>
      </g>
    </svg>
  )
}

/* --------------------------------------------------------------------------
   Pequeños garabatos
   -------------------------------------------------------------------------- */
export function Corazon({ className = '', style }) {
  return (
    <svg className={`doodle ${className}`} style={style} viewBox="0 0 26 24" aria-hidden="true">
      <g filter={filtro(false)}>
        <path className="r" transform="translate(1.5 1.2)" d="M13 21 C5 15 2 10 4 6 C6 2 11 2 13 7 C15 2 20 2 22 6 C24 10 21 15 13 21 Z" />
        <path className="t" d="M12.4 20.6 C4.6 15.2 1.8 10.2 3.8 6.2 C5.8 2.2 10.8 2.4 12.8 7 C14.6 2.2 19.8 2 21.8 6 C23.8 10 21.2 15 13.6 21.4" />
      </g>
    </svg>
  )
}

export function Huella({ className = '', style }) {
  return (
    <svg className={`doodle ${className}`} style={style} viewBox="0 0 30 30" aria-hidden="true">
      <g filter={filtro(false)}>
        <g className="riso" transform="translate(1.5 1.2)">
          <path className="r" d="M15 15 C10 15 7 20 8 23 C9 26 13 25 15 25 C17 25 21 26 22 23 C23 20 20 15 15 15 Z" />
          <ellipse className="r" cx="7" cy="12" rx="2.6" ry="3.4" />
          <ellipse className="r" cx="12" cy="7" rx="2.6" ry="3.6" />
          <ellipse className="r" cx="18.5" cy="7" rx="2.6" ry="3.6" />
          <ellipse className="r" cx="23.5" cy="12" rx="2.6" ry="3.4" />
        </g>
        <g className="trazo">
          <path className="t" d="M15 15 C10 15 7 20 8 23 C9 26 13 25 15 25 C17 25 21 26 22 23 C23 20 20 15 15 15 Z" />
          <ellipse className="t" cx="7" cy="12" rx="2.6" ry="3.4" />
          <ellipse className="t" cx="12" cy="7" rx="2.6" ry="3.6" />
          <ellipse className="t" cx="18.5" cy="7" rx="2.6" ry="3.6" />
          <ellipse className="t" cx="23.5" cy="12" rx="2.6" ry="3.4" />
        </g>
      </g>
    </svg>
  )
}

export function Hueso({ className = '', style }) {
  const d = 'M8 12 C4 12 3 7 6 6 C7 3 12 4 11 8 L23 8 C22 4 27 3 28 6 C31 7 30 12 26 12 C30 12 31 17 28 18 C27 21 22 20 23 16 L11 16 C12 20 7 21 6 18 C3 17 4 12 8 12 Z'
  return (
    <svg className={`doodle ${className}`} style={style} viewBox="0 0 34 24" aria-hidden="true">
      <g filter={filtro(false)}>
        <path className="r" transform="translate(1.5 1.2)" d={d} />
        <path className="t" d={d} />
      </g>
    </svg>
  )
}

export function Asterisco({ className = '', style }) {
  return (
    <svg className={`doodle ${className}`} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <g filter={filtro(false)}>
        <path className="t" d="M12 3 C12.4 8 11.6 15 12.2 21 M4.5 7.5 C9 10 15 14 19.6 16.4 M19.4 7 C15 10.2 9 13.6 4.4 16.8" />
      </g>
    </svg>
  )
}

export function MiniCasete({ className = '', style }) {
  return (
    <svg className={`doodle ${className}`} style={style} viewBox="0 0 34 24" aria-hidden="true">
      <g filter={filtro(false)}>
        <rect className="r" x="3.5" y="3.2" width="28" height="18" rx="3" />
        <rect className="t" x="2" y="2" width="28" height="18" rx="3" />
        <circle className="t" cx="10" cy="10" r="3" />
        <circle className="t" cx="22" cy="10" r="3" />
        <path className="t" d="M8 20 L10 15.5 L22 15.5 L24 20" />
      </g>
    </svg>
  )
}

export const ICONOS = { lirio: Lirio, huella: Huella, corazon: Corazon, hueso: Hueso, casete: MiniCasete }

/* --------------------------------------------------------------------------
   CASETE grande (página de la playlist)
   -------------------------------------------------------------------------- */
export function Casete({ etiqueta = '', girando = true, className = '' }) {
  const Carrete = ({ cx }) => (
    <g className={`carrete${girando ? ' gira' : ''}`}>
      <circle className="t" cx={cx} cy="68" r="13" />
      <circle className="tf" cx={cx} cy="68" r="3" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path key={a} className="t fino" d={`M${cx} 61 L${cx} 57`} transform={`rotate(${a} ${cx} 68)`} />
      ))}
    </g>
  )
  return (
    <svg className={`doodle casete ${className}`} viewBox="0 0 250 160" aria-hidden="true">
      <g filter={filtro(false)}>
        <g className="riso" transform="translate(4 3)">
          <rect className="r" x="6" y="6" width="236" height="146" rx="12" />
        </g>
        <g className="trazo">
          <rect className="t" x="6" y="6" width="236" height="146" rx="12" />
          <rect className="papel t" x="24" y="18" width="200" height="82" rx="5" />
          <path className="t fino" d="M34 38 L214 38" />
          <text className="casete-texto" x="124" y="33" textAnchor="middle">{etiqueta}</text>
          <rect className="ventana t" x="70" y="52" width="110" height="32" rx="16" />
          <path className="t fino" d="M96 81 C110 86 140 86 154 81" />
          <Carrete cx={96} />
          <Carrete cx={154} />
          <path className="t" d="M52 152 L64 120 L186 120 L198 152" />
          <circle className="t" cx="88" cy="138" r="4" />
          <circle className="t" cx="162" cy="138" r="4" />
          <path className="t fino" d="M114 132 L136 132 M112 142 L138 142" />
          {[[16, 16], [232, 16], [16, 142], [232, 142]].map(([cx, cy]) => (
            <g key={cx + '-' + cy}>
              <circle className="t fino" cx={cx} cy={cy} r="3.4" />
              <path className="t fino" d={`M${cx - 2} ${cy} L${cx + 2} ${cy}`} />
            </g>
          ))}
        </g>
      </g>
    </svg>
  )
}

/* Matasellos ondulado (para el sello de la portada) */
export function Matasellos({ className = '' }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 160 70" aria-hidden="true">
      <g filter={filtro(false)}>
        <circle className="t matas" cx="40" cy="35" r="28" />
        <circle className="t matas fino" cx="40" cy="35" r="22" />
        <text className="matas-texto" x="40" y="32" textAnchor="middle">14 XII</text>
        <text className="matas-texto" x="40" y="44" textAnchor="middle">2026</text>
        {[16, 28, 40, 52].map((y) => (
          <path key={y} className="t matas" d={`M74 ${y} q8 -6 16 0 t16 0 t16 0 t16 0 t16 0`} />
        ))}
      </g>
    </svg>
  )
}

/* --------------------------------------------------------------------------
   COFRE secreto (página Fin)
   -------------------------------------------------------------------------- */
export function Cofre({ abierto = false, className = '' }) {
  const tapaTransform = abierto ? 'rotate(-24 14 42)' : undefined
  return (
    <svg className={`doodle cofre ${className}`} viewBox="0 0 110 92" aria-hidden="true">
      <g filter={filtro(false)}>
        {/* tinta rosa (desplazada) */}
        <g className="riso" transform="translate(3 2.5)">
          <rect className="r" x="14" y="42" width="82" height="40" rx="5" />
          <path className="r" d="M12 42 C12 18 98 18 98 42 Z" transform={tapaTransform} />
        </g>

        {/* tinta verde (trazo) */}
        <g className="trazo">
          {abierto && <path className="tf" d="M15 42 L95 42 L91 34 L19 34 Z" opacity=".18" />}
          <rect className="t" x="14" y="42" width="82" height="40" rx="5" />
          <path className="t fino" d="M16 62 L94 62" />
          <rect className="v t fino" x="28" y="42" width="9" height="40" />
          <rect className="v t fino" x="73" y="42" width="9" height="40" />
          <rect className="papel t" x="48" y="46" width="14" height="14" rx="2.5" />
          <circle className="tf" cx="55" cy="52" r="2.2" />
          <path className="t fino" d="M55 53.5 L55 57" />

          <g transform={tapaTransform}>
            <path className="t" d="M12 42 C12 18 98 18 98 42 Z" />
            <path className="t fino" d="M29 42 C29 24 37 24 37 42 M73 42 C73 24 81 24 81 42" />
            <path className="papel t fino" d="M49 36 L61 36 L60 44 L50 44 Z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

/* --------------------------------------------------------------------------
   CHINCHETA (para los tableros de Pinterest)
   -------------------------------------------------------------------------- */
export function Chincheta({ className = '' }) {
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 36 42" aria-hidden="true">
      <g filter={filtro(false)}>
        <g className="riso" transform="translate(2 1.8)">
          <circle className="r" cx="18" cy="12" r="8.5" />
          <ellipse className="r" cx="18" cy="21" rx="10" ry="4" />
        </g>
        <g className="trazo">
          <path className="t" d="M18 24 L18 39" />
          <ellipse className="v t" cx="18" cy="20.5" rx="10" ry="4.2" />
          <path className="t" d="M13 18 L12 11 C12 6 24 6 24 11 L23 18" />
          <ellipse className="r t" cx="18" cy="9" rx="7.5" ry="4" />
        </g>
      </g>
    </svg>
  )
}
