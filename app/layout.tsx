import type { Metadata } from 'next';
import Script from 'next/script';
import { Rubik } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';
import { SITE } from '@/lib/siteData';
import { GTM_ID } from '@/lib/gtm';
import { AUTHOR, COFOUNDER } from '@/lib/author';
import { GOOGLE_RATING, GOOGLE_PROFILE_URL } from '@/components/GoogleRating';

const rubik = Rubik({
  subsets: ['hebrew', 'latin'],
  display: 'swap',
  variable: '--font-rubik',
});

const DEFAULT_DESC =
  'מנעולן רכב מקצועי בפריסה ארצית. שכפול מפתחות, שחזור מפתח לרכב, תיקון סוויץ, פורץ רכבים ועוד. זמינות 24/7 כולל שבתות.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: DEFAULT_DESC,
  keywords: ['מנעולן רכב', 'שכפול מפתח לרכב', 'שחזור מפתח', 'פורץ רכבים', 'תיקון סוויץ', 'קודן לרכב', 'מפתח לרכב'],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  openGraph: {
    type: 'website',
    locale: 'he_IL',
    siteName: SITE.name,
    title: `${SITE.name} | ${SITE.tagline}`,
    description: DEFAULT_DESC,
    url: SITE.url,
    images: [
      {
        url: '/og-carkeynow.jpg',
        width: 1200,
        height: 630,
        alt: `${SITE.name} - ${SITE.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | ${SITE.tagline}`,
    description: DEFAULT_DESC,
    images: ['/og-carkeynow.jpg'],
  },
  alternates: { canonical: `${SITE.url}/` },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: {
    /* ?v=2 הוא מפתח מטמון חדש. ה-CDN שומר תמונות לשנה לפי הכתובת,
       ובלי זה האייקון הישן ימשיך להיות מוגש גם אחרי הדפלוי. */
    icon: [
      { url: '/favicon.svg?v=2', type: 'image/svg+xml' },
      { url: '/favicon-32.png?v=2', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48.png?v=2', sizes: '48x48', type: 'image/png' },
    ],
    apple: { url: '/favicon-192.png?v=2', sizes: '192x192' },
    shortcut: '/favicon-48.png?v=2',
  },
  verification: {
    google: 'q4xZPZp-Ai1FndL_qFZGDIojKzmEye2_T7xYM6grpnk',
  },
};

// Organization JSON-LD - site-wide
function OrganizationSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          // Locksmith הוא תת-סוג של LocalBusiness ומדויק יותר לעסק הזה.
          // Thing > Organization > LocalBusiness > HomeAndConstructionBusiness > Locksmith
          '@type': 'Locksmith',
          '@id': `${SITE.url}/#organization`,
          name: SITE.name,
          url: SITE.url,
          logo: `${SITE.url}/wp-images/מפתח-עכשיו-לוגו.webp`,
          image: `${SITE.url}/wp-images/שכפול-מפתחות-לרכב-מפתח-עכשיו.webp`,
          telephone: SITE.phone,
          email: SITE.email,
          founder: [
            {
              '@type': 'Person',
              '@id': `${SITE.url}/#doron`,
              name: AUTHOR.name,
              jobTitle: AUTHOR.jobTitle,
            },
            {
              '@type': 'Person',
              '@id': `${SITE.url}/#ronen`,
              name: COFOUNDER.name,
              jobTitle: COFOUNDER.jobTitle,
            },
          ],
          sameAs: [SITE.facebook],
          address: {
            '@type': 'PostalAddress',
            addressCountry: 'IL',
          },
          areaServed: {
            '@type': 'Country',
            name: 'Israel',
          },
          openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
            opens: '00:00',
            closes: '23:59',
          },
          hasMap: GOOGLE_PROFILE_URL,
          // אותם מספרים שמוצגים בתג הדירוג בכל עמוד (components/GoogleRating.tsx)
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: GOOGLE_RATING.value,
            reviewCount: GOOGLE_RATING.count,
            bestRating: '5',
            worstRating: '1',
          },
          priceRange: '₪₪',
          description: DEFAULT_DESC,
        }),
      }}
    />
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={rubik.variable}>
      <head>
        <OrganizationSchema />
      </head>
      <body className="font-sans antialiased bg-white text-gray-900 min-h-screen flex flex-col">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <Header />
        <main className="flex-1 pb-6">{children}</main>
        <Footer />
        <FloatingContact />

        {/* תפריט נגישות - קוד עצמאי מ-public/a11y-widget.js, בלי שירות חיצוני */}
        <Script src="/a11y-widget.js?v=2" data-theme="carkeynow" data-statement="/הצהרת-נגישות/" strategy="afterInteractive" />

        {/* LeadRadar tracker - נטען בכל עמודי האתר */}
        <Script
          src="https://zflsdipkqpivtbydexoa.supabase.co/storage/v1/object/public/leadradar/tracker.js"
          data-site="ste_fcoi6dfd"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
