/* ==========================================================================
   CONTENIDO DE LA PÁGINA
   --------------------------------------------------------------------------
   Todo lo que tienes que escribir o cambiar está aquí. No hace falta tocar
   el diseño: cambias los textos, guardas y la página se actualiza sola.

   - Cada párrafo va entre comillas invertidas `así`, separado por comas.
   - Puedes añadir todos los párrafos que quieras (son textos largos, la
     columna de lectura está pensada para eso).
   ========================================================================== */

import fotoDandelions from '../icons/Dandelions song anime edit.jpg'
import fotoMinecraft from '../icons/descarga (1).jpg'
import fotoPicnic from '../icons/descarga (2).jpg'
import fotoFlores from '../icons/descarga (3).jpg'
import fotoCaminata from '../icons/descarga.jpg'
import fotoAbrazo from '../icons/sss.jpg'

export const contenido = {
  /* ---------- Datos generales ---------- */
  ella: 'mi niña', //            <- su nombre o su apodo
  yo: 'Ricardo',
  fechaCorta: '14 · 12',
  fechaLarga: '14 de diciembre de 2026',

  /* ---------- Spotify ----------
     En Spotify: abre la playlist → ··· → Compartir → Copiar enlace.
     Pega aquí el enlace completo (o solo el ID). Déjalo vacío si aún no está. */
  spotifyPlaylist: 'https://open.spotify.com/playlist/4XBBF6qPUpYmqr32cxtSDb?si=6KGN0Q__Rfq4_kGny5F7Ew&utm_source=copy-link&pi=AYgrEtNaTGqTy&sci=spotify%3Acard-config%3A6Fcj6DPmOZaQeWhc8YHbNz',

  /* ---------- Portada ---------- */
  portada: {
    linea1: 'Nuestro',
    linea2: 'aniversario',
    bajada:
      'Una pequeña publicación hecha a mano, con siete páginas y una sola lectora.',
  },

  /* ---------- Capítulo I · Carta ---------- */
  carta: {
    titulo: 'Lo que no siempre sé decir en voz alta',
    parrafos: [
      {
        texto: `Aquí empieza tu carta. Este primer párrafo lleva una letra capital grande en rosa, como en los libros antiguos, así que empieza con una frase que te guste mucho. Escribe con calma: esta columna está pensada para leerse cómoda, sin prisa, como se lee algo en papel.`,
        nota: 'esto lo escribí pensando en ti',
      },
      {
        texto: `Segundo párrafo. Puedes contar cómo empezó todo, qué pensaste la primera vez, o esa cosa pequeña que hace ella y que nadie más nota. Los textos pueden ser tan largos como quieras; la página crece con ellos.`,
      },
      {
        texto: `Cada párrafo puede llevar una "nota" opcional: aparece escrita a mano en el margen (en el celular aparece debajo). Sirve para comentarios pequeños, chistes internos o un "te amo" suelto.`,
        nota: '¿ves? una nota al margen',
      },
      {
        texto: `Último párrafo. Cierra como quieras. Debajo aparece tu firma, escrita a mano.`,
      },
    ],
    firma: 'tuyo, siempre —',
  },

  /* ---------- Capítulo II · Recuerdos ----------
     tipo: 'sticker' hace que la imagen se "imprima" sobre el papel
     (ideal para dibujos con fondo blanco). */
  recuerdos: {
    titulo: 'Recuerdos',
    bajada: 'esto puede ir creciendo...',
    fotos: [
      { src: fotoDandelions, pie: 'i feel okay when i see you smile', alt: 'Ilustración: una chica riendo mientras acaricia la cabeza de un chico' },
      { src: fotoMinecraft, pie: 'nosotros, versión cubo', alt: 'Pareja dibujada sobre un paisaje de Minecraft con girasoles' },
      { src: fotoFlores, pie: 'así te veo yo', alt: 'Chica sonriendo en un campo de flores rosadas' },
      { src: fotoPicnic, pie: 'picnic pendiente (es una promesa)', alt: 'Picnic bajo cerezos en Minecraft' },
      { src: fotoCaminata, pie: 'cualquier calle, si es contigo', alt: 'Pareja caminando de noche por una calle' },
      { src: fotoAbrazo, pie: 'abrazos de este tipo, siempre', alt: 'Dibujo de dos personajes abrazándose', tipo: 'sticker' },
    ],
  },

  /* ---------- Capítulo III · Ábrelo cuando… ----------
     Cada sobre es una carta larga. sello: 'lirio' | 'huella' | 'corazon' | 'hueso' */
  abreloCuando: {
    titulo: 'Ábrelo cuando…',
    bajada: 'cartas para guardar y abrir el día que hagan falta',
    cartas: [
      {
        id: 'cansada',
        cuando: 'estés cansada',
        sello: 'lirio',
        parrafos: [
          `Escribe aquí la carta para los días largos. No hace falta resolver nada: a veces basta con recordarle que puede descansar, que no tiene que poder con todo hoy.`,
          `Puedes escribir varios párrafos. El sobre queda marcado como "leído" cuando ella lo abre.`,
        ],
      },
      {
        id: 'abrazo',
        cuando: 'necesites un abrazo',
        sello: 'corazon',
        parrafos: [`Escribe aquí la carta del abrazo.`],
      },
      {
        id: 'reir',
        cuando: 'quieras reírte',
        sello: 'hueso',
        parrafos: [`Escribe aquí algo que la haga reír: un recuerdo tonto, un chiste interno, una lista de cosas absurdas.`],
      },
      {
        id: 'dormir',
        cuando: 'no puedas dormir',
        sello: 'huella',
        parrafos: [`Escribe aquí la carta para leer de noche, despacio.`],
      },
    ],
  },

  /* ---------- Lado A · Playlist ---------- */
  playlist: {
    titulo: 'Nuestra playlist',
    bajada: 'dale play y sigue leyendo <3',
    etiqueta: 'lado A · nosotros',
    // Opcional: por qué elegiste algunas canciones (puedes borrar o añadir)
    notas: [
      { cancion: 'Dandelions — Ruth B.', nota: 'Escribe aquí por qué esta canción es nuestra.' },
      { cancion: 'Otra canción', nota: 'Y aquí otra pequeña nota.' },
    ],
  },

  /* ---------- Fin ---------- */
  fin: {
    mensaje: [
      `Un párrafo corto para cerrar. Algo simple y verdadero.`,
    ],
  },
}
