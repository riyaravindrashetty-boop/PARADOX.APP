import React, { useState } from 'react';
import { ASSETS, getPairVerdict, PRODUCTS } from '../data/catalog';
import { useApp } from '../context/AppContext';
import {
  BottomTabBar,
  DoxyFab,
  MainHeader,
  SafeImage,
} from '../components/Chrome';

export function PairStudioScreen() {
  const { navigate, discoverSpot, foundSpots, showToast } = useApp();
  const [leftIdx, setLeftIdx] = useState(0); // Pista Barfi Sneaker
  const [rightIdx, setRightIdx] = useState(5); // Jalebi Mary Jane
  const [shareOpen, setShareOpen] = useState(false);

  const leftShoe = PRODUCTS[leftIdx];
  const rightShoe = PRODUCTS[rightIdx];
  const verdict = getPairVerdict(leftShoe, rightShoe);
  const spotFound = foundSpots.includes('pair');

  const surpriseMe = () => {
    const nextL = Math.floor(Math.random() * PRODUCTS.length);
    const nextR = (nextL + 1 + Math.floor(Math.random() * (PRODUCTS.length - 1))) % PRODUCTS.length;
    setLeftIdx(nextL);
    setRightIdx(nextR);
  };

  const handleCopyCaption = async () => {
    const caption = `My PAIRADOX mismatch: ${leftShoe.name} × ${rightShoe.name} — "${verdict}" #PairTheUnpairable`;
    try {
      await navigator.clipboard.writeText(caption);
      showToast('Mismatch caption copied!');
    } catch {
      showToast('Ready to share on Instagram!');
    }
    setShareOpen(false);
  };

  return (
    <div className="min-h-screen pb-24">
      <MainHeader />

      <main className="max-w-3xl mx-auto relative px-page-margin pt-gutter-lg pb-section flex flex-col gap-gutter-lg">
        <button
          type="button"
          onClick={() => discoverSpot('pair')}
          aria-label="Secret Pair Points sticker"
          className={`nb-border-sm ${
            spotFound ? 'bg-butter-yellow text-ink' : 'bg-ink text-pink'
          } rounded-full w-8 h-8 flex items-center justify-center absolute top-4 right-4 z-10 font-headline text-headline-md cursor-pointer`}
        >
          ?
        </button>

        <div>
          <h1 className="font-headline text-headline-lg-mobile text-teal bg-ink rounded-full px-gutter-lg py-gutter-xs inline-block uppercase mb-gutter-xs">
            PAIR THE UNPAIRABLE
          </h1>
          <p className="font-body text-body-md text-ink">
            Mix any two shoes and wear the paradox.
          </p>
        </div>

        {/* Side-by-Side Mismatch Studio */}
        <div className="relative grid grid-cols-2 gap-gutter-md items-start">
          {/* Spinning Pink Flower with X in middle */}
          <div className="absolute left-1/2 top-24 sm:top-32 -translate-x-1/2 z-20 flex items-center justify-center pointer-events-none">
            <svg className="flower-spin w-12 h-12" viewBox="0 0 64 64" aria-hidden="true">
              <g stroke="#1D1A2B" strokeWidth="2.5">
                <circle cx="32" cy="14" r="9" fill="#F47CAB" />
                <circle cx="48" cy="23" r="9" fill="#F47CAB" />
                <circle cx="48" cy="41" r="9" fill="#F47CAB" />
                <circle cx="32" cy="50" r="9" fill="#F47CAB" />
                <circle cx="16" cy="41" r="9" fill="#F47CAB" />
                <circle cx="16" cy="23" r="9" fill="#F47CAB" />
                <circle cx="32" cy="32" r="10" fill="#FCCB63" />
              </g>
            </svg>
            <span className="absolute bg-butter-yellow rounded-full w-6 h-6 flex items-center justify-center font-headline text-headline-md text-ink">
              ×
            </span>
          </div>

          {/* Left Tile */}
          <div className="flex flex-col items-center gap-gutter-sm">
            <div
              className={`nb-card arch-top w-full aspect-square ${leftShoe.bg} overflow-hidden`}
            >
              <SafeImage
                src={leftShoe.img}
                alt={leftShoe.name}
                className="w-full h-full object-cover"
                fallbackLabel={leftShoe.name}
              />
            </div>
            <div className="flex items-center justify-between w-full gap-gutter-xs">
              <button
                type="button"
                onClick={() => setLeftIdx((leftIdx + PRODUCTS.length - 1) % PRODUCTS.length)}
                aria-label="Previous left shoe"
                className="nb-pill bg-card-cream text-ink rounded-full w-8 h-8 flex items-center justify-center font-label text-label-md cursor-pointer shrink-0"
              >
                ‹
              </button>
              <span className="font-label text-label-sm uppercase text-center leading-tight">
                {leftShoe.name}
              </span>
              <button
                type="button"
                onClick={() => setLeftIdx((leftIdx + 1) % PRODUCTS.length)}
                aria-label="Next left shoe"
                className="nb-pill bg-card-cream text-ink rounded-full w-8 h-8 flex items-center justify-center font-label text-label-md cursor-pointer shrink-0"
              >
                ›
              </button>
            </div>
          </div>

          {/* Right Tile */}
          <div className="flex flex-col items-center gap-gutter-sm">
            <div
              className={`nb-card arch-bottom w-full aspect-square ${rightShoe.bg} overflow-hidden`}
            >
              <SafeImage
                src={rightShoe.img}
                alt={rightShoe.name}
                className="w-full h-full object-cover"
                fallbackLabel={rightShoe.name}
              />
            </div>
            <div className="flex items-center justify-between w-full gap-gutter-xs">
              <button
                type="button"
                onClick={() => setRightIdx((rightIdx + PRODUCTS.length - 1) % PRODUCTS.length)}
                aria-label="Previous right shoe"
                className="nb-pill bg-card-cream text-ink rounded-full w-8 h-8 flex items-center justify-center font-label text-label-md cursor-pointer shrink-0"
              >
                ‹
              </button>
              <span className="font-label text-label-sm uppercase text-center leading-tight">
                {rightShoe.name}
              </span>
              <button
                type="button"
                onClick={() => setRightIdx((rightIdx + 1) % PRODUCTS.length)}
                aria-label="Next right shoe"
                className="nb-pill bg-card-cream text-ink rounded-full w-8 h-8 flex items-center justify-center font-label text-label-md cursor-pointer shrink-0"
              >
                ›
              </button>
            </div>
          </div>
        </div>

        {/* Action Pills */}
        <div className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={surpriseMe}
            className="nb-btn bg-butter-yellow text-ink rounded-full py-gutter-sm font-label text-label-lg uppercase cursor-pointer"
          >
            Surprise me
          </button>
          <div className="grid grid-cols-2 gap-gutter-sm">
            <button
              type="button"
              onClick={() => navigate('product', { productSlug: leftShoe.slug })}
              className="nb-btn bg-pink text-ink rounded-full py-gutter-sm text-center font-label text-label-md uppercase tabular-nums cursor-pointer"
            >
              Shop left · {leftShoe.label}
            </button>
            <button
              type="button"
              onClick={() => navigate('product', { productSlug: rightShoe.slug })}
              className="nb-btn bg-butter-yellow text-ink rounded-full py-gutter-sm text-center font-label text-label-md uppercase tabular-nums cursor-pointer"
            >
              Shop right · {rightShoe.label}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setShareOpen(true)}
            className="nb-btn bg-lilac text-ink rounded-full py-gutter-sm font-label text-label-md uppercase cursor-pointer"
          >
            Share my mismatch on Instagram
          </button>
        </div>

        {/* Doxy Verdict Bubble */}
        <div className="nb-card bg-card-cream text-ink rounded-xl p-gutter-md flex items-center gap-gutter-md">
          <SafeImage
            src={ASSETS.doxySwirl}
            alt="Doxy"
            className="w-10 h-10 object-contain shrink-0"
            fallbackLabel="?"
          />
          <p className="font-body text-body-sm text-ink">{verdict}</p>
        </div>
      </main>

      {/* Share Mismatch Modal */}
      {shareOpen && (
        <div className="fixed inset-0 bg-ink/50 z-50 flex items-center justify-center p-page-margin">
          <div className="nb-modal bg-light-surface text-ink w-full max-w-sm p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md uppercase">Share Mismatch</h2>
              <button
                type="button"
                onClick={() => setShareOpen(false)}
                aria-label="Close share dialog"
                className="nb-border-sm bg-card-cream rounded-full w-8 h-8 flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="nb-card bg-card-cream rounded-xl p-gutter-md flex flex-col gap-gutter-sm">
              <div className="grid grid-cols-2 gap-gutter-sm">
                <div className={`${leftShoe.bg} nb-border-sm rounded-lg overflow-hidden aspect-square`}>
                  <SafeImage src={leftShoe.img} alt={leftShoe.name} className="w-full h-full object-cover" />
                </div>
                <div className={`${rightShoe.bg} nb-border-sm rounded-lg overflow-hidden aspect-square`}>
                  <SafeImage src={rightShoe.img} alt={rightShoe.name} className="w-full h-full object-cover" />
                </div>
              </div>
              <p className="font-label text-label-sm uppercase text-center">
                {leftShoe.name} × {rightShoe.name}
              </p>
              <p className="font-body text-body-sm text-center">"{verdict}"</p>
            </div>
            <button
              type="button"
              onClick={handleCopyCaption}
              className="nb-btn bg-pink text-ink rounded-full py-gutter-sm font-label text-label-md uppercase cursor-pointer"
            >
              Copy Story Caption
            </button>
          </div>
        </div>
      )}

      <DoxyFab aboveTabBar />
      <BottomTabBar />
    </div>
  );
}
