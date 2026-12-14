/* ==========================================================================
   Reproductor de Spotify PERSISTENTE
   El iframe vive en el Layout, así que la música no se corta al pasar página.
   - En la página "Lado A" se acopla dentro del casete/J-card (grande).
   - En el resto de páginas queda como un mini reproductor flotante.
   ========================================================================== */
import { createContext, useContext, useLayoutEffect, useRef, useState } from 'react'
import { contenido } from '../data/contenido'
import { MiniCasete } from './Doodles'

const Ctx = createContext({ slot: null, setSlot: () => {} })

export function ReproductorProvider({ children }) {
  const [slot, setSlot] = useState(null)
  return <Ctx.Provider value={{ slot, setSlot }}>{children}</Ctx.Provider>
}

export const idPlaylist = (() => {
  const v = (contenido.spotifyPlaylist || '').trim()
  if (!v) return ''
  const m = v.match(/playlist[/:]([A-Za-z0-9]+)/)
  return m ? m[1] : v
})()

/* Hueco donde se acopla el reproductor en la página de la playlist */
export function SlotReproductor({ className = '' }) {
  const { setSlot } = useContext(Ctx)
  const ref = useRef(null)
  useLayoutEffect(() => {
    setSlot(ref.current)
    return () => setSlot(null)
  }, [setSlot])
  return <div ref={ref} className={className} />
}

export function Reproductor({ contenedor }) {
  const { slot } = useContext(Ctx)
  const [abierto, setAbierto] = useState(false)
  const [pos, setPos] = useState(null)

  useLayoutEffect(() => {
    if (!slot || !contenedor.current) {
      setPos(null)
      return
    }
    const medir = () => {
      const a = slot.getBoundingClientRect()
      const b = contenedor.current.getBoundingClientRect()
      setPos({ top: a.top - b.top, left: a.left - b.left, width: a.width, height: a.height })
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(slot)
    ro.observe(contenedor.current)
    window.addEventListener('resize', medir)
    document.fonts?.ready.then(medir)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', medir)
    }
  }, [slot, contenedor])

  if (!idPlaylist) return null
  const acoplado = !!pos

  return (
    <div
      className={`reproductor ${acoplado ? 'acoplado' : 'flotante'}${abierto ? ' abierto' : ''}`}
      style={acoplado ? pos : undefined}
    >
      <div className="reproductor-marco" inert={!acoplado && !abierto}>
        <iframe
          title="Nuestra playlist en Spotify"
          src={`https://open.spotify.com/embed/playlist/${idPlaylist}?utm_source=generator`}
          height={acoplado ? 352 : 152}
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        />
      </div>
      {!acoplado && (
        <button className="reproductor-boton" onClick={() => setAbierto((a) => !a)} aria-expanded={abierto}>
          <MiniCasete />
          {abierto ? 'esconder' : 'nuestra playlist'}
        </button>
      )}
    </div>
  )
}
