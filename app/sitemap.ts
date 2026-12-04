import type { MetadataRoute } from 'next';
import { WP_PAGES } from '@/lib/wp-pages';
import { SITE } from '@/lib/siteData';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  /* זמן הבנייה הוא רק ממלא מקום. ב-CI הסקריפט scripts/sitemap-lastmod.mjs
     מחליף אותו בתאריך שבו התוכן של כל עמוד השתנה בפועל. */
  const now = new Date().toISOString();

  /* שלושת העמודים הסטטיים מוגשים בכתובת עברית דרך rewrite ב-.htaccess,
     ולכן הם נרשמים כאן בכתובת העברית ולא בשם תיקיית הבנייה האנגלית. */
  const home: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`,               lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${SITE.url}/אזורי-שירות/`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE.url}/שירותים/`,      lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/סוגי-מפתחות/`,  lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const dynamic: MetadataRoute.Sitemap = WP_PAGES.map((page) => ({
    url: page.canonical || `${SITE.url}/${page.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    // Higher priority for main service pages, lower for city/brand variants
    priority: page.slug.includes('-ב') || page.slug.includes('ל') && page.slug.startsWith('שכפול-מפתח-ל') ? 0.7 : 0.8,
  }));

  return [...home, ...dynamic];
}
