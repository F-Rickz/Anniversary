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
        texto: `U ltimamente las palabras cuestan más en salir y cuesta encontrar que otro termino, palabra, cumplido o apodo decirte o colocarte para que nunca te aburrieses de mis ganas de hacerte saber que te quiero, pero ni con todos los Te amo pronunciados en todos los idiomas que existen me son suficientes para que lo entiendas.`,
        nota: '❤',
      },
      {
        texto: `Incluso en aquellos momentos en donde todo es dificil podemos ser, vivir y estar acompañandonos el uno al otro sin presión o sin alteración porque confio plenamente en tus palabras y tus acciones; confianza en tu amor y tu esencia como una persona llena de amor y paciencia (aunque debatible si, me tienes mucha paciencia PERO A MI). Quisiera ser creyente nada más porque no me creo haber encontrado a alguien como vos o mejor dicho, a vos...`,
      },
      {
        texto: `Con todo y mi escepticismo... Puedo creer a mi forma que sucedió por una razón y sea cual sea, me hace feliz y quisiera hacer lo mismo por ti y compartirlo contigo para saber que nos deparara la vida. Quiero conocer que somos capaces de aprender y enseñarnos el uno al otro. Gracias le doy a Dios porque te hizo tan semejante a su imagen y gracias a ti por tener la fuerza de voluntad de seguir viviendo un poco más para poder encontrarte.`,
        nota: '❤',
      },
      {
        texto: `Te quiero ❤ / Cantares 4:9`,
      },
    ],
    firma: 'tuyo, siempre y hasta en la otra vida —',
  },

  /* ---------- Capítulo II · Recuerdos ----------
     tipo: 'sticker' hace que la imagen se "imprima" sobre el papel
     (ideal para dibujos con fondo blanco). */
  recuerdos: {
    titulo: 'Recuerdos',
    bajada: 'esto puede ir creciendo...',
    fotos: [
      { src: fotoDandelions, pie: 'Es como un abrazo a mi corazón que me llena de calma', alt: 'Ilustración: una chica riendo mientras acaricia la cabeza de un chico' },
      { src: fotoMinecraft, pie: 'nosotros 🤍', alt: 'Pareja dibujada sobre un paisaje de Minecraft con girasoles' },
      { src: fotoFlores, pie: 'Como se ven mis mañanas contigo', alt: 'Chica sonriendo en un campo de flores rosadas' },
      { src: fotoPicnic, pie: 'Incluso a la distancia, te siento a mi lado', alt: 'Picnic bajo cerezos en Minecraft' },
      { src: fotoCaminata, pie: 'Aunque no estás conmigo, te llevo a todos lados a donde voy', alt: 'Pareja caminando de noche por una calle' },
      { src: fotoAbrazo, pie: 'Aunque aveces da miedo, porque no quiero soltarte...', alt: 'Dibujo de dos personajes abrazándose', tipo: 'sticker' },
    ],
    tableros: [
      {
        etiqueta: 'Tablero 01',
        titulo: 'Cómo nos veo a nosotros :3',
        descripcion: 'Todo lo que me recuerda a nosotros.',
        url: 'https://pin.it/3o3PeCDDg', // <- pega aquí el enlace del primer tablero de Pinterest
      },
      {
        etiqueta: 'Tablero 02',
        titulo: ' matching icons',
        descripcion: 'Ideas de icons para compartir y usar juntos porque los guardo a cada rato.',
        url: 'https://pin.it/14hMn1MnA', // <- pega aquí el enlace del segundo tablero de Pinterest
      },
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
          `Confio, elijo confiar en tu fuerza y tu destreza como hija de Dios. Ha de ser raro para ti como alguien quien no es continuo contigo en la palabra de Dios te diga algo asi, pero elijo creer. Caeras, lloraras y pasará de todo; Te levantarás, sonreiras y superarás cada obstaculo porque ya sea en la calma o en la tormenta, te superas a ti misma cada día. Dios es el único que sabria en este momento lo orgulloso que me siento de ti, que se siente él, y que incluso en tus peores momentos siempre logres aclarar tu vida reafirmando en voz alta que eres su hija. No son expectativas, no es una peticion o una regla que seas o debas ser asi, solo eres. Y precisamentes porque ERES, es que tanto el como yo te amamos. `,
          `salmos 91:4-5`,
        ],
      },
      {
        id: 'abrazo',
        cuando: 'necesites un abrazo',
        sello: 'corazon',
        parrafos: [`Todo estará bien, ya no estás sola. Y nunca más lo estarás porque me aseguraré de que nunca dejes de confiar en él y ni de ti; confia en ti misma tanto como el hace contigo. Gracias por esforzarte tanto, toma de mi mano aunque yo no pueda estar allí <3 - Proverbios 31:11`],
      },
      {
        id: 'reir',
        cuando: 'quieras reírte',
        sello: 'hueso',
        parrafos: [`Te debo la cachapa, no todo se puede. Habia una vez un pollito que respiraba por el culo, se sentó y se murió. - proverbios 31:29 :)`],
      },
      {
        id: 'dormir',
        cuando: 'no puedas dormir',
        sello: 'huella',
        parrafos: [`Incluso si no puedo llegar a estar presente durante nuestras llamadas nocturnas para poder estar junto a ti, quiero que sepas que encuentro el descanso pensando en tu ser, gracias porque muchas veces me has ayudado a encontrar la paz. Por medio de ti, incluso al más perdido Dios se le acercará. - proverbios 31:29`],
      },
    ],
  },

  /* ---------- Lado A · Playlist ---------- */
  playlist: {
    titulo: 'Nuestra playlist',
    bajada: 'Puede expandirse más <3 ',
    etiqueta: 'lado A · nosotros',
    // Opcional: por qué elegiste algunas canciones (puedes borrar o añadir)
    notas: [
      { cancion: 'Scott and Zelda - BIBI', nota: 'Vos sabes porque está es mi favorita ❤' },
      { cancion: `Maybe It's not our fault - Yerin Baek`, nota: `Por encima de cualquier cosa, siempre te elegire. 🤍` },
      { cancion: 'Windy summer - Anri', nota: 'Sabes que decirme para subirme el animo c:' },
      { cancion: `Communication - Junko Yagami`, nota: `Si amarte es facíl, no me puedo imaginar lo tranquilo que es hablar contigo...` },
      
    ],
  },

  /* ---------- Fin ---------- */
  fin: {
    mensaje: [
      `Te amo mi princesa, Felíz aniversario! ❤❤❤ `,
    ],
  },

  /* ---------- Cofre secreto (en la página Fin) ----------
     Cambia `clave` por la contraseña que quieras (no distingue mayúsculas
     ni espacios al principio o al final). Las fotos se cargan solas de src/personal. */
  cofre: {
    clave: '1412',
    aviso: 'abrir bajo su propio riesgo',
    titulo: 'Nuestros hijos van a salir hermosos eso si xd',
  },
}
