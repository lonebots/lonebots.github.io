import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getPosts, getTags, getPostsByTag } from '../../utils/blog';

function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedTag = searchParams.get('tag');

  const allPosts = getPosts();
  const tags = getTags();

  const posts = selectedTag ? getPostsByTag(selectedTag) : allPosts;

  useEffect(() => {
    document.title = selectedTag ? `Blog - ${selectedTag}` : 'Blog';
  }, [selectedTag]);

  const handleTagClick = (tag) => {
    setSearchParams({ tag });
  };

  const clearTag = () => {
    setSearchParams({});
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
      <header className="mb-10 max-[600px]:mb-8">
        <h1 className="text-[calc(1.65rem+0.2vw)] leading-tight font-medium max-[600px]:text-[1.65rem]">
          Blog
        </h1>
      </header>

      {allPosts.length > 0 && (
        <div className="mb-10 flex flex-wrap gap-2 max-[600px]:mb-8">
          <button
            type="button"
            className={`p-0 text-[calc(1rem+0.12vw)] leading-snug max-[600px]:text-[0.9rem] ${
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
              className={`p-0 text-[calc(1rem+0.12vw)] leading-snug max-[600px]:text-[0.9rem] ${
                selectedTag === tag ? 'text-fg-alt' : 'text-fg-muted hover:text-fg-alt'
              }`}
              onClick={() => handleTagClick(tag)}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-8 max-[600px]:gap-6">
        {posts.length === 0 ? (
          <div className="pt-4 text-fg-muted">
            <p className="text-[calc(1.05rem+0.15vw)] leading-relaxed">{getEmptyMessage()}</p>
          </div>
        ) : (
          posts.map((post) => (
            <article key={post.slug} className="p-0">
              <Link to={`/blog/${post.slug}`} className="text-fg-alt hover:text-primary-hover">
                <h2 className="mb-1 text-[calc(1.2rem+0.18vw)] leading-snug font-medium max-[600px]:text-[1.2rem]">
                  {post.title}
                </h2>
              </Link>

              <p className="mb-2 text-[calc(0.9rem+0.12vw)] leading-snug text-fg-muted max-[600px]:text-[0.9rem]">
                {new Date(post.date).toLocaleDateString()}
              </p>

              <p className="text-[calc(1.05rem+0.15vw)] leading-relaxed text-fg max-[600px]:text-[1.05rem]">
                {post.excerpt}
              </p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default Blog;
