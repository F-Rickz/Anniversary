import { contenido } from '../data/contenido'
import { Casete, Salchicha } from '../components/Doodles'
import { idPlaylist, SlotReproductor } from '../components/Reproductor'

export default function Playlist() {
  const { playlist, fechaCorta } = contenido
  return (
    <section className="playlist">
      <header className="cap-cabecera">
        <p className="kicker entra">Capítulo IV · Lado A</p>
        <h1 className="titulo-seccion entra" style={{ '--i': 1 }}>
          {playlist.titulo}
        </h1>
        <p className="mano entra" style={{ '--i': 2 }}>
          {playlist.bajada}
        </p>
      </header>

      <div className="playlist-grid">
        <div className="playlist-arte entra" style={{ '--i': 3 }}>
          <Casete etiqueta={playlist.etiqueta} />
          <div className="playlist-gato">
            <Salchicha gato vivo largo={44} />
            <span className="mano miau">miau</span>
          </div>
        </div>

        <div className="jcard entra" style={{ '--i': 4 }}>
          <div className="jcard-lomo" aria-hidden="true">
            <span>{playlist.etiqueta}</span>
            <span>{fechaCorta}</span>
          </div>
          {idPlaylist ? (
            <SlotReproductor className="slot" />
          ) : (
            <div className="slot slot-vacio">
              <p className="sobre-k">Aquí va la playlist</p>
              <p>
                Cuando la tengas lista: en Spotify abre la playlist → <b>···</b> → <b>Compartir</b> →{' '}
                <b>Copiar enlace</b>, y pégalo en <code>spotifyPlaylist</code> dentro de{' '}
                <code>src/data/contenido.js</code>.
              </p>
              <p className="mano">(este mensaje desaparece solo)</p>
            </div>
          )}
        </div>
      </div>

      {playlist.notas?.length > 0 && (
        <ol className="notas-canciones">
          {playlist.notas.map((n, i) => (
            <li key={i} className="entra" style={{ '--i': i + 5 }}>
              <span className="nota-cancion">{n.cancion}</span>
              <p>{n.nota}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
