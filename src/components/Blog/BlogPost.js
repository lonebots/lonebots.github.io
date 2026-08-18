import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getPostBySlug } from '../../utils/blog';
import './BlogPost.css';

function BlogPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  useEffect(() => {
    document.title = post ? `${post.title} | Blog` : 'Post Not Found';
  }, [post]);

  if (!post) {
    return (
      <section className="blog-post">
        <h2 className="section__title">Post Not Found</h2>
        <p>The blog post you are looking for does not exist.</p>
        <Link to="/blog" className="link">
          ← Back to Blog
        </Link>
      </section>
    );
  }

  return (
    <article className="blog-post">
      <Link to="/blog" className="link">
        ← Blog
      </Link>
      <header className="blog-post__header">
        <h1>{post.title}</h1>

        <div className="blog-post__meta">
          <span>{new Date(post.date).toLocaleDateString()}</span>

          {post.updated && post.updated !== post.date && (
            <span>Updated {new Date(post.updated).toLocaleDateString()}</span>
          )}
        </div>

        <div className="blog__tags">
          {post.tags?.map((tag) => (
            <span key={tag} className="blog__tag">
              #{tag}
            </span>
          ))}
        </div>
      </header>

      <div className="blog-post__content">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
}

export default BlogPost;
