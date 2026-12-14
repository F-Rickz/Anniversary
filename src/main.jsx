import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createHashRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Layout from './components/Layout.jsx'
import { ReproductorProvider } from './components/Reproductor.jsx'
import Portada from './pages/Portada.jsx'
import Indice from './pages/Indice.jsx'
import Carta from './pages/Carta.jsx'
import Recuerdos from './pages/Recuerdos.jsx'
import AbreloCuando from './pages/AbreloCuando.jsx'
import Playlist from './pages/Playlist.jsx'
import Fin from './pages/Fin.jsx'

// HashRouter: funciona en cualquier hosting gratuito (Netlify, Vercel,
// GitHub Pages) sin configurar nada, incluso si recargas la página.
const router = createHashRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Portada /> },
      { path: 'indice', element: <Indice /> },
      { path: 'carta', element: <Carta /> },
      { path: 'recuerdos', element: <Recuerdos /> },
      { path: 'abrelo-cuando', element: <AbreloCuando /> },
      { path: 'playlist', element: <Playlist /> },
      { path: 'fin', element: <Fin /> },
      { path: '*', element: <Portada /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReproductorProvider>
      <RouterProvider router={router} />
    </ReproductorProvider>
  </StrictMode>,
)
