/**
 * Blog utility for parsing markdown frontmatter and content
 */

/**
 * Parse YAML frontmatter from markdown
 * @param {string} content - Markdown content with frontmatter
 * @returns {Object} {frontmatter, markdown}
 */
export const parseFrontmatter = (content) => {
  const frontmatterRegex = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    return { frontmatter: {}, markdown: content };
  }

  const frontmatterStr = match[1];
  const markdown = match[2];

  // Simple YAML parser (not full-featured)
  const frontmatter = {};
  const lines = frontmatterStr.split('\n');

  lines.forEach((line) => {
    const colonIndex = line.indexOf(':');
    if (colonIndex > -1) {
      const key = line.substring(0, colonIndex).trim();
      let value = line.substring(colonIndex + 1).trim();

      // Parse arrays
      if (value.startsWith('[') && value.endsWith(']')) {
        value = value
          .slice(1, -1)
          .split(',')
          .map((v) => v.trim());
      }

      frontmatter[key] = value;
    }
  });

  return { frontmatter, markdown };
};

/**
 * Convert markdown to HTML (simple implementation)
 * @param {string} markdown - Markdown content
 * @returns {string} HTML
 */
export const markdownToHtml = (markdown) => {
  let html = markdown;

  // Headings
  html = html.replace(/^### (.*?)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.*?)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.*?)$/gm, '<h1>$1</h1>');

  // Bold and italic
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');

  // Code blocks
  html = html.replace(
    /```([a-z]*)\n([\s\S]*?)```/g,
    '<pre><code class="language-$1">$2</code></pre>'
  );

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

  // Links
  html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>');

  // Lists
  html = html.replace(/^- (.*?)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*?<\/li>)/s, '<ul>$1</ul>');

  // Paragraphs
  html = html.split('\n\n').map((p) => (p.match(/<[^>]+>/) ? p : `<p>${p}</p>`));
  html = html.join('\n');

  return html;
};

/**
 * Generate slug from title
 * @param {string} title - Blog post title
 * @returns {string} URL-safe slug
 */
export const generateSlug = (title) =>
  title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');
