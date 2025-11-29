import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainApp from './pages/MainApp.tsx'
import About from './pages/settings/About.tsx'
import Notes from './pages/Notes'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainApp />,
  },
  {
    path: '/settings/about',
    element: <About />,
  },
  {
    path: '/notes',
    element: <Notes />,
  },
])

function AppRouter() {
  return <RouterProvider router={router} />
}

export default AppRouter