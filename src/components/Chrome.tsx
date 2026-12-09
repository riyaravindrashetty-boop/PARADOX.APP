import React, { useEffect, useState } from 'react';
import { ASSETS } from '../data/catalog';
import { useApp } from '../context/AppContext';
import { ScreenId } from '../types';
import { CustomArtIllustration } from './BrandArtwork';

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc =
    src.startsWith('/') && !src.startsWith('//')
      ? import.meta.env.BASE_URL.replace(/\/$/, '') + src
      : src;

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (src.startsWith('art:')) {
    return <CustomArtIllustration artKey={src} alt={alt} className={className} />;
  }

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-card-cream/80 text-ink p-3 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-headline-md text-ink">P∞?</span>
        {fallbackLabel && <span className="font-label text-label-sm uppercase mt-1">{fallbackLabel}</span>}
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function BagIconButton() {
  const { bagCount, navigate } = useApp();
  return (
    <button
      type="button"
      onClick={() => navigate('bag')}
      aria-label={`Shopping bag, ${bagCount} items`}
      className="relative w-10 h-10 inline-flex items-center justify-center cursor-pointer"
    >
      <svg className="w-7 h-7" viewBox="0 0 32 32" aria-hidden="true">
        <path
          d="M11 12V9a5 5 0 0 1 10 0v3"
          fill="none"
          stroke="#1D1A2B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M5 12h22l-1.6 15.2a2 2 0 0 1-2 1.8H8.6a2 2 0 0 1-2-1.8z"
          fill="#F47CAB"
          stroke="#1D1A2B"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M16 17.2l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z"
          fill="#FCCB63"
          stroke="#1D1A2B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <span className="nb-border-sm absolute -top-0.5 -right-0.5 bg-pink text-ink font-label text-label-sm rounded-full px-1.5 leading-tight tabular-nums">
        {bagCount}
      </span>
    </button>
  );
}

export function DoxyAvatarSvg({ wink = false }: { wink?: boolean }) {
  return (
    <svg className="w-9 h-9" viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M22 22c0-7 5-12 12-12 8 0 13 5 13 12 0 6-5 9-9 11-3 2-4 4-4 7v2h-8v-3c0-5 2-9 7-12 3-2 5-4 5-6 0-3-2-5-5-5-3 0-5 2-5 5z"
        fill="#7FB3AE"
        stroke="#1D1A2B"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="29" cy="20" r="3.2" fill="#FFFAF0" stroke="#1D1A2B" strokeWidth="1.5" />
      <circle cx="29.5" cy="20" r="1.4" fill="#1D1A2B" />
      {wink ? (
        <path
          d="M35 20q3 -2 6 0"
          fill="none"
          stroke="#1D1A2B"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ) : (
        <>
          <circle cx="38" cy="20" r="3.2" fill="#FFFAF0" stroke="#1D1A2B" strokeWidth="1.5" />
          <circle cx="38.5" cy="20" r="1.4" fill="#1D1A2B" />
        </>
      )}
      <circle cx="26" cy="24" r="2.2" fill="#F47CAB" />
      <circle cx="41" cy="24" r="2.2" fill="#F47CAB" />
      <path
        d="M30 25q3.5 3 7 0"
        fill="none"
        stroke="#1D1A2B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="26" cy="52" rx="5.5" ry="3.5" fill="#F47CAB" stroke="#1D1A2B" strokeWidth="2.2" />
      <ellipse cx="37" cy="52" rx="5.5" ry="3.5" fill="#FCCB63" stroke="#1D1A2B" strokeWidth="2.2" />
    </svg>
  );
}

export function AnnouncementMarquee() {
  return (
    <div className="bg-ink text-cream-bg overflow-hidden py-gutter-xs border-b-2 border-ink">
      <div className="marquee-track">
        <span className="font-label text-label-sm uppercase px-gutter-lg">
          BECOME OUR SOLE MATE! ✦ 30% OFF ON YOUR FIRST PURCHASE ✦
        </span>
        <span className="font-label text-label-sm uppercase px-gutter-lg">
          BECOME OUR SOLE MATE! ✦ 30% OFF ON YOUR FIRST PURCHASE ✦
        </span>
        <span className="font-label text-label-sm uppercase px-gutter-lg">
          BECOME OUR SOLE MATE! ✦ 30% OFF ON YOUR FIRST PURCHASE ✦
        </span>
        <span className="font-label text-label-sm uppercase px-gutter-lg">
          BECOME OUR SOLE MATE! ✦ 30% OFF ON YOUR FIRST PURCHASE ✦
        </span>
      </div>
    </div>
  );
}

export function MainHeader({
  showSearch = false,
  onSearchClick,
  backLabel,
  onBack,
  rightSlot,
}: {
  showSearch?: boolean;
  onSearchClick?: () => void;
  backLabel?: string;
  onBack?: () => void;
  rightSlot?: React.ReactNode;
}) {
  const { navigate, setDrawerOpen } = useApp();

  return (
    <header className="nb-header sticky top-0 z-40 bg-light-surface px-page-margin py-gutter-sm">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm min-w-0">
          {backLabel && onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="font-label text-label-md text-ink inline-flex items-center gap-gutter-xs whitespace-nowrap shrink-0 cursor-pointer hover:underline"
            >
              {backLabel}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="w-10 h-10 inline-flex items-center justify-center rounded-full text-ink cursor-pointer"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => navigate('home')}
          aria-label="PAIRADOX Home"
          className="flex items-center justify-center cursor-pointer shrink-0"
        >
          <SafeImage
            src={ASSETS.wordmark}
            alt="PAIRADOX"
            className="h-8 w-auto object-contain"
            fallbackLabel="PAIRADOX"
          />
        </button>

        <div className="flex items-center gap-gutter-xs shrink-0">
          {showSearch && (
            <button
              type="button"
              onClick={onSearchClick || (() => navigate('shop'))}
              aria-label="Search"
              className="w-9 h-9 inline-flex items-center justify-center rounded-full text-ink cursor-pointer"
            >
              <span className="material-symbols-outlined">search</span>
            </button>
          )}
          {rightSlot ?? <BagIconButton />}
        </div>
      </div>
    </header>
  );
}

export function BottomTabBar() {
  const { screen, navigate } = useApp();

  const tabs: Array<{ id: ScreenId; label: string; icon: string }> = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'shop', label: 'Shop', icon: 'storefront' },
    { id: 'pair', label: 'Pair', icon: 'style' },
    { id: 'play', label: 'Play', icon: 'extension' },
    { id: 'club', label: 'Club', icon: 'stars' },
    { id: 'our-story', label: 'Our Story', icon: 'auto_stories' },
  ];

  return (
    <nav aria-label="Primary navigation" className="fixed bottom-0 inset-x-0 z-40">
      <div
        role="tablist"
        aria-label="Primary navigation"
        className="nb-tab-bar bg-light-surface px-gutter-xs sm:px-gutter-sm py-gutter-sm"
      >
        <div className="max-w-3xl mx-auto grid grid-cols-6 gap-1 sm:gap-gutter-xs items-center">
          {tabs.map((tab) => {
            const active = screen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => navigate(tab.id)}
                className={`rounded-full py-gutter-xs px-1 flex flex-col items-center justify-center cursor-pointer transition-colors ${
                  active ? 'nb-tab-active bg-butter-yellow text-ink' : 'text-ink hover:bg-card-cream/70'
                }`}
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  {tab.icon}
                </span>
                <span className="font-label text-[10px] sm:text-label-sm whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export function DoxyFab({ aboveTabBar = true }: { aboveTabBar?: boolean }) {
  const { navigate, doxyBalloonOpen, setDoxyBalloonOpen } = useApp();
  return (
    <div
      className={`fixed right-4 ${
        aboveTabBar ? 'bottom-20' : 'bottom-6'
      } z-40 flex items-center gap-2`}
    >
      {doxyBalloonOpen && (
        <div className="relative flex items-center">
          <button
            type="button"
            onClick={() => navigate('doxy-chat')}
            className="bubble-doxy bg-card-cream text-ink pl-2.5 pr-6 py-1 font-label text-[11px] leading-tight tracking-wide whitespace-nowrap cursor-pointer hover:bg-butter-yellow transition-colors"
            style={{ borderRadius: '14px 14px 4px 14px' }}
          >
            Need help?
          </button>
          <button
            type="button"
            onClick={() => setDoxyBalloonOpen(false)}
            aria-label="Dismiss assistance prompt"
            className="absolute right-1 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full flex items-center justify-center text-ink/70 hover:text-ink font-label text-[11px] cursor-pointer"
          >
            ×
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => navigate('doxy-chat')}
        aria-label="Ask Doxy"
        className="nb-btn w-14 h-14 bg-pink text-ink rounded-full flex items-center justify-center shrink-0 cursor-pointer"
      >
        <SafeImage
          src={ASSETS.doxySwirl}
          alt="Doxy"
          className="w-9 h-9 object-contain"
          fallbackLabel="?"
        />
      </button>
    </div>
  );
}

export function NavigationDrawer() {
  const { drawerOpen, setDrawerOpen, navigate, bagCount, pairPoints } = useApp();
  if (!drawerOpen) return null;

  const links: Array<{ label: string; screen: ScreenId; badge?: string; bg: string }> = [
    { label: 'Home', screen: 'home', bg: 'bg-card-cream' },
    { label: 'Shop All', screen: 'shop', bg: 'bg-butter-yellow' },
    { label: 'Classic Florals (Feb)', screen: 'classic-florals', bg: 'bg-lilac' },
    { label: 'Pair Studio', screen: 'pair', bg: 'bg-teal' },
    { label: 'Play Hub', screen: 'play', badge: `${pairPoints} pts`, bg: 'bg-pink' },
    { label: 'The Pairadox Club', screen: 'club', bg: 'bg-sky-blue' },
    { label: 'The Journal', screen: 'journal', bg: 'bg-peach' },
    { label: 'Our Story', screen: 'our-story', bg: 'bg-light-butter' },
    { label: 'Your Bag', screen: 'bag', badge: `${bagCount}`, bg: 'bg-card-cream' },
    { label: 'Ask Doxy', screen: 'doxy-chat', bg: 'bg-pink' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-ink/50"
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside
        aria-label="Site navigation"
        className="relative z-10 w-80 max-w-[85vw] h-full bg-light-surface p-page-margin flex flex-col gap-gutter-md overflow-y-auto"
        style={{ borderRight: '3px solid var(--line)' }}
      >
        <div
          className="flex items-center justify-between pb-gutter-sm"
          style={{ borderBottom: '2.5px solid var(--line)' }}
        >
          <SafeImage
            src={ASSETS.wordmark}
            alt="PAIRADOX"
            className="h-7 w-auto object-contain"
            fallbackLabel="PAIRADOX"
          />
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close menu"
            className="nb-btn bg-card-cream text-ink rounded-full w-9 h-9 flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <nav className="flex flex-col gap-gutter-sm">
          {links.map((item) => (
            <button
              key={item.screen}
              type="button"
              onClick={() => navigate(item.screen)}
              className={`nb-pill ${item.bg} text-ink rounded-full px-gutter-lg py-gutter-sm flex items-center justify-between font-label text-label-md uppercase cursor-pointer text-left`}
            >
              <span>{item.label}</span>
              {item.badge && (
                <span className="nb-border-sm bg-card-cream text-ink rounded-full px-gutter-sm py-0.5 text-label-sm tabular-nums">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-gutter-md">
          <div className="nb-card bg-ink text-cream-bg rounded-xl p-gutter-md">
            <p className="font-label text-label-sm uppercase text-butter-yellow">Sole Mate Code</p>
            <p className="font-body text-body-sm mt-1">
              Use <span className="font-label">SOLEMATE</span> in your bag for 30% off your first pair.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

export function ToastBanner() {
  const { toastMessage } = useApp();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-ink text-cream-bg nb-border-sm font-label text-label-md rounded-full px-gutter-xl py-gutter-sm whitespace-nowrap shadow-md"
    >
      {toastMessage}
    </div>
  );
}
