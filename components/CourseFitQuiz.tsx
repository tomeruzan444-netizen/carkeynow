'use client';

import { useState } from 'react';
import { SITE } from '@/lib/siteData';

/* מבחן התאמה לקורס מנעולן רכב.
   הניקוד מקל בכוונה: הקורס פתוח למי שאין לו אנגלית או ניסיון טכני, ולכן
   רוב הצירופים יוצאים "מתאים". רק מי שלא אוהב עבודה בידיים וגם מתקשה
   כמעט בכל השאר מקבל "פחות מתאים כרגע", וגם אז ההמלצה היא שיחה. */

type Option = { label: string; points: number; note?: string };
type Question = { q: string; hint?: string; options: Option[] };

const QUESTIONS: Question[] = [
  {
    q: 'איך אתה מסתדר עם עבודה בידיים?',
    options: [
      { label: 'אוהב לפרק ולתקן דברים', points: 3 },
      { label: 'מסתדר, עשיתי פה ושם תיקונים', points: 2 },
      { label: 'לא ניסיתי הרבה, אבל רוצה ללמוד', points: 2 },
      { label: 'ממש לא אוהב עבודה בידיים', points: 0,
        note: 'מנעולן רכב עובד בידיים כל היום: מפרק צילינדרים, חותך מפתחות ופותח דלתות. שווה לחשוב על זה לפני ההרשמה.' },
    ],
  },
  {
    q: 'כמה נוח לך עם טלפון, טאבלט ומחשב?',
    hint: 'מכשירי הקידוד עובדים עם מסך ותפריטים',
    options: [
      { label: 'נוח לגמרי', points: 3 },
      { label: 'משתמש רגיל, מסתדר', points: 2 },
      { label: 'מתקשה, אבל לומד כשמראים לי', points: 1,
        note: 'מכשירי הקידוד מובילים צעד אחרי צעד על המסך. מי שמסתדר עם וואטסאפ ומצלמה בטלפון יכול ללמוד גם אותם.' },
    ],
  },
  {
    q: 'מה רמת האנגלית שלך?',
    hint: 'זה לא תנאי לקורס',
    options: [
      { label: 'טובה', points: 3 },
      { label: 'בסיסית, מבין מילים כמו Lock ו-Start', points: 3 },
      { label: 'כמעט לא יודע אנגלית', points: 2,
        note: 'אפשר להצליח בקורס גם בלי אנגלית. התוכנות מציגות מילים באנגלית, אבל אלה אותן מילים שחוזרות כל יום, והן נכנסות לראש תוך כדי עבודה.' },
    ],
  },
  {
    q: 'יש לך רישיון נהיגה?',
    options: [
      { label: 'כן', points: 3 },
      { label: 'בתהליך', points: 2,
        note: 'העבודה היא בשטח, אצל הלקוח. כדאי שהרישיון יהיה ביד עד שמתחילים לצאת לקריאות.' },
      { label: 'לא', points: 1,
        note: 'מנעולן רכב נוסע אל הרכב, ולכן בשביל לעבוד בשטח צריך רישיון נהיגה. את המקצוע עצמו אפשר ללמוד גם לפני שיש רישיון.' },
    ],
  },
  {
    q: 'איך אתה מגיב כשמישהו לחוץ ומחכה לך?',
    options: [
      { label: 'נשאר רגוע ועושה את העבודה', points: 3 },
      { label: 'קצת נלחץ, אבל מסתדר', points: 2 },
      { label: 'נלחץ די בקלות', points: 1,
        note: 'לקוח שנעול מחוץ לרכב הוא לקוח לחוץ. הרוגע מגיע עם הניסיון: כשיודעים מה עושים, הלחץ של הלקוח כבר לא עובר אליך.' },
    ],
  },
  {
    q: 'מוכן לצאת לקריאה בערב או בלילה מדי פעם?',
    options: [
      { label: 'כן, זה חלק מהעבודה', points: 3 },
      { label: 'לפעמים', points: 2 },
      { label: 'רק בשעות היום', points: 1,
        note: 'אפשר לעבוד רק ביום, ועבודות כמו שכפול מפתח או קידוד שלט מתאמים מראש. רק חשוב לדעת שקריאות חירום מגיעות גם בלילה, ושם נמצא חלק מהעבודה.' },
    ],
  },
  {
    q: 'מה המטרה שלך מהקורס?',
    options: [
      { label: 'לפתוח עסק עצמאי', points: 3 },
      { label: 'לעבוד אצל מנעולן או בעסק קיים', points: 3 },
      { label: 'הכנסה נוספת לצד העבודה שלי', points: 2 },
      { label: 'עוד לא בטוח, בודק אפשרויות', points: 2 },
    ],
  },
];

const MAX = QUESTIONS.reduce((s, q) => s + Math.max(...q.options.map((o) => o.points)), 0);

type Tier = { key: string; title: string; body: string; color: string };

function tierFor(score: number, noHands = false): Tier {
  if (score >= 14 && !noHands) {
    return {
      key: 'fit',
      title: 'הקורס מתאים לך',
      body: 'יש לך את מה שצריך כדי להתחיל. את השאר, מהמנעול ועד הלקוח הראשון, לומדים בקורס.',
      color: '#2f855a',
    };
  }
  if (score >= 9) {
    return {
      key: 'fit_with_notes',
      title: 'הקורס מתאים לך, עם כמה דברים לשים לב אליהם',
      body: 'אין כאן שום דבר שמונע ממך ללמוד את המקצוע. ריכזנו למטה את הנקודות שכדאי לחזק, כדי שתגיע לקורס מוכן.',
      color: '#c96010',
    };
  }
  return {
    key: 'talk_first',
    title: 'ייתכן שהקורס פחות מתאים לך כרגע',
    body: 'לפי התשובות, כדאי לדבר איתנו לפני שנרשמים. בשיחה קצרה נבין יחד אם המקצוע הזה נכון בשבילך, בלי התחייבות.',
    color: '#55607a',
  };
}

export default function CourseFitQuiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const done = step === QUESTIONS.length;

  function choose(i: number) {
    const next = [...answers, i];
    setAnswers(next);
    if (next.length === QUESTIONS.length) {
      const score = next.reduce((s, a, qi) => s + QUESTIONS[qi].options[a].points, 0);
      if (typeof window !== 'undefined') {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'course_quiz_complete', quiz_result: tierFor(score, next[0] === 3).key });
      }
    }
  }

  const score = answers.reduce((s, a, qi) => s + QUESTIONS[qi].options[a].points, 0);
  const tier = tierFor(score, answers[0] === 3);
  const notes = answers
    .map((a, qi) => QUESTIONS[qi].options[a].note)
    .filter((n): n is string => !!n);

  const waText = encodeURIComponent(`היי, מילאתי את מבחן ההתאמה לקורס מנעולן רכב באתר ויצא לי: "${tier.title}". אשמח לשמוע פרטים על הקורס.`);
  const whatsapp = SITE.whatsapp;

  return (
    <div id="course-fit-quiz" className="my-8 scroll-mt-24 rounded-2xl border border-gray-200 bg-[#f4f6fa] p-5 sm:p-6" dir="rtl">
      {!done ? (
        <div>
          <div className="mb-3 flex items-center justify-between text-xs text-gray-500">
            <span>שאלה {step + 1} מתוך {QUESTIONS.length}</span>
            {step > 0 && (
              <button type="button" onClick={() => setAnswers(answers.slice(0, -1))}
                className="underline hover:text-gray-700">חזרה לשאלה הקודמת</button>
            )}
          </div>
          <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
            <div className="h-full rounded-full bg-[#e8751a] transition-all"
              style={{ width: `${(step / QUESTIONS.length) * 100}%` }} />
          </div>
          <p className="text-lg font-bold text-[#15213b]">{QUESTIONS[step].q}</p>
          {QUESTIONS[step].hint && <p className="mt-1 text-sm text-gray-500">{QUESTIONS[step].hint}</p>}
          <div className="mt-4 grid gap-2">
            {QUESTIONS[step].options.map((o, i) => (
              <button key={o.label} type="button" onClick={() => choose(i)}
                className="rounded-xl border border-gray-300 bg-white px-4 py-3 text-right text-[15px] text-[#15213b] transition hover:border-[#e8751a] hover:bg-[#fff4e8]">
                {o.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div aria-live="polite">
          <p className="text-sm text-gray-500">התוצאה שלך</p>
          <p className="mt-1 text-2xl font-extrabold" style={{ color: tier.color }}>{tier.title}</p>
          <p className="mt-2 text-[15px] leading-relaxed text-gray-700">{tier.body}</p>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-200" aria-hidden="true">
            <div className="h-full rounded-full" style={{ width: `${Math.round((score / MAX) * 100)}%`, background: tier.color }} />
          </div>
          {notes.length > 0 && (
            <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-gray-700">
              {notes.map((n) => (
                <li key={n} className="rounded-lg bg-white p-3">{n}</li>
              ))}
            </ul>
          )}
          <p className="mt-5 font-bold text-[#15213b]">רוצה לשמוע על המחזור הקרוב?</p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <a href={`tel:${SITE.phone}`}
              className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-bold">
              התקשרו: {SITE.phoneDisplay}
            </a>
            {whatsapp && (
              <a href={`https://wa.me/${whatsapp}?text=${waText}`} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-bold text-white"
                style={{ background: '#25D366' }}>
                שלחו הודעה בוואטסאפ
              </a>
            )}
          </div>
          <button type="button" onClick={() => setAnswers([])}
            className="mt-4 text-sm text-gray-500 underline hover:text-gray-700">למלא שוב</button>
        </div>
      )}
    </div>
  );
}
