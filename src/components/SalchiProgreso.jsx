import { useEffect, useRef, useState } from 'react'
import { LirioG, SalchichaG } from './Doodles'

/* Anima suavemente un número hacia su objetivo */
function useTween(objetivo, duracion = 1100) {
  const [valor, setValor] = useState(objetivo)
  const actual = useRef(objetivo)
  useEffect(() => {
    const desde = actual.current
    const inicio = performance.now()
    let raf
    const paso = (t) => {
      const k = Math.min(1, (t - inicio) / duracion)
      const e = 1 - Math.pow(1 - k, 3)
      actual.current = desde + (objetivo - desde) * e
      setValor(actual.current)
      if (k < 1) raf = requestAnimationFrame(paso)
    }
    raf = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(raf)
  }, [objetivo, duracion])
  return valor
}

/* La barra de progreso es un perrito salchicha: cuanto más lees, más largo.
   En la última página su nariz llega a oler el lirio. */
export default function SalchiProgreso({ valor }) {
  const MIN = 34
  const MAX = 236
  const objetivo = MIN + valor * MAX
  const largo = useTween(objetivo)
  const andando = Math.abs(largo - objetivo) > 0.8
  const ancho = 30 + MIN + MAX + 62 + 34
  const meta = ancho - 30

  return (
    <svg
      className="doodle salchi-progreso"
      viewBox={`0 0 ${ancho} 96`}
      role="img"
      aria-label={`Has leído el ${Math.round(valor * 100)} % del fanzine`}
    >
      <g filter="url(#garabato)">
        <path className="t fino suelo" d={`M2 90 L${ancho - 2} 90`} />
        <path className="t" d={`M${meta} 90 C${meta - 2} 78 ${meta + 2} 70 ${meta} 58`} />
        <path className="t fino" d={`M${meta} 80 C${meta + 8} 76 ${meta + 12} 70 ${meta + 13} 64`} />
        <g transform={`translate(${meta} 50) scale(.36)`}>
          <LirioG />
        </g>
        <SalchichaG largo={largo} andando={andando} />
      </g>
    </svg>
  )
}
