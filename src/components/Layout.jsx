import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import { contenido } from '../data/contenido'
import { pad } from '../data/paginas'
import { DefsGarabato } from './Doodles'
import { usePaso } from './navegacion'
import { Reproductor } from './Reproductor'
import SalchiProgreso from './SalchiProgreso'

export default function Layout() {
  const contenedor = useRef(null)
  const { indice, total, anterior, siguiente, ir } = usePaso()

  // Flechas del teclado para pasar página
  useEffect(() => {
    const onKey = (e) => {
      if (document.querySelector('dialog[open]')) return
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowRight' && siguiente) ir(siguiente.path)
      if (e.key === 'ArrowLeft' && anterior) ir(anterior.path)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [anterior, siguiente, ir])

  return (
    <div className="zine" ref={contenedor}>
      <DefsGarabato />

      <header className="cabecera">
        <span>N.º 01 — Edición de aniversario</span>
        <span className="cabecera-centro">{contenido.fechaLarga}</span>
        <span>
          p. {pad(indice)} / {pad(total - 1)}
        </span>
      </header>

      <main className="hoja">
        <Outlet />
      </main>

      <footer className="pie">
        <button
          className="pie-boton"
          onClick={() => anterior && ir(anterior.path)}
          disabled={!anterior}
          aria-label="Página anterior"
        >
          ← <span className="pie-texto">volver</span>
        </button>
        <SalchiProgreso valor={indice / (total - 1)} />
        <button
          className="pie-boton"
          onClick={() => siguiente && ir(siguiente.path)}
          disabled={!siguiente}
          aria-label="Página siguiente"
        >
          <span className="pie-texto">pasar página</span> →
        </button>
      </footer>

      <Reproductor contenedor={contenedor} />
      <ScrollRestoration />
    </div>
  )
}
