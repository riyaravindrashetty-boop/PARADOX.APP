import React from 'react';
import { ASSETS, JOURNAL_ARTICLES } from '../data/catalog';
import { useApp } from '../context/AppContext';
import { DoxyFab, MainHeader, SafeImage } from '../components/Chrome';

export function JournalArticleScreen() {
  const { selectedArticleSlug, navigate } = useApp();
  const article =
    JOURNAL_ARTICLES.find((a) => a.slug === selectedArticleSlug) ?? JOURNAL_ARTICLES[0];

  return (
    <div className="min-h-screen pb-20">
      <MainHeader
        backLabel={`← Journal · ${article.tag}`}
        onBack={() => navigate('journal')}
      />

      <main className="max-w-2xl mx-auto px-page-margin pt-gutter-lg pb-section flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg-mobile text-pink bg-ink rounded-md px-gutter-md py-gutter-xs inline-block uppercase">
            {article.title}
          </h1>
        </div>

        {article.isLogoCover ? (
          <div className="nb-cover w-full h-56 bg-teal flex items-center justify-center p-gutter-lg">
            <div className="nb-border-sm bg-card-cream rounded-full p-gutter-md flex items-center justify-center">
              <SafeImage
                src={ASSETS.pInk}
                alt={article.title}
                className="h-28 w-28 object-contain"
                fallbackLabel="P∞?"
              />
            </div>
          </div>
        ) : (
          <SafeImage
            src={article.img || ''}
            alt={article.title}
            className="nb-cover w-full h-56 sm:h-72 object-cover"
            fallbackLabel={article.title}
          />
        )}

        <article className="flex flex-col gap-gutter-md font-body text-title-md font-normal text-ink leading-relaxed">
          {article.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </article>

        <div className="text-center pt-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="nb-btn bg-butter-yellow text-ink rounded-full px-gutter-xl py-gutter-md inline-flex items-center justify-center font-label text-label-lg uppercase cursor-pointer"
          >
            Shop the collection
          </button>
        </div>
      </main>

      <DoxyFab aboveTabBar={false} />
    </div>
  );
}
