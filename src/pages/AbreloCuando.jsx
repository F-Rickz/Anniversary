import { useEffect, useRef, useState } from 'react'
import { contenido } from '../data/contenido'
import { ICONOS } from '../components/Doodles'

const ROT = [-1.6, 1.2, 1.8, -1.2]
const CLAVE = 'aniversario-cartas-leidas'

function Sobre({ carta, abierto, leida, onAbrir, rot }) {
  const Sello = ICONOS[carta.sello] ?? ICONOS.lirio
  return (
    <li className={`sobre-item entra${leida ? ' leida' : ''}`} style={{ '--rot': `${rot}deg` }}>
      <button className={`sobre${abierto ? ' abierto' : ''}`} onClick={onAbrir} aria-label={`Abrir carta: ábrelo cuando ${carta.cuando}`}>
        <span className="sobre-fondo" />
        <span className="sobre-carta" />
        <svg className="doodle sobre-frente" viewBox="0 0 160 100" aria-hidden="true">
          <g filter="url(#garabato)">
            <path className="papel" d="M0 34 L80 70 L160 34 L160 100 L0 100 Z" />
            <path className="t" d="M1 34 L80 70 L159 34" />
            <path className="t fino" d="M3 97 L68 63 M157 97 L92 63" />
          </g>
        </svg>
        <svg className="doodle sobre-solapa" viewBox="0 0 160 62" aria-hidden="true">
          <g filter="url(#garabato)">
            <path className="r" d="M0 0 L160 0 L80 62 Z" />
            <path className="t" d="M1 1 L80 61 L159 1" />
          </g>
        </svg>
        <span className="sobre-sello">
          <Sello />
        </span>
      </button>
      <p className="sobre-k">Ábrelo cuando…</p>
      <p className="mano sobre-cuando">{carta.cuando}</p>
      {leida && <p className="sobre-leida">ya la leíste ✓</p>}
    </li>
  )
}

export default function AbreloCuando() {
  const { abreloCuando, yo } = contenido
  const [abriendo, setAbriendo] = useState(null)
  const [leyendo, setLeyendo] = useState(null)
  const [leidas, setLeidas] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CLAVE)) ?? []
    } catch {
      return []
    }
  })
  const dialogo = useRef(null)

  useEffect(() => {
    if (abriendo === null) return
    const t = setTimeout(() => setLeyendo(abriendo), 750)
    return () => clearTimeout(t)
  }, [abriendo])

  useEffect(() => {
    const d = dialogo.current
    if (leyendo && !d.open) d.showModal()
  }, [leyendo])

  const cerrar = () => {
    if (leyendo && !leidas.includes(leyendo)) {
      const nuevas = [...leidas, leyendo]
      setLeidas(nuevas)
      localStorage.setItem(CLAVE, JSON.stringify(nuevas))
    }
    setLeyendo(null)
    setAbriendo(null)
  }

  const carta = abreloCuando.cartas.find((c) => c.id === leyendo)

  return (
    <section className="abrelo">
      <header className="cap-cabecera">
        <p className="kicker entra">Capítulo III · Cartas</p>
        <h1 className="titulo-seccion entra" style={{ '--i': 1 }}>
          {abreloCuando.titulo}
        </h1>
        <p className="mano entra" style={{ '--i': 2 }}>
          {abreloCuando.bajada}
        </p>
      </header>

      <ul className="sobres">
        {abreloCuando.cartas.map((c, i) => (
          <Sobre
            key={c.id}
            carta={c}
            rot={ROT[i % ROT.length]}
            abierto={abriendo === c.id}
            leida={leidas.includes(c.id)}
            onAbrir={() => setAbriendo(c.id)}
          />
        ))}
      </ul>

      <dialog
        ref={dialogo}
        className="carta-abierta"
        onClose={cerrar}
        onClick={(e) => e.target === e.currentTarget && dialogo.current.close()}
      >
        {carta && (
          <div className="hoja-rayada">
            <p className="sobre-k">Ábrelo cuando…</p>
            <h2 className="mano hoja-titulo">{carta.cuando}</h2>
            {carta.parrafos.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="mano hoja-firma">— {yo}</p>
            <button className="boton-texto hoja-cerrar" onClick={() => dialogo.current.close()}>
              doblar la carta ✕
            </button>
          </div>
        )}
      </dialog>
    </section>
  )
}
