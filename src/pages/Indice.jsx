import { ICONOS, Salchicha } from '../components/Doodles'
import { EnlacePagina } from '../components/navegacion'
import { PAGINAS, pad } from '../data/paginas'

export default function Indice() {
  return (
    <section className="indice">
      <header className="cap-cabecera">
        <p className="kicker entra">Contenido</p>
        <h1 className="titulo-seccion entra" style={{ '--i': 1 }}>
          Índice
        </h1>
        <p className="mano nota-indice entra" style={{ '--i': 2 }}>
          (puedes leerlo en orden o saltar, aquí no hay reglas)
        </p>
      </header>

      <ol className="indice-lista">
        {PAGINAS.map((p, i) => ({ ...p, num: i }))
          .filter((p) => p.num > 1)
          .map((p, k) => {
            const Icono = ICONOS[p.icono]
            return (
              <li key={p.path} className="entra" style={{ '--i': k + 3 }}>
                <EnlacePagina to={p.path} className="indice-item">
                  <span className="indice-num">{p.numeral ?? '—'}</span>
                  <span className="indice-icono">{Icono && <Icono />}</span>
                  <span className="indice-texto">
                    <span className="indice-titulo">{p.titulo}</span>
                    <span className="indice-sub">{p.sub}</span>
                  </span>
                  <span className="indice-puntos" aria-hidden="true" />
                  <span className="indice-pag">p. {pad(p.num)}</span>
                </EnlacePagina>
              </li>
            )
          })}
      </ol>

      <figure className="indice-perro entra" style={{ '--i': 9 }}>
        <Salchicha largo={260} />
        <figcaption className="mano">una salchicha muy larga, como mi lista de razones para quererte</figcaption>
      </figure>
    </section>
  )
}
