'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SITE } from '@/lib/siteData';
import { trackLeadSubmit } from '@/lib/gtm';

/* טופס לידים קצר שמופיע ישר מתחת לכותרת H1, בתוך הפס הכחול בראש העמוד.
   ארבעה שדות: שם, טלפון, עיר ואיך אפשר לעזור. נשלח לאותו form-handler.php
   כמו שאר הטפסים, עם source=top-form כדי שיהיה ברור במייל מאיזה טופס הגיע הליד. */

type Status = 'idle' | 'loading' | 'success' | 'error';

const inputClass =
  'w-full rounded-lg px-3 py-2.5 text-sm text-right text-gray-900 bg-white border border-transparent ' +
  'placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]';

export default function TopLeadForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', city: '', message: '' });

  function set(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setError('');
    try {
      const body = new FormData();
      Object.entries(form).forEach(([k, v]) => body.append(k, v));
      body.append('source', 'top-form');
      body.append('page', typeof window === 'undefined' ? '' : decodeURIComponent(window.location.pathname));
      const res = await fetch('/form-handler.php', { method: 'POST', body });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus('success');
        trackLeadSubmit();
      } else {
        setError(data.error || 'שגיאה בשליחה - נסו שוב או התקשרו ישירות.');
        setStatus('error');
      }
    } catch {
      setError('שגיאת רשת - בדקו חיבור אינטרנט ונסו שוב.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="top-lead-form mt-4 rounded-xl px-4 py-4 text-center" dir="rtl">
        <p className="font-bold text-base">הפנייה התקבלה! מנעולן יחזור אליכם בהקדם.</p>
        <p className="text-sm opacity-90 mt-1">
          דחוף?{' '}
          <a href={`tel:${SITE.phone}`} className="font-bold underline">{SITE.phoneDisplay}</a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="top-lead-form mt-4 rounded-xl p-3 sm:p-4" dir="rtl"
      aria-label="השארת פרטים לחזרה ממנעולן">
      <p className="font-bold text-sm sm:text-base mb-2.5">
        השאירו פרטים ומנעולן יחזור אליכם תוך דקות
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.6fr_auto] gap-2">
        <input dir="rtl" type="text" required value={form.name} onChange={e => set('name', e.target.value)}
          placeholder="שם *" aria-label="שם" autoComplete="name" className={inputClass} />
        <input dir="rtl" type="tel" required value={form.phone} onChange={e => set('phone', e.target.value)}
          placeholder="טלפון *" aria-label="טלפון" autoComplete="tel" inputMode="tel" className={inputClass} />
        <input dir="rtl" type="text" value={form.city} onChange={e => set('city', e.target.value)}
          placeholder="עיר" aria-label="עיר" autoComplete="address-level2" className={inputClass} />
        <input dir="rtl" type="text" value={form.message} onChange={e => set('message', e.target.value)}
          placeholder="איך אפשר לעזור?" aria-label="איך אפשר לעזור" className={inputClass} />
        <button type="submit" disabled={status === 'loading'}
          className="col-span-2 lg:col-span-1 rounded-lg px-6 py-2.5 font-bold text-white text-sm whitespace-nowrap transition hover:opacity-90"
          style={{ background: 'var(--accent)', opacity: status === 'loading' ? 0.8 : 1 }}>
          {status === 'loading' ? 'שולח...' : 'חזרו אליי'}
        </button>
      </div>
      {status === 'error' && (
        <p className="mt-2 text-xs bg-red-50 text-red-700 rounded-lg px-3 py-2">{error}</p>
      )}
      <p className="mt-2 text-[11px] opacity-75">
        בשליחה אתם מאשרים את{' '}
        <Link href="/מדיניות-פרטיות" className="underline">מדיניות הפרטיות</Link>
      </p>
    </form>
  );
}
