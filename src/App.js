import { lazy, Suspense, useContext, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeContext } from './contexts/theme';

import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';

const About = lazy(() => import('./components/About/About'));
const Projects = lazy(() => import('./components/Projects/Projects'));
const Blog = lazy(() => import('./components/Blog/Blog'));
const Project = lazy(() => import('./components/Work/Work'));
const BlogPost = lazy(() => import('./components/Blog/BlogPost'));

function LegacyProjectRedirect() {
  const location = useLocation();
  return <Navigate to={location.pathname.replace('/works/', '/projects/')} replace />;
}

function App() {
  const [{ themeName }] = useContext(ThemeContext);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeName);
  }, [themeName]);

  return (
    <div id="top" className="flex w-full min-h-screen flex-col bg-bg text-fg">
      <Header />

      <main className="mx-auto flex w-11/12 max-w-shell flex-1 flex-col py-10 pb-16">
        <ErrorBoundary>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<Project />} />
              <Route path="/works" element={<Navigate to="/projects" replace />} />
              <Route path="/works/:slug" element={<LegacyProjectRedirect />} />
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
