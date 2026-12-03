import { useState, useMemo, lazy, Suspense } from 'react'
import './App.css'
import Landing from './components/Landing';
import { DarkThemeContext } from './context/DarkThemeContext.js'
import { SoundProvider } from './context/SoundProvider.jsx'
import { Routes, Route } from 'react-router-dom'

const VantaBackground = lazy(() => import('./components/Background.jsx'))
const NotAvailable = lazy(() => import('./components/NotAvailable'))
const NotFound = lazy(() => import('./components/NotFound'))
const PoiesisProgress = lazy(() => import('./components/PoiesisProgress'))

function App() {
  const [isDark, setIsDark] = useState("dark")

  const contextValue = useMemo(() => ({ isDark, setIsDark }), [isDark])

  return (
    <DarkThemeContext.Provider value={contextValue}>
      <SoundProvider>
        <div className={`min-h-screen overflow-x-hidden ${isDark}`}>
          <Suspense
            fallback={
              <div className="fixed inset-0 -z-10 bg-[#E5D0CC] dark:bg-[#172121] pointer-events-none" />
            }
          >
            <VantaBackground />
          </Suspense>

          <div className="relative z-10">
            <Suspense
              fallback={
                <div className="min-h-screen flex items-center justify-center text-xs font-mono text-[#172121]/70 dark:text-[#E5D0CC]/70">
                  Loading...
                </div>
              }
            >
              <Routes>
                {/* Main page */}
                <Route path="/" element={<Landing />} />
                {/* Poiesis project deep dive & roadmap */}
                <Route path="/poiesis" element={<PoiesisProgress />} />
                {/* Not available page */}
                <Route path="/not-available" element={<NotAvailable />} />
                {/* Catch-all 404 page */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
        </div>
      </SoundProvider>
    </DarkThemeContext.Provider>
  )
}

export default App
