import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import PropTypes from 'prop-types';
import { getPostBySlug } from '../../utils/blog';
import { useSchema } from '../../hooks/useSchema';
import { schemas } from '../../utils/schemas';
import setPageSeo from '../../utils/seo';

const slugify = (value) =>
  String(value)
    .toLowerCase()
    .replace(/[^\w]+/g, '-')
    .replace(/^-|-$/g, '');

function MarkdownHeading({ level, children }) {
  const id = slugify(children);
  if (level === 3) return <h3 id={id}>{children}</h3>;
  return <h2 id={id}>{children}</h2>;
}

MarkdownHeading.propTypes = {
  level: PropTypes.number.isRequired,
  children: PropTypes.node.isRequired,
};

function MarkdownH2({ children }) {
  return <MarkdownHeading level={2}>{children}</MarkdownHeading>;
}

function MarkdownH3({ children }) {
  return <MarkdownHeading level={3}>{children}</MarkdownHeading>;
}

const getHeadings = (content) =>
  content
    .split('\n')
    .filter((line) => /^#{2,3}\s+/.test(line))
    .map((line) => {
      const match = line.match(/^(#{2,3})\s+(.+)$/);
      const level = match[1].length === 2 ? 'h2' : 'h3';
      const text = match[2].replace(/[*_`~]/g, '').trim();
      const baseId = slugify(text);

      return {
        id: baseId,
        text,
        level,
      };
    });

const setMetaTag = (selector, attribute, value) => {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    const [attributeName, attributeValue] =
      selector.match(/\[([^\]=]+)="([^"]+)"]/)?.slice(1) || [];
    if (attributeName && attributeValue) element.setAttribute(attributeName, attributeValue);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
};

function BlogPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);
  const headings = useMemo(() => (post ? getHeadings(post.content) : []), [post]);
  const [activeHeading, setActiveHeading] = useState(headings[0]?.id || null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const siteUrl = (process.env.REACT_APP_SITE_URL || window.location.origin).replace(/\/$/, '');
  const canonicalUrl = `${siteUrl}/blogs/${slug}/`;
  const ogImage = `${siteUrl}/og-image.png`;
  const schema = post
    ? {
        ...schemas.blogPost(post),
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        image: [ogImage],
      }
    : null;

  useSchema(schema, 'blog-post-schema');

  useEffect(() => {
    if (!post) {
      document.title = 'Article Not Found | Jishnu Suresh';
      setPageSeo({
        title: 'Article Not Found | Jishnu Suresh',
        description: 'The requested article could not be found.',
        canonical: `${window.location.origin}/blogs/not-found/`,
        ogImage: `${window.location.origin}/og-image.png`,
        noindex: true,
      });
      return undefined;
    }

    document.title = `${post.title} | Jishnu Suresh`;

    const description = post.excerpt;
    setMetaTag('meta[name="description"]', 'content', description);
    setMetaTag('meta[property="og:type"]', 'content', 'article');
    setMetaTag('meta[property="og:image"]', 'content', ogImage);
    setMetaTag('meta[property="og:image:alt"]', 'content', post.title);
    setMetaTag('meta[property="og:title"]', 'content', `${post.title} | Jishnu Suresh`);
    setMetaTag('meta[property="og:description"]', 'content', description);
    setMetaTag('meta[property="og:url"]', 'content', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'content', `${post.title} | Jishnu Suresh`);
    setMetaTag('meta[name="twitter:image"]', 'content', ogImage);
    setMetaTag('meta[name="twitter:description"]', 'content', description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    return () => {
      setPageSeo({
        title: 'About | Jishnu Suresh',
        description:
          'Jishnu Suresh is a Software Engineer interested in robotics, systems, and things that move.',
        canonical: siteUrl,
        ogImage: `${siteUrl}/og-image.png`,
      });
    };
  }, [post, canonicalUrl, ogImage, siteUrl]);

  useEffect(() => {
    if (!post || headings.length === 0) return undefined;

    let frame;
    const updateActiveHeading = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const headerOffset = 112;
        let current = headings[0].id;

        headings.forEach((heading) => {
          const element = document.getElementById(heading.id);
          if (element && element.getBoundingClientRect().top <= headerOffset) {
            current = heading.id;
          }
        });

        setActiveHeading(current);
      });
    };

    updateActiveHeading();
    window.addEventListener('scroll', updateActiveHeading, { passive: true });
    window.addEventListener('resize', updateActiveHeading);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateActiveHeading);
      window.removeEventListener('resize', updateActiveHeading);
    };
  }, [post, headings]);

  useEffect(() => {
    if (!post) return undefined;

    let frame;
    const updateScrollTopVisibility = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setShowScrollTop(window.scrollY > 400);
      });
    };

    updateScrollTopVisibility();
    window.addEventListener('scroll', updateScrollTopVisibility, { passive: true });
    window.addEventListener('resize', updateScrollTopVisibility);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateScrollTopVisibility);
      window.removeEventListener('resize', updateScrollTopVisibility);
    };
  }, [post]);

  const scrollToHeading = (event, headingId) => {
    event.preventDefault();
    const heading = document.getElementById(headingId);
    if (heading) {
      setActiveHeading(headingId);
      heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!post) {
    return (
      <section className="w-full min-h-screen">
        <h2 className="mb-5 text-page font-medium text-fg-alt">Post Not Found</h2>
        <p>The blog post you are looking for does not exist.</p>
        <Link
          to="/blogs"
          className="text-primary underline underline-offset-2 transition-colors duration-150 hover:text-primary-hover"
        >
          ← Back to Blog
        </Link>
      </section>
    );
  }

  return (
    <article className="relative w-full min-h-screen">
      <Link to="/blogs" className="mb-8 mt-4 inline-block text-nav text-fg-muted hover:text-fg-alt">
        ← Index
      </Link>

      {headings.length > 0 && (
        <aside className="fixed left-[calc(50%-676px)] top-36 hidden w-index text-meta text-fg-muted index:block">
          <nav aria-label="Post sections">
            {headings.map((heading) => (
              <a
                key={heading.id}
                href={`#${heading.id}`}
                onClick={(event) => scrollToHeading(event, heading.id)}
                className={`block border-l py-1 pl-3 leading-snug transition-colors ${
                  activeHeading === heading.id
                    ? 'border-primary text-fg-alt'
                    : 'border-border text-fg-muted hover:border-primary hover:text-fg-alt'
                } ${heading.level === 'h3' ? 'pl-6' : ''}`}
              >
                {heading.text}
              </a>
            ))}
          </nav>
        </aside>
      )}

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-fg-muted bg-fg-alt text-bg shadow-lg ring-2 ring-bg/80 transition-transform duration-150 hover:-translate-y-1 active:scale-95 mobile:bottom-5 mobile:right-5"
          aria-label="Scroll to top"
          title="Scroll to top"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="m6 14 6-6 6 6" />
          </svg>
        </button>
      )}

      <div className="w-full">
        <header className="mb-10">
          <h1 className="mb-4 text-display font-medium mobile:text-page">{post.title}</h1>
          <p className="text-meta text-fg-muted">
            {new Date(post.date).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
        </header>

        <div data-post-content className="prose prose-neutral text-reading max-w-none">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h2: MarkdownH2,
              h3: MarkdownH3,
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>
      </div>
    </article>
  );
}

export default BlogPost;
