import { contenido } from '../data/contenido'
import { RamitaLirio } from '../components/Doodles'

export default function Carta() {
  const { carta, yo } = contenido
  return (
    <article className="carta">
      <header className="cap-cabecera carta-cabecera">
        <p className="kicker entra">Capítulo I · Carta</p>
        <h1 className="titulo-seccion entra" style={{ '--i': 1 }}>
          {carta.titulo}
        </h1>
        <div className="carta-prensada entra" style={{ '--i': 3 }} aria-hidden="true">
          <RamitaLirio />
          <span className="cinta" />
        </div>
      </header>

      <div className="carta-cuerpo entra" style={{ '--i': 2 }}>
        {carta.parrafos.map((p, i) => (
          <div className="carta-bloque" key={i}>
            <p className={i === 0 ? 'capitular' : undefined}>{p.texto}</p>
            {p.nota && <aside className="mano nota-margen">{p.nota}</aside>}
          </div>
        ))}
        <p className="firma">
          <span className="mano firma-linea">{carta.firma}</span>
          <span className="mano firma-nombre">{yo}</span>
        </p>
      </div>
    </article>
  )
}
