import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getPosts, getTags, getPostsByTag } from '../../utils/blog';
import { useSchema } from '../../hooks/useSchema';
import setPageSeo from '../../utils/seo';

function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedTag = searchParams.get('tag');
  const pageSize = 8;
  const requestedPage = Number(searchParams.get('page') || 1);

  const allPosts = getPosts();
  const tags = getTags();

  const posts = selectedTag ? getPostsByTag(selectedTag) : allPosts;
  const pageCount = Math.max(1, Math.ceil(posts.length / pageSize));
  const currentPage = Math.min(Math.max(requestedPage || 1, 1), pageCount);
  const pagedPosts = posts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  useEffect(() => {
    const siteUrl = (process.env.REACT_APP_SITE_URL || window.location.origin).replace(/\/$/, '');
    const title = selectedTag
      ? `Writing: ${selectedTag} | Jishnu Suresh`
      : 'Writing | Jishnu Suresh';
    const description = selectedTag
      ? `Writing and articles about ${selectedTag}.`
      : 'Writing on software engineering, robotics, and systems.';

    setPageSeo({
      title,
      description,
      canonical: selectedTag
        ? `${siteUrl}/blog/?tag=${encodeURIComponent(selectedTag)}`
        : `${siteUrl}/blog/`,
      ogImage: `${siteUrl}/og-image.png`,
    });
  }, [selectedTag]);

  useSchema(
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: selectedTag ? `Writing about ${selectedTag}` : 'Writing',
      description: 'Writing on software engineering, robotics, and systems.',
      isPartOf: {
        '@type': 'WebSite',
        name: 'Jishnu Suresh',
        url: process.env.REACT_APP_SITE_URL || window.location.origin,
      },
    },
    'blog-list-schema'
  );

  const handleTagClick = (tag) => {
    setSearchParams({ tag });
  };

  const clearTag = () => {
    setSearchParams({});
  };

  const changePage = (page) => {
    const params = {};
    if (selectedTag) params.tag = selectedTag;
    if (page > 1) params.page = String(page);
    setSearchParams(params);
  };

  const getEmptyMessage = () => {
    if (allPosts.length === 0) {
      return 'More writing is on the way.';
    }

    if (selectedTag && posts.length === 0) {
      return `Nothing here yet for #${selectedTag}.`;
    }

    return 'More writing is on the way.';
  };

  return (
    <section className="w-full">
      <header className="mb-10 mobile:mb-8">
        <h1 className="text-h1 leading-tight font-medium">Writing</h1>
      </header>

      {allPosts.length > 0 && (
        <div className="mb-10 flex flex-wrap gap-2 mobile:mb-8">
          <button
            type="button"
            className={`p-0 text-meta leading-snug ${
              !selectedTag ? 'text-fg-alt' : 'text-fg-muted hover:text-fg-alt'
            }`}
            onClick={clearTag}
          >
            all
          </button>

          {tags.map((tag) => (
            <button
              type="button"
              key={tag}
              className={`p-0 text-meta leading-snug ${
                selectedTag === tag ? 'text-fg-alt' : 'text-fg-muted hover:text-fg-alt'
              }`}
              onClick={() => handleTagClick(tag)}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col">
        {posts.length === 0 ? (
          <div className="pt-4 text-fg-muted">
            <p className="text-body leading-relaxed">{getEmptyMessage()}</p>
          </div>
        ) : (
          pagedPosts.map((post) => (
            <article
              key={post.slug}
              className="grid grid-cols-list items-baseline gap-4 py-4 mobile:grid-cols-1 mobile:gap-1"
            >
              <div>
                <p className="mb-1 text-small text-fg-muted">{post.tags?.[0] || 'Writing'}</p>
                <Link
                  to={`/blog/${post.slug}`}
                  className="text-body font-medium text-fg-alt underline underline-offset-4 hover:text-primary-hover"
                >
                  {post.title}
                </Link>
              </div>
              <time className="text-small text-fg-muted" dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: '2-digit',
                  year: 'numeric',
                })}
              </time>
            </article>
          ))
        )}
      </div>

      {posts.length > pageSize && (
        <nav
          className="mt-12 flex items-center justify-between pt-5 text-meta"
          aria-label="Blog pages"
        >
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => changePage(currentPage - 1)}
            className="p-0 text-primary disabled:cursor-default disabled:text-fg-muted"
          >
            ← Previous
          </button>
          <span className="text-fg-muted">
            {currentPage} / {pageCount}
          </span>
          <button
            type="button"
            disabled={currentPage === pageCount}
            onClick={() => changePage(currentPage + 1)}
            className="p-0 text-primary disabled:cursor-default disabled:text-fg-muted"
          >
            Next →
          </button>
        </nav>
      )}
    </section>
  );
}

export default Blog;
