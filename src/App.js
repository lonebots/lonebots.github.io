import { useContext, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeContext } from './contexts/theme';

import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './components/Home/Home';
import Work from './components/Work/Work';
import WorkPage from './components/WorkPage/WorkPage';
import Blog from './components/Blog/Blog';
import About from './components/About/About';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';

import './App.css';

function App() {
  const [{ themeName }] = useContext(ThemeContext);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeName);
  }, [themeName]);

  return (
    <div id="top" className="app">
      <Header />

      <main>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/works" element={<Work />} />
            <Route path="/works/:slug" element={<WorkPage />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </ErrorBoundary>
      </main>

      <Footer />
    </div>
  );
}

export default App;
