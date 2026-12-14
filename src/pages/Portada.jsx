import { contenido } from '../data/contenido'
import { Lirio, Matasellos, RamitaLirio, Salchicha } from '../components/Doodles'
import { EnlacePagina } from '../components/navegacion'

export default function Portada() {
  const { portada, ella, fechaCorta } = contenido
  return (
    <section className="portada">
      <div className="portada-meta entra">
        <span>Vol. 1 — N.º 01</span>
        <span>Edición especial</span>
        <span>Tiraje: 1 ejemplar</span>
      </div>

      <div className="portada-escena">
        <div className="portada-fecha" data-texto={fechaCorta} aria-hidden="true">
          {fechaCorta}
        </div>
        <RamitaLirio vivo className="portada-ramita entra" style={{ '--i': 3 }} />

        <p className="mano portada-para entra" style={{ '--i': 1 }}>
          para {ella},
        </p>
        <h1 className="portada-titulo entra" style={{ '--i': 2 }}>
          <span className="l1">{portada.linea1}</span>
          <span className="l2">
            {portada.linea2}
            <Salchicha zzz vivo largo={58} className="portada-salchicha" />
          </span>
        </h1>
      </div>

      <div className="portada-pie entra" style={{ '--i': 4 }}>
        <p className="portada-bajada">{portada.bajada}</p>

        <EnlacePagina to="/indice" className="boton-ticket">
          <span>
            abrir <i aria-hidden="true">→</i>
          </span>
        </EnlacePagina>

        <div className="portada-correo" aria-hidden="true">
          <div className="sello-sombra">
            <div className="sello">
              <div className="sello-interior">
                <span className="sello-valor">1</span>
                <Lirio className="sello-lirio" />
                <span className="sello-texto">correo de amor</span>
              </div>
            </div>
          </div>
          <Matasellos className="portada-matasellos" />
        </div>
      </div>
    </section>
  )
}
