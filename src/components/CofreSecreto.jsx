import { useEffect, useRef, useState } from 'react'
import { contenido } from '../data/contenido'
import { Cofre } from './Doodles'

const FOTOS_COFRE = Object.entries(
  import.meta.glob('../personal/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
    eager: true,
    import: 'default',
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src)

export default function CofreSecreto() {
  const { cofre } = contenido
  const [abierto, setAbierto] = useState(false)
  const [desbloqueado, setDesbloqueado] = useState(false)
  const [entrada, setEntrada] = useState('')
  const [error, setError] = useState(false)
  const [fotoActiva, setFotoActiva] = useState(null)
  const dialogo = useRef(null)

  useEffect(() => {
    const d = dialogo.current
    if (!d) return
    if (abierto && !d.open) d.showModal()
    if (!abierto && d.open) d.close()
  }, [abierto])

  const cerrar = () => {
    setAbierto(false)
    setFotoActiva(null)
    setEntrada('')
    setError(false)
  }

  const intentarAbrir = (e) => {
    e.preventDefault()
    if (entrada.trim().toLowerCase() === cofre.clave.trim().toLowerCase()) {
      setDesbloqueado(true)
      setError(false)
      setEntrada('')
    } else {
      setError(true)
    }
  }

  const mover = (delta) => {
    setFotoActiva((i) => (i + delta + FOTOS_COFRE.length) % FOTOS_COFRE.length)
  }

  return (
    <div className="cofre-bloque entra" style={{ '--i': 4 }}>
      <button
        type="button"
        className="cofre-trigger"
        onClick={() => setAbierto(true)}
        aria-label={cofre.aviso}
      >
        <Cofre abierto={desbloqueado} className="cofre-svg" />
        <span className="cofre-aviso">{cofre.aviso}</span>
      </button>

      <dialog
        ref={dialogo}
        className="cofre-dialogo"
        onClose={cerrar}
        onClick={(e) => e.target === e.currentTarget && cerrar()}
        onKeyDown={(e) => {
          if (fotoActiva === null) return
          if (e.key === 'ArrowRight') mover(1)
          if (e.key === 'ArrowLeft') mover(-1)
        }}
      >
        {abierto && (
          <div className="cofre-caja">
            <div className="cofre-barra">
              <button type="button" className="boton-texto cofre-cerrar" onClick={cerrar}>
                cerrar ✕
              </button>
            </div>

            {!desbloqueado ? (
              <div className="cofre-bloqueado">
                <Cofre className="cofre-modal-svg" />
                <p className="cofre-aviso">{cofre.aviso}</p>
                <form className="cofre-form" onSubmit={intentarAbrir}>
                  <input
                    type="password"
                    className="cofre-input"
                    value={entrada}
                    onChange={(e) => {
                      setEntrada(e.target.value)
                      if (error) setError(false)
                    }}
                    placeholder="contraseña"
                    autoComplete="off"
                    aria-label="Contraseña"
                    autoFocus
                  />
                  <button type="submit" className="boton-ticket">
                    <span>abrir</span>
                  </button>
                </form>
                {error && (
                  <p className="cofre-error" role="alert">
                    contraseña incorrecta
                  </p>
                )}
              </div>
            ) : fotoActiva !== null ? (
              <div className="cofre-zoom">
                <img src={FOTOS_COFRE[fotoActiva]} alt="" />
                <div className="cofre-zoom-controles">
                  <button type="button" className="boton-texto" onClick={() => mover(-1)} aria-label="Anterior">
                    ←
                  </button>
                  <button type="button" className="boton-texto" onClick={() => setFotoActiva(null)}>
                    volver
                  </button>
                  <button type="button" className="boton-texto" onClick={() => mover(1)} aria-label="Siguiente">
                    →
                  </button>
                </div>
              </div>
            ) : (
              <div className="cofre-contenido">
                <h2 className="cofre-titulo">{cofre.titulo}</h2>
                <div className="cofre-galeria">
                  {FOTOS_COFRE.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      className="cofre-foto"
                      onClick={() => setFotoActiva(i)}
                      aria-label={`Ver imagen ${i + 1}`}
                    >
                      <img src={src} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </dialog>
    </div>
  )
}
