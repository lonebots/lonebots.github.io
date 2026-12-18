import { lazy, Suspense, useContext, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeContext } from './contexts/theme';
import setPageSeo from './utils/seo';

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

function LegacyBlogRedirect() {
  const location = useLocation();
  return <Navigate to={location.pathname.replace('/blog/', '/blogs/')} replace />;
}

function RouteScrollReset() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (pathname !== '/' && pathname.endsWith('/')) {
      const normalizedPath = pathname.replace(/\/+$/, '') || '/';
      window.history.replaceState(
        null,
        '',
        `${normalizedPath}${window.location.search}${window.location.hash}`
      );
    }
  }, [pathname]);

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useEffect(() => {
    if (hash) return;

    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    });
  }, [pathname, hash]);

  return null;
}

function NotFound() {
  useEffect(() => {
    setPageSeo({
      title: '404 | Jishnu Suresh',
      description: 'The requested page could not be found.',
      canonical: `${window.location.origin}`,
      ogImage: `${window.location.origin}/og-image.png`,
      noindex: true,
    });
  }, []);

  return (
    <section className="w-full min-h-screen">
      <h1 className="mb-4 text-page mt-4">404</h1>
      <p className="text-lead text-fg-muted">Page not found.</p>
    </section>
  );
}

function App() {
  const [{ themeName }] = useContext(ThemeContext);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeName);
  }, [themeName]);

  return (
    <div id="top" className="flex w-full min-h-screen flex-col bg-bg text-fg">
      <RouteScrollReset />
      <Header />

      <main className="mx-auto flex w-11/12 max-w-shell flex-1 flex-col pt-16 pb-16">
        <ErrorBoundary>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<Project />} />
              <Route path="/works" element={<Navigate to="/projects" replace />} />
              <Route path="/works/:slug" element={<LegacyProjectRedirect />} />
              <Route path="/blog" element={<Navigate to="/blogs" replace />} />
              <Route path="/blog/:slug" element={<LegacyBlogRedirect />} />
              <Route path="/blogs" element={<Blog />} />
              <Route path="/blogs/:slug" element={<BlogPost />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />
    </div>
  );
}

export default App;
