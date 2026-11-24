/**
 * Utility functions for generating and injecting JSON-LD schemas
 */

export const schemas = {
  /**
   * Generate Person schema for Jishnu Suresh
   */
  person: {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Jishnu Suresh',
    url: 'https://lonebots.github.io',
    description:
      'Jishnu Suresh is a Software Engineer interested in robotics, systems, and things that move.',
    sameAs: [
      'https://github.com/lonebots',
      'https://linkedin.com/in/lonebots',
      'https://instagram.com/lonebots',
      'https://twitter.com/lonebots',
    ],
  },

  /**
   * Generate CreativeWork schema for a project
   * @param {Object} project - Project object with name, description, etc.
   * @returns {Object} JSON-LD schema
   */
  project: (project) => ({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.name,
    description: project.description,
    url: project.livePreview || project.sourceCode,
    applicationCategory: 'Developer Tool',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  }),

  /**
   * Generate BlogPosting schema for a blog post
   * @param {Object} post - Blog post object
   * @returns {Object} JSON-LD schema
   */
  blogPost: (post) => ({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: {
      '@type': 'Person',
      name: 'Jishnu Suresh',
      url: 'https://lonebots.github.io',
    },
    publisher: {
      '@type': 'Person',
      name: 'Jishnu Suresh',
      url: 'https://lonebots.github.io',
    },
  }),

  /**
   * Generate Organization schema
   */
  organization: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Jishnu Suresh',
    url: 'https://lonebots.github.io',
    sameAs: [
      'https://github.com/lonebots',
      'https://linkedin.com/in/lonebots',
      'https://instagram.com/lonebots',
      'https://twitter.com/lonebots',
    ],
  },
};

/**
 * Inject a JSON-LD schema into the page head
 * @param {Object} schema - JSON-LD schema object
 * @param {string} id - Optional ID for the script element
 */
export const injectSchema = (schema, id) => {
  if (typeof document === 'undefined') return;

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  if (id) script.id = id;
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
};

/**
 * Remove a JSON-LD schema from the page head by ID
 * @param {string} id - ID of the script element
 */
export const removeSchema = (id) => {
  if (typeof document === 'undefined') return;
  const script = document.getElementById(id);
  if (script) script.remove();
};

/**
 * Replace a JSON-LD schema on the page
 * @param {Object} schema - New JSON-LD schema object
 * @param {string} id - ID of the script element
 */
export const replaceSchema = (schema, id) => {
  removeSchema(id);
  injectSchema(schema, id);
};
