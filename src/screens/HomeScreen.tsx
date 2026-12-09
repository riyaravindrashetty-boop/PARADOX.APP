import React from 'react';
import { ASSETS, JOURNAL_ARTICLES, PRODUCTS } from '../data/catalog';
import { useApp } from '../context/AppContext';
import {
  AnnouncementMarquee,
  BottomTabBar,
  DoxyFab,
  MainHeader,
  SafeImage,
} from '../components/Chrome';

export function HomeScreen() {
  const { navigate, discoverSpot, foundSpots, pairPoints } = useApp();
  const featured = PRODUCTS.slice(0, 4);
  const heroShoe = PRODUCTS[5]; // Jalebi Mary Jane
  const secondShoe = PRODUCTS[0]; // Pista Barfi Sneaker
  const homeSpotFound = foundSpots.includes('home');

  return (
    <div className="min-h-screen pb-24">
      <AnnouncementMarquee />
      <MainHeader showSearch />

      <main className="max-w-5xl mx-auto px-page-margin pt-gutter-lg pb-section flex flex-col gap-section relative">
        {/* Hidden ? Easter Egg */}
        <button
          type="button"
          onClick={() => discoverSpot('home')}
          aria-label="Secret Pair Points sticker"
          className={`nb-border-sm ${
            homeSpotFound ? 'bg-butter-yellow text-ink' : 'bg-ink text-pink'
          } rounded-full w-8 h-8 flex items-center justify-center absolute top-4 right-4 z-10 font-headline text-headline-md cursor-pointer`}
        >
          ?
        </button>

        {/* Hero Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-center">
          <div className="flex flex-col gap-gutter-md items-start">
            <span className="nb-pill bg-butter-yellow text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase">
              Mithai Drop 01 · Live Now
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-ink uppercase">
              WEAR THE PARADOX
            </h1>
            <p className="font-body text-body-md text-ink max-w-md">
              Handcrafted Indian footwear where opposites meet—mirror work, mithai palettes, and
              everyday sneakers built to be mismatched.
            </p>
            <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="nb-btn bg-pink text-ink rounded-full px-gutter-xl py-gutter-sm font-label text-label-lg uppercase cursor-pointer"
              >
                Shop Mithai Drop
              </button>
              <button
                type="button"
                onClick={() => navigate('pair')}
                className="nb-btn bg-butter-yellow text-ink rounded-full px-gutter-xl py-gutter-sm font-label text-label-lg uppercase cursor-pointer"
              >
                Pair Studio
              </button>
            </div>
          </div>

          {/* Arch Dual-Shoe Showcase */}
          <div className="grid grid-cols-2 gap-gutter-md items-end">
            <button
              type="button"
              onClick={() => navigate('product', { productSlug: heroShoe.slug })}
              className="nb-hero-arch bg-sky-blue aspect-square overflow-hidden cursor-pointer group"
            >
              <SafeImage
                src={heroShoe.img}
                alt={heroShoe.name}
                className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                fallbackLabel={heroShoe.name}
              />
            </button>
            <button
              type="button"
              onClick={() => navigate('product', { productSlug: secondShoe.slug })}
              className="nb-card arch-bottom bg-teal aspect-square overflow-hidden cursor-pointer group"
            >
              <SafeImage
                src={secondShoe.img}
                alt={secondShoe.name}
                className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                fallbackLabel={secondShoe.name}
              />
            </button>
          </div>
        </section>

        {/* Featured Mithai Grid */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-lg">
            <h2 className="font-headline text-headline-md text-pink bg-ink rounded-full px-gutter-lg py-gutter-xs inline-block uppercase">
              MITHAI SPECIALS
            </h2>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="nb-pill bg-card-cream text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase cursor-pointer"
            >
              View all 8 →
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 items-stretch gap-gutter-lg">
            {featured.map((p) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => navigate('product', { productSlug: p.slug })}
                className="flex flex-col h-full text-left cursor-pointer group"
              >
                <div
                  className={`nb-card relative aspect-square w-full ${p.bg} rounded-xl overflow-hidden transition-transform duration-150 group-hover:-translate-y-0.5`}
                >
                  <SafeImage
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full object-cover"
                    fallbackLabel={p.name}
                  />
                </div>
                <h3 className="font-label text-label-md uppercase mt-gutter-sm text-ink">
                  {p.name}
                </h3>
                <p className="font-body text-body-sm text-ink/80">{p.cat}</p>
                <div className="mt-auto pt-gutter-xs">
                  <span className="nb-pill bg-butter-yellow text-ink font-price text-price-pill rounded-full px-gutter-md py-0.5 inline-block tabular-nums">
                    {p.label}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Classic Florals Teaser */}
        <section className="nb-card bg-lilac text-ink rounded-xl p-gutter-lg flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs items-start">
            <span className="nb-pill bg-butter-yellow text-ink rounded-full px-gutter-md py-0.5 font-label text-label-sm uppercase">
              Launching February
            </span>
            <h2 className="font-headline text-headline-lg-mobile uppercase">CLASSIC FLORALS</h2>
            <p className="font-body text-body-md max-w-md">
              Thread-embroidered florals and paisley on a cream base. Join the waitlist before the
              drop lands.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('classic-florals')}
            className="nb-btn bg-card-cream text-ink rounded-full px-gutter-xl py-gutter-sm font-label text-label-md uppercase shrink-0 cursor-pointer"
          >
            Preview 6 pairs →
          </button>
        </section>

        {/* Editorial & Club Strip */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <button
            type="button"
            onClick={() => navigate('our-story')}
            className="nb-card bg-teal text-ink rounded-xl p-gutter-lg text-left flex flex-col gap-gutter-sm cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="font-headline text-headline-md uppercase">Our Story</span>
              <span className="nb-border-sm bg-card-cream rounded-full p-1.5 flex items-center justify-center shrink-0">
                <SafeImage src={ASSETS.pInk} alt="P∞?" className="w-7 h-7 object-contain" />
              </span>
            </div>
            <p className="font-body text-body-sm">
              What is behind Pairadox? Comfort, quality, design, and the P, ∞ and ?.
            </p>
            <span className="font-label text-label-sm uppercase mt-auto">Read story →</span>
          </button>

          <button
            type="button"
            onClick={() =>
              navigate('journal-article', { articleSlug: JOURNAL_ARTICLES[0].slug })
            }
            className="nb-card bg-butter-yellow text-ink rounded-xl p-gutter-lg text-left flex flex-col gap-gutter-sm cursor-pointer group"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-headline text-headline-md uppercase">The Journal</span>
              <div className="nb-border-sm w-12 h-9 rounded-md overflow-hidden shrink-0">
                <SafeImage
                  src={ASSETS.mithaiEditorial}
                  alt="Mithai stall editorial"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <p className="font-body text-body-sm">
              Why we put mithai on a shoe, craft for Tuesdays, and styling paradoxes.
            </p>
            <span className="font-label text-label-sm uppercase mt-auto group-hover:underline">Explore 4 essays →</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('club')}
            className="nb-card bg-pink text-ink rounded-xl p-gutter-lg text-left flex flex-col gap-gutter-sm cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="font-headline text-headline-md uppercase">Pairadox Club</span>
              <span className="nb-pill bg-card-cream text-ink rounded-full px-gutter-sm py-0.5 font-label text-label-sm tabular-nums">
                {pairPoints} pts
              </span>
            </div>
            <p className="font-body text-body-sm">
              Flip your Sole Mate card, climb from Curious ? to Paradox ∞, and play for points.
            </p>
            <span className="font-label text-label-sm uppercase mt-auto">Open Club card →</span>
          </button>
        </section>
      </main>

      <DoxyFab aboveTabBar />
      <BottomTabBar />
    </div>
  );
}
