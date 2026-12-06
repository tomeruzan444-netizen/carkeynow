/* תג דירוג גוגל לפס העליון, ומקור יחיד לנתוני הדירוג.
   GOOGLE_RATING הוא המקור לשני מקומות: התג הגלוי בכל עמוד, וסכמת
   aggregateRating של ישות העסק ב-app/layout.tsx. גוגל דורש שכל נתון
   בסכמה יופיע גם בעמוד, ולכן אין להציג מספר אחד בתג ומספר אחר בסכמה.
   המספרים מועתקים מפרופיל העסק בגוגל. לעדכן כשמצטרפות ביקורות. */

export const GOOGLE_RATING = {
  value: '5.0',
  count: 10,
  checkedOn: '2026-12-06',
} as const;

export const GOOGLE_PROFILE_URL = 'https://www.google.com/maps?cid=8913413791239670434';

export function GoogleG({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export function Stars({ size = 15, className = 'gr-stars' }: { size?: number; className?: string }) {
  return (
    <span className={className} aria-label="5 מתוך 5 כוכבים" role="img">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill="#fbbc04" aria-hidden="true">
          <path d="M10 1.6l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.2l-4.94 2.6.94-5.5-4-3.9 5.53-.8z" />
        </svg>
      ))}
    </span>
  );
}

/* compact: גרסת נייד, G + 5.0 + כוכב + (10), כדי לא לדחוק את הלוגו והטלפון */
export default function GoogleRatingBadge({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href={GOOGLE_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`דירוג ${GOOGLE_RATING.value} מתוך 5 בגוגל, ${GOOGLE_RATING.count} ביקורות. לצפייה בביקורות בפרופיל העסק בגוגל`}
      title="הדירוג שלנו בגוגל"
      className={`g-badge${compact ? ' g-badge--compact' : ''}`}
    >
      <GoogleG size={compact ? 16 : 18} />
      <span className="g-badge__score">{GOOGLE_RATING.value}</span>
      {compact ? (
        <svg className="g-badge__star" width="13" height="13" viewBox="0 0 20 20" fill="#fbbc04" aria-hidden="true">
          <path d="M10 1.6l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.2l-4.94 2.6.94-5.5-4-3.9 5.53-.8z" />
        </svg>
      ) : null}
      {compact ? (
        <span className="g-badge__count">({GOOGLE_RATING.count})</span>
      ) : (
        <>
          <Stars size={13} className="g-badge__stars" />
          <span className="g-badge__label">{GOOGLE_RATING.count} ביקורות בגוגל</span>
        </>
      )}
    </a>
  );
}
