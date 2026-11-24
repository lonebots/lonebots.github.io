const setMetaTag = (selector, attribute, value) => {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement('meta');
    const match = selector.match(/(name|property)="([^"]+)"/);
    if (match) element.setAttribute(match[1], match[2]);
    document.head.appendChild(element);
  }

  element.setAttribute(attribute, value);
};

const setPageSeo = ({
  title,
  description,
  canonical,
  ogType = 'website',
  ogImage,
  noindex = false,
}) => {
  document.title = title;

  let canonicalElement = document.head.querySelector('link[rel="canonical"]');
  if (!canonicalElement) {
    canonicalElement = document.createElement('link');
    canonicalElement.rel = 'canonical';
    document.head.appendChild(canonicalElement);
  }

  setMetaTag('meta[name="robots"]', 'content', noindex ? 'noindex, nofollow' : 'index, follow');

  if (noindex) {
    canonicalElement.remove();
  } else {
    canonicalElement.href = canonical;
  }
  setMetaTag('meta[name="description"]', 'content', description);
  setMetaTag('meta[property="og:type"]', 'content', ogType);
  setMetaTag('meta[property="og:title"]', 'content', title);
  setMetaTag('meta[property="og:description"]', 'content', description);
  setMetaTag('meta[property="og:url"]', 'content', canonical);
  setMetaTag('meta[property="og:image"]', 'content', ogImage);
  setMetaTag('meta[name="twitter:title"]', 'content', title);
  setMetaTag('meta[name="twitter:description"]', 'content', description);
  setMetaTag('meta[name="twitter:image"]', 'content', ogImage);
};

export default setPageSeo;
