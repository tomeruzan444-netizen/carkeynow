import type { Metadata } from 'next';
import TopLeadForm from '@/components/TopLeadForm';
import Link from 'next/link';
import { SITE } from '@/lib/siteData';
import PhotoSlider from '@/components/PhotoSlider';
import { STATIC_GALLERIES } from '@/lib/pageGallery';
import { WP_PAGES } from '@/lib/wp-pages';

export const metadata: Metadata = {
  title: { absolute: 'אזורי שירות - מנעולן רכב בכל הארץ' },
  description: 'שירותי מנעולן רכב בכל רחבי הארץ. שכפול מפתח, פורץ רכבים, קודן לרכב - בתל אביב, חיפה, ירושלים, באר שבע ועוד.',
  alternates: { canonical: 'https://carkeynow.co.il/%D7%90%D7%96%D7%95%D7%A8%D7%99-%D7%A9%D7%99%D7%A8%D7%95%D7%AA/' },
};

// Auto-generated from WP_PAGES - every city page of each service appears here
// automatically, so a new city page can never be left out of this hub.
function citiesFor(prefix: string) {
  return WP_PAGES
    .filter(p => p.slug.startsWith(prefix))
    .map(p => ({ label: p.title.split(/ [-|] |:/)[0].trim(), href: `/${p.slug}` }))
    .sort((a, b) => a.label.localeCompare(b.label, 'he'));
}

const KEY_CITIES = citiesFor('שכפול-מפתח-לרכב-ב');
const LOCKOUT_CITIES = citiesFor('פורץ-רכבים-ב');
const ALARM_CITIES = citiesFor('קודן-לרכב-ב');
const OTHER_CITY_SERVICES = [...citiesFor('מנעולן-רכב-ב'), ...citiesFor('סוויץ-לרכב-ב')];

function CityGrid({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div className="card overflow-hidden">
      <div className="px-5 py-3 font-bold text-white text-sm" style={{ background: 'var(--primary)' }}>
        {title}
      </div>
      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-1">
        {items.map((item) => (
          <Link key={item.href} href={item.href}
            className="px-3 py-2 rounded text-sm transition hover:bg-orange-50"
            style={{ color: 'var(--primary)' }}>
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function AreasPage() {
  return (
    <div dir="rtl">
      <div style={{ background: 'var(--primary)' }} className="text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-xs mb-2 opacity-70">
            <Link href="/" className="hover:opacity-100">דף הבית</Link>
            <span className="mx-1">/</span>
            <span>אזורי שירות</span>
          </nav>
          <h1 className="text-2xl md:text-3xl font-bold">אזורי שירות - מנעולן רכב בכל הארץ</h1>
          <p className="text-sm opacity-80 mt-2">
            אנחנו מגיעים לכל מקום בארץ - שכפול מפתחות, פורץ רכבים, קודן ועוד
          </p>
          <TopLeadForm />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <PhotoSlider gallery={STATIC_GALLERIES['service-areas']} />
        <CityGrid title="שכפול מפתח לרכב לפי עיר" items={KEY_CITIES} />
        <CityGrid title="פורץ רכבים לפי עיר" items={LOCKOUT_CITIES} />
        <CityGrid title="קודן לרכב לפי עיר" items={ALARM_CITIES} />
        {OTHER_CITY_SERVICES.length > 0 && (
          <CityGrid title="שירותים נוספים לפי עיר" items={OTHER_CITY_SERVICES} />
        )}
      </div>

      <div style={{ background: 'var(--primary)' }} className="text-white py-8 text-center">
        <div className="max-w-xl mx-auto px-4">
          <p className="font-bold text-lg mb-4">לא מצאתם את העיר שלכם? התקשרו</p>
          <a href={`tel:${SITE.phone}`} className="btn-primary text-base px-8">{SITE.phoneDisplay}</a>
        </div>
      </div>
    </div>
  );
}
