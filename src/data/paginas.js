// Orden de las páginas del fanzine. El orden aquí define "pasar página".
export const PAGINAS = [
  { path: '/', titulo: 'Portada' },
  { path: '/indice', titulo: 'Índice' },
  { path: '/carta', titulo: 'Carta', numeral: 'I', sub: 'lo que no siempre digo en voz alta', icono: 'lirio' },
  { path: '/recuerdos', titulo: 'Recuerdos', numeral: 'II', sub: 'un pequeño archivo de lo nuestro', icono: 'huella' },
  { path: '/abrelo-cuando', titulo: 'Ábrelo cuando…', numeral: 'III', sub: 'cartas para los días que hagan falta', icono: 'corazon' },
  { path: '/playlist', titulo: 'Lado A', numeral: 'IV', sub: 'nuestra playlist', icono: 'casete' },
  { path: '/fin', titulo: 'Fin', sub: 'o mejor dicho, continuará', icono: 'hueso' },
]

export const pad = (n) => String(n).padStart(2, '0')
