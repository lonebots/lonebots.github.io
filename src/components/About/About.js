import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../../portfolio';
import { calculateReadTime, getPosts } from '../../utils/blog';

function About() {
  useEffect(() => {
    document.title = 'Jishnu Suresh';
  }, []);

  const recentProjects = projects.slice(0, 3);
  const recentPosts = getPosts().slice(0, 3);

  return (
    <article className="w-full">
      <section className="mb-16 max-[600px]:mb-12">
        <p className="mb-4 max-w-[62ch] text-[calc(1.2rem+0.2vw)] leading-relaxed text-fg-alt max-[600px]:text-[1.2rem]">
          Software engineer interested in robots, systems, and things that move.
        </p>

        <p className="max-w-[62ch] text-[calc(1.05rem+0.18vw)] leading-relaxed text-fg max-[600px]:text-[1.05rem]">
          I spent the last three years building software at{' '}
          <a
            className="text-primary underline decoration-[1px] underline-offset-[3px] transition-colors duration-150 hover:text-primary-hover"
            href="https://www.buymeacoffee.com/"
            target="_blank"
            rel="noreferrer"
          >
            Buy Me a Coffee
          </a>
          . Now I&apos;m exploring robotics and the boundary between software and the physical
          world.
        </p>
      </section>

      {recentPosts.length > 0 && (
        <section className="mb-12 max-[600px]:mb-10">
          <h2 className="mb-3 text-[calc(1.2rem+0.2vw)] font-semibold leading-tight max-[600px]:text-[1.2rem]">
            Writings
          </h2>

          <div className="mb-3 flex flex-col">
            {recentPosts.map((post) => (
              <Link
                to={`/blog/${post.slug}`}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 py-[0.3rem] text-[calc(1.05rem+0.15vw)] leading-snug text-fg-alt hover:text-primary-hover max-[600px]:grid-cols-1 max-[600px]:gap-[0.1rem] max-[600px]:text-[1.05rem]"
                key={post.slug}
              >
                <span className="overflow-hidden text-ellipsis whitespace-nowrap font-medium text-fg-alt underline decoration-[1px] underline-offset-[3px]">
                  {post.title}
                </span>

                <span className="flex gap-2 whitespace-nowrap text-[calc(0.9rem+0.12vw)] leading-snug text-fg-muted max-[600px]:text-[0.9rem]">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: '2-digit',
                    year: 'numeric',
                  })}
                  <span>·</span>
                  {calculateReadTime(post.content)} min read
                </span>
              </Link>
            ))}
          </div>

          <p style={{ marginTop: '1rem' }}>
            <Link
              to="/blog"
              className="text-primary underline decoration-[1px] underline-offset-[3px] transition-colors duration-150 hover:text-primary-hover"
            >
              View all
            </Link>
          </p>
        </section>
      )}

      {recentProjects.length > 0 && (
        <section className="mb-12 max-[600px]:mb-10">
          <h2 className="mb-3 text-[calc(1.2rem+0.2vw)] font-semibold leading-tight max-[600px]:text-[1.2rem]">
            Works
          </h2>

          <div className="flex flex-col gap-2">
            {recentProjects.map((project) => (
              <div
                className="text-[calc(1.05rem+0.15vw)] leading-relaxed max-[600px]:text-[1.05rem]"
                key={project.name}
              >
                <Link
                  to={`/works/${project.slug || project.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-fg-alt underline decoration-[1px] underline-offset-[3px] hover:text-primary-hover"
                >
                  {project.name}
                </Link>
                <span className="text-fg"> — {project.descriptionSmall}</span>
              </div>
            ))}
          </div>

          <p style={{ marginTop: '1rem' }}>
            <Link
              to="/works"
              className="text-primary underline decoration-[1px] underline-offset-[3px] transition-colors duration-150 hover:text-primary-hover"
            >
              View all
            </Link>
          </p>
        </section>
      )}
    </article>
  );
}

export default About;
