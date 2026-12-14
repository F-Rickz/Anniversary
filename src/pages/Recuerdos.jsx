import { useEffect, useRef, useState } from 'react'
import { contenido } from '../data/contenido'
import { Asterisco, Chincheta } from '../components/Doodles'

const ROT = [-2.4, 1.8, -1.1, 2.2, -1.7, 1.3, -2, 1.5]

export default function Recuerdos() {
  const { recuerdos } = contenido
  const fotos = recuerdos.fotos
  const [abierta, setAbierta] = useState(null)
  const [cerrando, setCerrando] = useState(false)
  const dialogo = useRef(null)
  const cierreTimer = useRef(null)

  useEffect(() => {
    return () => clearTimeout(cierreTimer.current)
  }, [])

  useEffect(() => {
    const d = dialogo.current
    if (!d) return
    if (abierta !== null && !d.open) d.showModal()
    if (abierta === null && d.open) d.close()
  }, [abierta])

  const abrirFoto = (i) => {
    clearTimeout(cierreTimer.current)
    setCerrando(false)
    setAbierta(i)
  }

  const cerrarVisor = () => {
    if (abierta === null || cerrando) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAbierta(null)
      return
    }
    setCerrando(true)
    clearTimeout(cierreTimer.current)
    cierreTimer.current = setTimeout(() => {
      setCerrando(false)
      setAbierta(null)
    }, 360)
  }

  const mover = (delta) => setAbierta((i) => (i + delta + fotos.length) % fotos.length)

  return (
    <section className="recuerdos">
      <header className="cap-cabecera">
        <p className="kicker entra">Capítulo II · {recuerdos.titulo}</p>
        <h1 className="titulo-seccion entra" style={{ '--i': 1 }}>
          {recuerdos.titulo}
        </h1>
        <p className="mano entra" style={{ '--i': 2 }}>
          {recuerdos.bajada} <Asterisco className="asterisco-inline" />
        </p>
      </header>

      <div className="galeria">
        {fotos.map((f, i) => (
          <figure
            key={i}
            className={`foto entra${f.tipo === 'sticker' ? ' sticker' : ''}`}
            style={{ '--rot': `${ROT[i % ROT.length]}deg`, '--i': i + 3, '--cinta-rot': `${i % 2 ? 4 : -5}deg` }}
          >
            <div className="foto-papel">
              <span className={`cinta${i % 3 === 1 ? ' verde' : ''}`} aria-hidden="true" />
              <button className="foto-boton" onClick={() => abrirFoto(i)} aria-label={`Ver en grande: ${f.pie}`}>
                <img src={f.src} alt={f.alt} loading="lazy" />
              </button>
              <figcaption>{f.pie}</figcaption>
            </div>
          </figure>
        ))}
      </div>

      {recuerdos.tableros?.length > 0 && (
        <div className="tableros entra" style={{ '--i': fotos.length + 3 }}>
          <p className="kicker">Tableros · Pinterest</p>
          <h2 className="tableros-titulo">Nuestros tableros</h2>
          <div className="tableros-grid">
            {recuerdos.tableros.map((t, i) => {
              const enlace = t.url?.trim()
              return enlace ? (
                <a
                  key={i}
                  href={enlace}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tablero-card"
                >
                  <Chincheta className="tablero-pin" />
                  <span className="tablero-etiqueta">{t.etiqueta}</span>
                  <h3 className="tablero-nombre">{t.titulo}</h3>
                  <p className="tablero-desc">{t.descripcion}</p>
                  <span className="tablero-cta">abrir en Pinterest ↗</span>
                </a>
              ) : (
                <div key={i} className="tablero-card pendiente">
                  <Chincheta className="tablero-pin" />
                  <span className="tablero-etiqueta">{t.etiqueta}</span>
                  <h3 className="tablero-nombre">{t.titulo}</h3>
                  <p className="tablero-desc">{t.descripcion}</p>
                  <span className="tablero-cta pendiente"></span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      <dialog
        ref={dialogo}
        className={`visor${cerrando ? ' cerrando' : ''}`}
        onCancel={(e) => {
          e.preventDefault()
          cerrarVisor()
        }}
        onClose={() => {
          setCerrando(false)
          setAbierta(null)
        }}
        onClick={(e) => e.target === e.currentTarget && cerrarVisor()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') mover(1)
          if (e.key === 'ArrowLeft') mover(-1)
        }}
      >
        {abierta !== null && (
          <div className="visor-papel">
            <img src={fotos[abierta].src} alt={fotos[abierta].alt} />
            <div className="visor-pie">
              <button className="boton-texto" onClick={() => mover(-1)} aria-label="Anterior">
                ←
              </button>
              <p className="mano">{fotos[abierta].pie}</p>
              <button className="boton-texto" onClick={() => mover(1)} aria-label="Siguiente">
                →
              </button>
            </div>
            <button className="visor-cerrar boton-texto" onClick={cerrarVisor}>
              cerrar ✕
            </button>
          </div>
        )}
      </dialog>
    </section>
  )
}
