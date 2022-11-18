import { useContext } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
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
      <BrowserRouter>
        <main>
          <Header />
          <Routes>
            <Route exact path='/portfolio' element={<About />} />
            <Route path='/portfolio/works' exact element={<Projects />} />
          </Routes>
          <Footer />
        </main>
      </BrowserRouter>
    </div>
  )
}

export default App
