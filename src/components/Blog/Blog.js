import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getPosts, getTags, getPostsByTag } from '../../utils/blog';
import './Blog.css';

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
    <section className="blog">
      <header className="page-intro">
        <h1>Blog</h1>
      </header>

      {/* <p>Notes on software, robotics, learning, and things I&apos;m trying to understand.</p> */}

      {allPosts.length > 0 && (
        <div className="blog__filters">
          <button
            type="button"
            className={`blog__filter ${!selectedTag ? 'blog__filter--active' : ''}`}
            onClick={clearTag}
          >
            all
          </button>

          {tags.map((tag) => (
            <button
              type="button"
              key={tag}
              className={`blog__filter ${selectedTag === tag ? 'blog__filter--active' : ''}`}
              onClick={() => handleTagClick(tag)}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      <div className="blog__posts">
        {posts.length === 0 ? (
          <div className="blog__empty">
            <p>{getEmptyMessage()}</p>
          </div>
        ) : (
          posts.map((post) => (
            <article key={post.slug} className="blog__post">
              <Link to={`/blog/${post.slug}`} className="blog__post-link">
                <h2>{post.title}</h2>
              </Link>

              <p className="blog__meta">{new Date(post.date).toLocaleDateString()}</p>

              <p className="blog__excerpt">{post.excerpt}</p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default Blog;
