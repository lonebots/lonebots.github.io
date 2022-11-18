import { HashRouter } from 'react-router-dom'
import { render } from 'react-dom'
import App from './App'
import { ThemeProvider } from './contexts/theme'

import './index.css'

render(
  <ThemeProvider>
    <HashRouter>
      <App />
    </HashRouter>
  </ThemeProvider>,
  document.getElementById('root')
)
