import React, { useMemo, useRef, useState } from 'react';
import { CLASSIC_FLORALS, PRODUCTS } from '../data/catalog';
import { useApp } from '../context/AppContext';
import {
  AnnouncementMarquee,
  BottomTabBar,
  DoxyFab,
  MainHeader,
  SafeImage,
} from '../components/Chrome';

const FILTERS = [
  { key: 'All', label: 'All' },
  { key: 'Sneakers', label: 'Sneakers' },
  { key: 'Slides', label: 'Slides' },
  { key: 'Mules', label: 'Mules' },
  { key: 'Flats', label: 'Flats' },
  { key: 'Loafers', label: 'Loafers' },
  { key: 'Block Heels', label: 'Block Heels' },
  { key: 'Under2500', label: 'Under ₹2,500 Edit!' },
] as const;

export function ShopScreen() {
  const { navigate, waitlistShoes, joinWaitlist, showToast } = useApp();
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'low' | 'high'>('featured');
  const [waitlistTarget, setWaitlistTarget] = useState<string | null>(null);
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (activeFilter === 'Under2500') {
        if (p.price >= 2500) return false;
      } else if (activeFilter !== 'All' && p.cat !== activeFilter) {
        return false;
      }
      if (!q) return true;
      return p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q);
    });
    if (sortBy === 'low') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'high') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [activeFilter, searchQuery, sortBy]);

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistTarget) return;
    joinWaitlist(waitlistTarget);
    setWaitlistTarget(null);
    setWaitlistEmail('');
    showToast("You're on the waitlist");
  };

  return (
    <div className="min-h-screen pb-24">
      <AnnouncementMarquee />
      <MainHeader
        showSearch
        onSearchClick={() => {
          searchRef.current?.focus();
          searchRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }}
      />

      <main className="max-w-5xl mx-auto px-page-margin pt-gutter-lg pb-section">
        {/* Heading */}
        <div className="mb-gutter-md">
          <h1 className="font-headline text-headline-lg-mobile text-pink bg-ink rounded-full px-gutter-lg py-gutter-xs inline-block uppercase">
            SHOP ALL
          </h1>
        </div>

        {/* Search + Sort */}
        <div className="flex items-center gap-gutter-sm mb-gutter-md">
          <input
            ref={searchRef}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search shoes"
            aria-label="Search shoes"
            className="nb-border-sm bg-card-cream text-ink rounded-full px-gutter-lg h-11 flex-1 min-w-0 font-body text-body-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'featured' | 'low' | 'high')}
            aria-label="Sort shoes"
            className="nb-border-sm bg-card-cream text-ink rounded-full px-gutter-md h-11 shrink-0 font-label text-label-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ink cursor-pointer"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-gutter-sm overflow-x-auto no-scrollbar pb-gutter-sm mb-gutter-lg">
          {FILTERS.map((f) => {
            const active = activeFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setActiveFilter(f.key)}
                className={`${
                  active ? 'nb-pill bg-teal' : 'nb-border-sm bg-card-cream'
                } text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase shrink-0 cursor-pointer whitespace-nowrap`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Mithai Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 items-stretch gap-gutter-lg mb-section">
            {filteredProducts.map((p) => (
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
        ) : (
          <div className="nb-card bg-card-cream text-ink rounded-xl p-gutter-xl text-center flex flex-col items-center gap-gutter-md mb-section">
            <svg className="w-14 h-14" viewBox="0 0 64 64" aria-hidden="true">
              <g stroke="#1D1A2B" strokeWidth="2.5">
                <circle cx="32" cy="14" r="9" fill="#A9A6EA" />
                <circle cx="48" cy="23" r="9" fill="#A9A6EA" />
                <circle cx="48" cy="41" r="9" fill="#A9A6EA" />
                <circle cx="32" cy="50" r="9" fill="#A9A6EA" />
                <circle cx="16" cy="41" r="9" fill="#A9A6EA" />
                <circle cx="16" cy="23" r="9" fill="#A9A6EA" />
                <circle cx="32" cy="32" r="9" fill="#FCCB63" />
              </g>
              <path
                d="M27 31q2 2 4 0M33 31q2 2 4 0"
                fill="none"
                stroke="#1D1A2B"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <p className="font-body text-body-md text-ink">
              No shoes match yet. Try another filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All');
                setSearchQuery('');
              }}
              className="nb-pill bg-butter-yellow text-ink rounded-full px-gutter-lg py-gutter-xs font-label text-label-sm uppercase cursor-pointer"
            >
              Show all shoes
            </button>
          </div>
        )}

        {/* Launching February: Classic Florals */}
        <section className="pt-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-lg">
            <h2 className="font-headline text-headline-md text-teal bg-ink rounded-xl px-gutter-lg py-gutter-xs inline-block uppercase">
              LAUNCHING FEBRUARY: CLASSIC FLORALS
            </h2>
            <button
              type="button"
              onClick={() => navigate('classic-florals')}
              className="nb-pill bg-lilac text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase cursor-pointer whitespace-nowrap"
            >
              See drop details →
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 items-stretch gap-gutter-lg">
            {CLASSIC_FLORALS.map((item) => {
              const joined = waitlistShoes.includes(item.name);
              return (
                <div key={item.slug} className="flex flex-col h-full gap-gutter-xs">
                  <div
                    onClick={() => navigate('classic-florals')}
                    className={`nb-card relative aspect-square ${item.bg} rounded-xl overflow-hidden cursor-pointer`}
                  >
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
                  <h3 className="font-label text-label-md uppercase mt-gutter-xs text-ink">
                    {item.name}
                  </h3>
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
        </section>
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
                aria-label="Close modal"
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
                value={waitlistEmail}
                onChange={(e) => setWaitlistEmail(e.target.value)}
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

      <DoxyFab aboveTabBar />
      <BottomTabBar />
    </div>
  );
}
