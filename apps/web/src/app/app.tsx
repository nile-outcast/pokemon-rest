import { lazy, Suspense } from 'react'
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'

import { routes } from '@/shared/config/routes'
import { Header } from '@/widgets/header'

// Ленивые импорты для code splitting
const HomePage = lazy(() => import('@/pages/home-page'))
const PokedexPage = lazy(() => import('@/pages/pokedex-page'))
const GenerationsPage = lazy(() => import('@/pages/generations-page'))
const NotFoundPage = lazy(() => import('@/pages/not-found-page'))

const PageLoader = () => (
  <div
    style={{
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    Loading page …
  </div>
)

function MainLayout() {
  return (
    <>
      <Header />
      <main>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
    </>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={routes.home} element={<HomePage />} />
          <Route path={routes.pokedex} element={<PokedexPage />} />
          <Route path={routes.generations} element={<GenerationsPage />} />
        </Route>
        <Route
          path="*"
          element={
            <Suspense fallback={<PageLoader />}>
              <NotFoundPage />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
