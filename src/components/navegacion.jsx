import { useCallback } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { PAGINAS } from '../data/paginas'

const marcarDireccion = (desde, hasta) => {
  document.documentElement.dataset.dir = hasta < desde ? 'prev' : 'next'
}

export function usePaso() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const indice = Math.max(0, PAGINAS.findIndex((p) => p.path === pathname))

  const ir = useCallback(
    (to) => {
      marcarDireccion(indice, PAGINAS.findIndex((p) => p.path === to))
      navigate(to, { viewTransition: true })
    },
    [navigate, indice],
  )

  return {
    indice,
    total: PAGINAS.length,
    anterior: PAGINAS[indice - 1],
    siguiente: PAGINAS[indice + 1],
    ir,
  }
}

/* Enlace que "pasa la página" con transición, en la dirección correcta */
export function EnlacePagina({ to, children, onClick, ...props }) {
  const { indice } = usePaso()
  return (
    <Link
      to={to}
      viewTransition
      onClick={(e) => {
        marcarDireccion(indice, PAGINAS.findIndex((p) => p.path === to))
        onClick?.(e)
      }}
      {...props}
    >
      {children}
    </Link>
  )
}
