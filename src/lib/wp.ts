export interface WpPostSummary {
  slug: string;
  title: string;
  excerpt: string;
  dateModified: string;
}

/**
 * Fetches posts from Headless WordPress REST API when WP_API_URL is configured.
 * Falls back gracefully to null so static verified content renders without blocking local builds.
 */
export async function fetchFromWordPress(endpoint = 'posts'): Promise<WpPostSummary[] | null> {
  const baseUrl = import.meta.env.WP_API_URL;
  if (!baseUrl) return null;

  try {
    const url = `${baseUrl.replace(/\/$/, '')}/wp-json/wp/v2/${endpoint}?per_page=20`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data)) return null;

    return data.map((item: any) => ({
      slug: String(item.slug || ''),
      title: String(item.title?.rendered || ''),
      excerpt: String(item.excerpt?.rendered || ''),
      dateModified: String(item.modified || ''),
    }));
  } catch {
    return null;
  }
}
