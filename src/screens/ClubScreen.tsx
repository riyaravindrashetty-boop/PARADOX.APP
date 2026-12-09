import React, { useState } from 'react';
import { ASSETS } from '../data/catalog';
import { useApp } from '../context/AppContext';
import {
  BottomTabBar,
  DoxyFab,
  MainHeader,
  SafeImage,
} from '../components/Chrome';

export function ClubScreen() {
  const { pairPoints, clubActivated } = useApp();
  const [flipped, setFlipped] = useState(false);

  const currentTier =
    pairPoints >= 1800 ? 'Paradox ∞' : pairPoints >= 800 ? 'Bold !' : 'Curious ?';
  const nextGoal = pairPoints >= 800 ? 1800 : 800;
  const pointsToGo = Math.max(0, nextGoal - pairPoints);
  const progressPct =
    pairPoints >= 1800 ? 100 : Math.min(100, Math.round((pairPoints / nextGoal) * 100));

  const handleFlip = () => setFlipped((f) => !f);

  return (
    <div className="min-h-screen pb-24">
      <MainHeader />

      <main className="max-w-3xl mx-auto px-page-margin pt-gutter-lg pb-section flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg-mobile text-teal bg-ink rounded-full px-gutter-lg py-gutter-xs inline-block uppercase mb-gutter-xs">
            THE PAIRADOX CLUB
          </h1>
          <p className="font-body text-body-sm text-ink">
            Turn into a Sole Mate: spend ₹5,000 on a single order and your card activates
            automatically, with the message &apos;You&apos;ve earned your card.&apos;
          </p>
        </div>

        {/* Digital Member Card (Tap to Flip) */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleFlip}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleFlip();
            }
          }}
          aria-label="Tap to flip digital member card"
          className={`member-card ${
            flipped ? 'bg-peach' : 'bg-lilac'
          } text-ink p-gutter-lg relative overflow-hidden cursor-pointer max-w-md w-full mx-auto transition-colors duration-200`}
        >
          {!flipped ? (
            <div className="flex flex-col justify-between gap-gutter-lg">
              <div className="flex items-center justify-between">
                <SafeImage
                  src={ASSETS.wordmark}
                  alt="PAIRADOX"
                  className="h-6 w-auto"
                  fallbackLabel="PAIRADOX"
                />
                <span className="font-label text-label-sm uppercase">Tap to flip</span>
              </div>
              <div className="flex justify-center py-gutter-sm">
                <SafeImage
                  src={ASSETS.doxySwirl}
                  alt="PAIRADOX Infinity Swirl"
                  className="w-20 h-auto object-contain drop-shadow-[3px_4px_0_#1D1A2B]"
                  fallbackLabel="P∞?"
                />
              </div>
              <div
                className="flex items-center justify-between pt-gutter-xs"
                style={{ borderTop: '3px solid #FCCB63' }}
              >
                <span className="font-label text-label-sm uppercase">
                  {clubActivated ? 'Sole Mate · Active' : 'Sole Mate'}
                </span>
                <span className="font-label text-label-md tabular-nums">NO.0042</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col justify-between gap-gutter-lg">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase">Pairadox Club</span>
                <span className="material-symbols-outlined">contactless</span>
              </div>
              <div className="flex justify-center py-gutter-sm">
                <SafeImage
                  src={ASSETS.doxySwirl}
                  alt="PAIRADOX Infinity Swirl"
                  className="w-20 h-auto object-contain"
                  fallbackLabel="P∞?"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase">{currentTier} Tier</span>
                <span className="font-label text-label-md tabular-nums">NO.0042</span>
              </div>
            </div>
          )}
        </div>

        {/* Balance & Progress */}
        <div className="nb-card bg-card-cream text-ink rounded-xl p-gutter-md flex flex-col gap-gutter-xs">
          <div className="flex items-baseline justify-between">
            <span className="font-headline text-headline-md text-ink tabular-nums">
              {pairPoints} Pair Points
            </span>
            <span className="font-label text-label-sm uppercase tabular-nums">
              {pointsToGo > 0 ? `${pointsToGo} points to go` : 'Top tier unlocked'}
            </span>
          </div>
          <div className="w-full h-3.5 bg-light-surface nb-border-sm rounded-full overflow-hidden">
            <div
              className="h-full bg-pink transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="font-body text-body-sm text-ink">
            {pairPoints >= 800
              ? 'Bold ! → Paradox ∞ (Paradox starts at 1,800)'
              : 'Curious ? → Bold ! (Bold starts at 800)'}
          </p>
        </div>

        {/* Tier Ladder */}
        <section>
          <h2 className="font-headline text-headline-md text-ink uppercase mb-gutter-sm">
            Tier Ladder
          </h2>
          <div className="flex md:grid md:grid-cols-3 gap-gutter-md overflow-x-auto no-scrollbar pb-gutter-sm">
            <div
              className="shrink-0 w-64 md:w-auto bg-teal text-ink rounded-md p-gutter-lg flex flex-col gap-gutter-xs"
              style={{ border: '3px dashed #1D1A2B' }}
            >
              <h3 className="font-headline text-headline-md uppercase">Curious ?</h3>
              <p className="font-body text-body-sm">
                Unlocks with card activation (~333 pts from a ₹5,000 order). 12h early access,
                1.5X birthday pts, charm &amp; 10% off merch.
              </p>
            </div>
            <div
              className="shrink-0 w-64 md:w-auto bg-pink text-ink rounded-md p-gutter-lg flex flex-col gap-gutter-xs"
              style={{ border: '3px dashed #1D1A2B' }}
            >
              <h3 className="font-headline text-headline-md uppercase">Bold !</h3>
              <p className="font-body text-body-sm">
                800 pts (₹12,000 spend). 24h early access, 1.5X birthday pts + free socks, charm
                &amp; 20% off merch, embroidered card.
              </p>
            </div>
            <div
              className="shrink-0 w-64 md:w-auto bg-butter-yellow text-ink rounded-md p-gutter-lg flex flex-col gap-gutter-xs"
              style={{ border: '3px dashed #1D1A2B' }}
            >
              <h3 className="font-headline text-headline-md uppercase">Paradox ∞</h3>
              <p className="font-body text-body-sm">
                1,800 pts (₹27,000 spend). 48h early access, co-create a Member-Made shoe, 30% off
                merch &amp; physical embroidered card.
              </p>
            </div>
          </div>
        </section>

        {/* Earn Pair Points */}
        <section className="nb-card bg-card-cream text-ink rounded-xl p-gutter-lg">
          <h2 className="font-headline text-headline-md uppercase mb-gutter-md">
            EARN PAIR POINTS
          </h2>
          <div className="flex flex-col gap-gutter-sm font-body text-body-sm">
            {[
              ['Purchase (spend ₹15)', '1 point'],
              ['First purchase in a new category', '50 points'],
              ['Sign up for the Club', '50 points'],
              ['Leave a review', '20 points'],
              ['Refer a friend who purchases', '25 points'],
              ['Find hidden "?" & tag us', '5 points'],
              ['Earn awards through games', 'Game rules'],
            ].map(([label, pts], idx, arr) => (
              <div
                key={label}
                className="flex justify-between gap-gutter-md pb-gutter-xs"
                style={
                  idx < arr.length - 1 ? { borderBottom: '1.5px solid var(--line)' } : undefined
                }
              >
                <span>{label}</span>
                <span className="font-label shrink-0 tabular-nums">{pts}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <DoxyFab aboveTabBar />
      <BottomTabBar />
    </div>
  );
}
