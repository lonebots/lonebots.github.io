import { useEffect, useState } from 'react';
import './Blog.css';

function Blog() {
  const [posts] = useState([]);
  const title = 'Blog';

  useEffect(() => {
    document.title = title;
    // TODO: Load blog posts dynamically from markdown files
    // For now, this is a placeholder for the blog listing
  }, [title]);

  return (
    <section className="blog">
      <h2 className="section__title">Blog 📝</h2>
      <div className="blog__posts">
        {posts.length === 0 ? (
          <p className="blog__empty">No posts yet. Check back soon!</p>
        ) : (
          posts.map((post) => (
            <article key={post.slug} className="blog__post-card card">
              <h3>{post.title}</h3>
              <p className="blog__meta">{new Date(post.date).toLocaleDateString()}</p>
              <p>{post.excerpt}</p>
              <div className="blog__tags">
                {post.tags &&
                  post.tags.map((tag) => (
                    <span key={tag} className="blog__tag">
                      #{tag}
                    </span>
                  ))}
              </div>
              <a href={`/blog/${post.slug}`} className="link">
                Read more →
              </a>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default Blog;
