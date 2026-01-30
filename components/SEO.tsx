
import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string; // Optional override
  type?: 'website' | 'article' | 'game';
  schema?: object;
  author?: string;
  publishedTime?: string;
}

const SEO: React.FC<SEOProps> = ({ 
  title, 
  description, 
  keywords = [], 
  image, 
  url,
  type = 'website',
  schema,
  author,
  publishedTime
}) => {
  useEffect(() => {
    // Determine the canonical URL
    // For hash routing, Google often prefers the root, OR we map the hash to a clean URL if we had server-side rendering.
    // Since this is client-side, we point canonical to the specific "virtual" page if possible, 
    // or fallback to the root if we want to avoid fragmentation.
    // However, best practice for hash-based SPAs without history mode is often tricky.
    // We will set the canonical to the current FULL URL (including hash) so Google knows it's a specific resource,
    // OR set it to the base domain if the content is dynamic but essentially the same app.
    // Given the prompt "Alternative page with proper canonical tag", Google likely saw duplicates.
    // STRATEGY: Treat `https://www.pickandplay.xyz/` as the main entry.
    
    const baseUrl = 'https://www.pickandplay.xyz';
    // Construct a canonical that Google might respect (using hashbang style or just full URL)
    const currentCanonical = url || (window.location.href.includes('#') ? window.location.href : baseUrl);

    // 1. Update Title
    document.title = title;

    // 2. Meta Helper
    const updateMeta = (name: string, content: string, isProperty = false) => {
      const selector = isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let element = document.querySelector(selector);
      
      if (!element) {
        element = document.createElement('meta');
        if (isProperty) element.setAttribute('property', name);
        else element.setAttribute('name', name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 3. Link Helper (Canonical)
    const updateLink = (rel: string, href: string) => {
        let element = document.querySelector(`link[rel="${rel}"]`);
        if (!element) {
            element = document.createElement('link');
            element.setAttribute('rel', rel);
            document.head.appendChild(element);
        }
        element.setAttribute('href', href);
    };

    updateMeta('description', description);
    updateMeta('keywords', keywords.join(', '));
    updateMeta('author', author || 'PickAndPlay Team');
    
    // Critical: Update Canonical dynamically
    updateLink('canonical', currentCanonical);

    // Open Graph
    updateMeta('og:title', title, true);
    updateMeta('og:description', description, true);
    updateMeta('og:type', type, true);
    updateMeta('og:url', currentCanonical, true);
    if (image) updateMeta('og:image', image, true);
    updateMeta('og:site_name', 'PickAndPlay', true);

    // Twitter
    updateMeta('twitter:title', title);
    updateMeta('twitter:description', description);
    if (image) updateMeta('twitter:image', image);

    // JSON-LD
    const existingScript = document.getElementById('json-ld-schema');
    if (existingScript) existingScript.remove();

    if (schema) {
        const script = document.createElement('script');
        script.id = 'json-ld-schema';
        script.type = 'application/ld+json';
        script.innerHTML = JSON.stringify(schema);
        document.head.appendChild(script);
    }

  }, [title, description, keywords, image, url, type, schema, author, publishedTime]);

  return null;
};

export default SEO;
