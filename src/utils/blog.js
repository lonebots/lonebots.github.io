import { posts } from '../generated/blog';

/**
 * Get all blog posts sorted by date, newest first.
 *
 * @returns {Array} Blog posts
 */
export const getPosts = () => [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));

/**
 * Get a blog post by its slug.
 *
 * @param {string} slug - Blog post slug
 * @returns {Object|undefined} Blog post
 */
export const getPostBySlug = (slug) => posts.find((post) => post.slug === slug);

/**
 * Get all unique tags used across blog posts.
 *
 * @returns {Array} Sorted list of tags
 */
export const getTags = () => [...new Set(posts.flatMap((post) => post.tags || []))].sort();

/**
 * Get all posts containing a specific tag.
 *
 * @param {string} tag - Tag to filter by
 * @returns {Array} Matching blog posts
 */
export const getPostsByTag = (tag) => getPosts().filter((post) => post.tags?.includes(tag));

/**
 * Generate a URL-safe slug from a title.
 *
 * @param {string} title - Blog post title
 * @returns {string} URL-safe slug
 */
export const generateSlug = (title) =>
  title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();

/**
 * Calculate approximate read time for the post
 *
 * @param {*} text
 * @returns
 */
export function calculateReadTime(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const wordsPerMinute = 200;

  return Math.max(1, Math.ceil(words / wordsPerMinute));
}
