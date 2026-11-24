import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { about, experiences } from '../../portfolio';
import { getPosts } from '../../utils/blog';
import { useSchema } from '../../hooks/useSchema';
import { schemas } from '../../utils/schemas';
import setPageSeo from '../../utils/seo';

function About() {
  useEffect(() => {
    const siteUrl = (process.env.REACT_APP_SITE_URL || window.location.origin).replace(/\/$/, '');
    setPageSeo({
      title: 'About | Jishnu Suresh',
      description:
        'Jishnu Suresh is a Software Engineer interested in robotics, systems, and things that move.',
      canonical: siteUrl,
      ogImage: `${siteUrl}/og-image.png`,
    });
  }, []);

  useSchema(schemas.person, 'person-schema');

  const recentExperience = experiences.slice(0, 3);
  const recentPosts = getPosts().slice(0, 3);

  return (
    <article className="w-full">
      <section className="mb-16 mobile:mb-12 mt-4">
        <img
          src={about.photo}
          alt="Jishnu Suresh"
          className="mb-8 block h-36 w-36 -ml-4 rounded-full object-cover"
        />

        <p className="mb-5 max-w-shell text-lead leading-relaxed text-fg">{about.role}</p>

        <p className="mb-5 max-w-shell text-lead leading-relaxed text-fg">{about.description}</p>

        <p className="mb-5 max-w-shell text-lead leading-relaxed text-fg">
          Away from computers, I enjoy riding, working out, and following motorsports. I read a lot,
          and I am curious about almost everything.
        </p>

        {/* <div className="flex flex-wrap gap-x-4 text-meta">
          <a
            className="text-primary underline underline-offset-2"
            href={about.social.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="text-primary underline underline-offset-2"
            href={about.social.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a className="text-primary underline underline-offset-2" href={`mailto:${contact.email}`}>
            Email
          </a>
        </div> */}
      </section>

      {recentExperience.length > 0 && (
        <section className="mb-12 mobile:mb-10">
          <h2 className="mb-4 text-section font-medium leading-tight">Experience</h2>

          <div className="group/list flex flex-col">
            {recentExperience.map((experience) => (
              <a
                href={experience.url}
                target="_blank"
                rel="noreferrer"
                className="grid grid-cols-list items-baseline gap-4 py-3 transition-opacity duration-150 group-hover/list:opacity-45 hover:!opacity-100"
                key={`${experience.company}-${experience.year_from}-${experience.year_to}`}
              >
                <span className="flex items-baseline gap-3">
                  <span>
                    <span className="block text-lead font-medium text-fg-alt">
                      {experience.company}
                    </span>
                    {experience.role && (
                      <span className="block text-meta text-fg-muted">{experience.role}</span>
                    )}
                  </span>
                </span>
                <span className="text-right text-meta text-fg-muted">
                  {experience.year_from} – {experience.year_to}
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {recentPosts.length > 0 && (
        <section className="mb-12 mobile:mb-10">
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="text-section font-medium leading-tight">Recent Writings</h2>
            <Link to="/blogs" className="text-nav text-primary underline underline-offset-2">
              View all
            </Link>
          </div>

          <div className="group/list flex flex-col">
            {recentPosts.map((post) => (
              <Link
                to={`/blogs/${post.slug}`}
                className="grid grid-cols-list items-baseline gap-4 py-3 transition-opacity duration-150 group-hover/list:opacity-45 hover:!opacity-100 mobile:grid-cols-1 mobile:gap-0"
                key={post.slug}
              >
                <span>
                  <span className="mb-1 block text-meta text-fg-muted">
                    {post.tags?.[0] || 'Writing'}
                  </span>
                  <span className="text-lead font-medium text-fg-alt">{post.title}</span>
                </span>
                <span className="text-meta text-fg-muted mobile:text-meta">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: '2-digit',
                    year: 'numeric',
                  })}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export default About;
