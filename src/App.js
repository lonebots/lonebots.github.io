import { useContext } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { ThemeContext } from './contexts/theme'
import Header from './components/Header/Header'
import About from './components/About/About'
import Projects from './components/Projects/Projects'
import Footer from './components/Footer/Footer'

import './App.css'

function App() {
  const [{ themeName }] = useContext(ThemeContext)

  return (
    <div id='top' className={`${themeName} app`}>
      <HashRouter>
        <main>
          <Header />
          <Routes>
            <Route exact path='/' element={<About />} />
            <Route path='/works' exact element={<Projects />} />
          </Routes>
          <Footer />
        </main>
      </HashRouter>
    </div>
  )
}

export default App
