import { lazy, Suspense, useContext, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeContext } from './contexts/theme';

import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';

import './App.css';

const About = lazy(() => import('./components/About/About'));
const Projects = lazy(() => import('./components/Projects/Projects'));
const Blog = lazy(() => import('./components/Blog/Blog'));
const Work = lazy(() => import('./components/Work/Work'));
const BlogPost = lazy(() => import('./components/Blog/BlogPost'));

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
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<About />} />
              <Route path="/works" element={<Projects />} />
              <Route path="/works/:slug" element={<Work />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />
    </div>
  );
}

export default App;
