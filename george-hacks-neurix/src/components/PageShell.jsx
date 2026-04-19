import React from 'react';

export default function PageShell({
  eyebrow,
  title,
  subtitle,
  actions,
  children,
  contentClassName = '',
  heroSize = 'default',
  contentMax = 'max-w-5xl',
  tone = 'blue' // blue (default), emerald (success), rose (alert)
}) {
  const heroPad = heroSize === 'compact' ? 'py-8 md:py-10' : 'py-12 md:py-16';

  const toneMap = {
    blue: {
      hero: 'bg-blue-800 text-white',
      eyebrow: 'text-blue-200',
      subtitle: 'text-blue-100',
    },
    emerald: {
      hero: 'bg-emerald-700 text-white',
      eyebrow: 'text-emerald-200',
      subtitle: 'text-emerald-100',
    },
    rose: {
      hero: 'bg-rose-700 text-white',
      eyebrow: 'text-rose-200',
      subtitle: 'text-rose-100',
    }
  };

  const currentTone = toneMap[tone] || toneMap.blue;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Hero Band */}
      <header className={`${currentTone.hero} ${heroPad} px-6`}>
        <div className={`mx-auto ${contentMax} flex flex-col md:flex-row md:items-end justify-between gap-6`}>
          <div>
            {eyebrow && <p className={`text-sm font-bold uppercase tracking-wider mb-2 ${currentTone.eyebrow}`}>{eyebrow}</p>}
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">{title}</h1>
            {subtitle && <p className={`text-lg max-w-2xl ${currentTone.subtitle}`}>{subtitle}</p>}
          </div>
          {actions && (
            <div className="flex-shrink-0">
              {actions}
            </div>
          )}
        </div>
      </header>

      {/* Content Area */}
      <main className={`flex-1 mx-auto w-full px-6 py-8 ${contentMax} ${contentClassName}`}>
        {children}
      </main>
    </div>
  );
}