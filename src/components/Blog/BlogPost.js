import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getPostBySlug } from '../../utils/blog';

function BlogPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  useEffect(() => {
    document.title = post ? `${post.title} | Blog` : 'Post Not Found';
  }, [post]);

  if (!post) {
    return (
      <section className="w-full min-h-[86vh]">
        <h2 className="mb-[1.25rem] text-[calc(1.5rem+0.3vw)] font-medium text-fg-alt">
          Post Not Found
        </h2>
        <p>The blog post you are looking for does not exist.</p>
        <Link
          to="/blog"
          className="text-primary underline decoration-[1px] underline-offset-[3px] transition-colors duration-150 hover:text-primary-hover"
        >
          ← Back to Blog
        </Link>
      </section>
    );
  }

  return (
    <article className="w-full min-h-[86vh]">
      <Link
        to="/blog"
        className="text-primary underline decoration-[1px] underline-offset-[3px] transition-colors duration-150 hover:text-primary-hover"
      >
        ← Blog
      </Link>

      <header className="mt-8 mb-10">
        <h1 className="mb-3 text-[calc(1.65rem+0.2vw)] leading-snug font-medium max-[600px]:text-[1.65rem]">
          {post.title}
        </h1>

        <div className="mb-3 flex flex-wrap gap-3 text-[calc(0.9rem+0.12vw)] leading-snug text-fg-muted max-[600px]:text-[0.9rem]">
          <span>{new Date(post.date).toLocaleDateString()}</span>

          {post.updated && post.updated !== post.date && (
            <span>Updated {new Date(post.updated).toLocaleDateString()}</span>
          )}
        </div>

        <div className="flex gap-4">
          {post.tags?.map((tag) => (
            <span key={tag} className="text-[1.1rem]">
              #{tag}
            </span>
          ))}
        </div>
      </header>

      <div className="prose prose-neutral max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
}

export default BlogPost;
