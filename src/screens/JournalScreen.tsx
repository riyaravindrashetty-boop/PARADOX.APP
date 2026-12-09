import React from 'react';
import { ASSETS, JOURNAL_ARTICLES } from '../data/catalog';
import { useApp } from '../context/AppContext';
import { DoxyFab, MainHeader, SafeImage } from '../components/Chrome';

export function JournalScreen() {
  const { navigate, discoverSpot, foundSpots } = useApp();
  const spotFound = foundSpots.includes('journal');

  return (
    <div className="min-h-screen pb-20">
      <MainHeader backLabel="← Home" onBack={() => navigate('home')} />

      <main className="max-w-4xl mx-auto px-page-margin pt-gutter-lg pb-section flex flex-col gap-gutter-lg relative">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h1 className="font-headline text-headline-lg-mobile text-teal bg-ink rounded-full px-gutter-lg py-gutter-xs inline-block uppercase">
            THE JOURNAL
          </h1>
          <button
            type="button"
            onClick={() => discoverSpot('journal')}
            aria-label="Secret Pair Points sticker"
            className={`nb-border-sm ${
              spotFound ? 'bg-butter-yellow text-ink' : 'bg-ink text-pink'
            } rounded-full w-8 h-8 flex items-center justify-center font-headline text-headline-md cursor-pointer`}
          >
            ?
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          {JOURNAL_ARTICLES.map((article) => (
            <button
              key={article.slug}
              type="button"
              onClick={() => navigate('journal-article', { articleSlug: article.slug })}
              className="nb-card rounded-xl overflow-hidden bg-card-cream text-ink flex flex-col text-left cursor-pointer group"
            >
              {article.isLogoCover ? (
                <div
                  className="w-full h-52 bg-teal flex items-center justify-center p-gutter-lg"
                  style={{ borderBottom: '3px solid var(--line)' }}
                >
                  <div className="nb-border-sm bg-card-cream rounded-full p-gutter-md flex items-center justify-center">
                    <SafeImage
                      src={ASSETS.pInk}
                      alt={article.title}
                      className="h-24 w-24 object-contain"
                      fallbackLabel="P∞?"
                    />
                  </div>
                </div>
              ) : (
                <SafeImage
                  src={article.img || ''}
                  alt={article.title}
                  className="w-full h-52 object-cover"
                  fallbackLabel={article.title}
                />
              )}
              <div
                className={`${article.tagBg} p-gutter-lg flex flex-col gap-gutter-xs w-full flex-1`}
                style={!article.isLogoCover ? { borderTop: '3px solid var(--line)' } : undefined}
              >
                <span className="font-label text-label-sm uppercase">{article.tag}</span>
                <h2 className="font-headline text-headline-md uppercase">{article.title}</h2>
                <span className="font-label text-label-md uppercase mt-auto pt-gutter-xs group-hover:underline">
                  Read story →
                </span>
              </div>
            </button>
          ))}
        </div>
      </main>

      <DoxyFab aboveTabBar={false} />
    </div>
  );
}
