import { useRef, useState } from 'react'
import { contenido } from '../data/contenido'
import CofreSecreto from '../components/CofreSecreto'
import { Corazon, Lirio, Salchicha } from '../components/Doodles'
import { EnlacePagina } from '../components/navegacion'

export default function Fin() {
  const { fin, yo, fechaLarga } = contenido
  const [corazones, setCorazones] = useState([])
  const [mimos, setMimos] = useState(false)
  const id = useRef(0)
  const timer = useRef(null)

  const acariciar = () => {
    const nuevos = Array.from({ length: 3 }, () => ({
      id: id.current++,
      x: Math.round(Math.random() * 60 - 30),
      r: Math.round(Math.random() * 50 - 25),
      d: Math.round(Math.random() * 200),
    }))
    setCorazones((c) => [...c, ...nuevos])
    setTimeout(() => setCorazones((c) => c.filter((h) => !nuevos.includes(h))), 2000)
    setMimos(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMimos(false), 1600)
  }

  return (
    <section className="fin">
      <h1 className="fin-titulo entra">
        Fin
        <span className="fin-continua">(o mejor dicho: continuará…)</span>
      </h1>

      <div className="fin-escena entra" style={{ '--i': 2 }}>
        <button className="fin-perro" onClick={acariciar} aria-label="Acariciar al perrito">
          <Salchicha largo={110} vivo colaRapida={mimos} />
          <Lirio className="fin-lirio" />
        </button>
        {corazones.map((c) => (
          <Corazon
            key={c.id}
            className="corazon-flota"
            style={{ '--x': `${c.x}px`, '--r': `${c.r}deg`, animationDelay: `${c.d}ms` }}
          />
        ))}
        <p className="mano pista">(acarícialo)</p>
      </div>

      <div className="fin-mensaje entra" style={{ '--i': 3 }}>
        {fin.mensaje.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <p className="mano firma-nombre">— {yo}</p>
      </div>

      <CofreSecreto />

      <div className="colofon entra" style={{ '--i': 5 }}>
        <p>
          <strong>Colofón.</strong> Esta edición se imprimió en dos tintas, rosa y verde, sobre papel crema.
          El perrito salchicha y los lirios se dibujaron trazo por trazo para esta edición.
        </p>
        <p>
          Tiraje: 1 ejemplar. Hecho por {yo} su futuro esposo para mi niña hermosa, el {fechaLarga}.
        </p>
      </div>

      <EnlacePagina to="/" className="boton-ticket entra" style={{ '--i': 6 }}>
        <span>
          volver a la portada <i aria-hidden="true">↺</i>
        </span>
      </EnlacePagina>
    </section>
  )
}
