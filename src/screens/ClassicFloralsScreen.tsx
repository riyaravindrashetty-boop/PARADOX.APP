import React, { useState } from 'react';
import { CLASSIC_FLORALS } from '../data/catalog';
import { useApp } from '../context/AppContext';
import { DoxyFab, MainHeader, SafeImage } from '../components/Chrome';

export function ClassicFloralsScreen() {
  const { navigate, waitlistShoes, joinWaitlist, showToast, discoverSpot, foundSpots } = useApp();
  const [waitlistTarget, setWaitlistTarget] = useState<string | null>(null);
  const [email, setEmail] = useState('');

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistTarget) return;
    joinWaitlist(waitlistTarget);
    setWaitlistTarget(null);
    setEmail('');
    showToast("You're on the waitlist");
  };

  const spotFound = foundSpots.includes('florals');

  return (
    <div className="min-h-screen pb-20">
      <MainHeader backLabel="← Shop" onBack={() => navigate('shop')} />

      {/* Full-Bleed Lilac Scalloped Header */}
      <section className="scallop-lilac bg-lilac text-ink px-page-margin py-section text-center flex flex-col items-center gap-gutter-sm mb-gutter-xl relative">
        <button
          type="button"
          onClick={() => discoverSpot('florals')}
          aria-label="Secret Pair Points sticker"
          title="Spot the ?"
          className={`nb-border-sm ${
            spotFound ? 'bg-butter-yellow text-ink' : 'bg-ink text-pink'
          } rounded-full w-8 h-8 flex items-center justify-center absolute top-4 right-4 font-headline text-headline-md cursor-pointer`}
        >
          ?
        </button>

        <span className="nb-pill bg-butter-yellow text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase">
          LAUNCHING FEBRUARY
        </span>
        <h1 className="font-headline text-headline-lg-mobile text-ink uppercase">
          CLASSIC FLORALS
        </h1>
        <p className="font-body text-body-md text-ink max-w-xs">
          Thread-embroidered florals and paisley on a cream base.
        </p>

        {/* 5-Circle Palette Strip */}
        <div className="flex items-center gap-gutter-sm mt-gutter-xs">
          <span className="nb-border-sm w-6 h-6 rounded-full bg-pink" />
          <span className="nb-border-sm w-6 h-6 rounded-full bg-sky-blue" />
          <span className="nb-border-sm w-6 h-6 rounded-full bg-lilac" />
          <span className="nb-border-sm w-6 h-6 rounded-full bg-butter-yellow" />
          <span className="nb-border-sm w-6 h-6 rounded-full bg-teal" />
        </div>
        <p className="font-body text-body-sm text-ink">
          Pink, blue, purple and yellow florals on a cream base.
        </p>
      </section>

      {/* Grid of 6 Classic Florals */}
      <main className="max-w-5xl mx-auto px-page-margin pb-section">
        <div className="grid grid-cols-2 md:grid-cols-3 items-stretch gap-gutter-lg">
          {CLASSIC_FLORALS.map((item) => {
            const joined = waitlistShoes.includes(item.name);
            return (
              <div key={item.slug} className="flex flex-col h-full gap-gutter-xs">
                <div className={`nb-card relative aspect-square ${item.bg} rounded-xl overflow-hidden`}>
                  <span className="nb-pill absolute z-10 top-gutter-sm right-gutter-sm bg-butter-yellow text-ink font-label text-label-sm uppercase rounded-full px-gutter-sm py-0.5">
                    Feb
                  </span>
                  <SafeImage
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    fallbackLabel={item.name}
                  />
                </div>
                <h2 className="font-label text-label-md uppercase mt-gutter-xs text-ink">
                  {item.name}
                </h2>
                <div className="mt-auto pt-gutter-xs">
                  <button
                    type="button"
                    onClick={() => setWaitlistTarget(item.name)}
                    className={`nb-pill ${
                      joined ? 'bg-teal' : 'bg-card-cream'
                    } text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase cursor-pointer`}
                  >
                    {joined ? 'On waitlist ✓' : 'Notify me'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Waitlist Modal */}
      {waitlistTarget && (
        <div className="fixed inset-0 bg-ink/50 z-50 flex items-center justify-center p-page-margin">
          <div className="nb-modal bg-light-surface text-ink w-full max-w-sm p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md uppercase">
                Notify me: {waitlistTarget}
              </h2>
              <button
                type="button"
                onClick={() => setWaitlistTarget(null)}
                aria-label="Close waitlist modal"
                className="nb-border-sm bg-card-cream rounded-full w-8 h-8 flex items-center justify-center cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>
            <p className="font-body text-body-sm">Classic Florals launches in February.</p>
            <form onSubmit={handleWaitlistSubmit} className="flex flex-col gap-gutter-sm">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                aria-label="Email"
                className="nb-border-sm bg-card-cream rounded-full px-gutter-md py-gutter-xs font-body text-body-sm"
              />
              <button
                type="submit"
                className="nb-btn bg-pink text-ink rounded-full py-gutter-sm font-label text-label-md uppercase cursor-pointer"
              >
                Add me to the waitlist
              </button>
            </form>
          </div>
        </div>
      )}

      <DoxyFab aboveTabBar={false} />
    </div>
  );
}
