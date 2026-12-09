import React, { useEffect, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import { useApp } from '../context/AppContext';
import {
  AnnouncementMarquee,
  DoxyFab,
  MainHeader,
  SafeImage,
} from '../components/Chrome';

const SIZES = [35, 36, 37, 38, 39, 40, 41];

const SIZE_CHART_ROWS = [
  { euro: 35, us: 4, uk: 2, cms: '22.5' },
  { euro: 36, us: 5, uk: 3, cms: '23' },
  { euro: 37, us: 6, uk: 4, cms: '23.5' },
  { euro: 38, us: 7, uk: 5, cms: '24' },
  { euro: 39, us: 8, uk: 6, cms: '24.5' },
  { euro: 40, us: 9, uk: 7, cms: '25' },
  { euro: 41, us: 10, uk: 8, cms: '26' },
];

export function ProductDetailScreen() {
  const { selectedProductSlug, navigate, addToBag, showToast } = useApp();
  const product = PRODUCTS.find((p) => p.slug === selectedProductSlug) ?? PRODUCTS[5];
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);

  useEffect(() => {
    setSelectedSize(null);
    setActiveSlide(0);
    setSizeChartOpen(false);
  }, [product.slug]);

  const pairedProducts = product.pairWithSlugs
    .map((slug) => PRODUCTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleAddToBag = () => {
    if (!selectedSize) {
      showToast('Pick a size first');
      return;
    }
    addToBag(product.slug, selectedSize);
    showToast(`Added ${product.name} (EU ${selectedSize}) to bag`);
  };

  const slideTransforms = [
    'scale-100',
    'scale-110 -rotate-2',
    'scale-110 rotate-2',
  ];

  return (
    <div className="min-h-screen pb-16">
      <AnnouncementMarquee />
      <MainHeader
        backLabel={`← Shop / ${product.cat}`}
        onBack={() => navigate('shop')}
      />

      <main className="max-w-5xl mx-auto px-page-margin pt-gutter-lg pb-section flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-start">
          {/* Arch-Framed Product Image */}
          <div className="flex flex-col items-center gap-gutter-sm w-full">
            <div
              className={`nb-hero-arch ${product.bg} w-full aspect-square overflow-hidden`}
            >
              <SafeImage
                src={product.img}
                alt={product.name}
                className={`w-full h-full object-cover transition-transform duration-200 ${slideTransforms[activeSlide]}`}
                fallbackLabel={product.name}
              />
            </div>
            <div className="flex gap-gutter-xs" role="tablist" aria-label="Product angles">
              {[0, 1, 2].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`View angle ${idx + 1}`}
                  className={`w-3 h-3 rounded-full cursor-pointer ${
                    activeSlide === idx ? 'bg-ink' : 'bg-card-cream nb-border-sm'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Contiguous Purchase Module */}
          <div className="flex flex-col gap-gutter-lg">
            {/* Title + Description + Price */}
            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-display text-display-lg-mobile text-ink uppercase">
                {product.name}
              </h1>
              <p className="font-body text-body-md text-ink">{product.description}</p>
              <div className="pt-gutter-xs">
                <span className="nb-pill bg-butter-yellow text-ink font-price text-price-pill rounded-full px-gutter-lg py-gutter-xs inline-block tabular-nums">
                  {product.label}
                </span>
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between gap-gutter-sm mb-gutter-sm">
                <p className="font-label text-label-md text-ink uppercase">
                  Size (EU)
                </p>
                <button
                  type="button"
                  onClick={() => setSizeChartOpen(true)}
                  className="nb-pill bg-card-cream text-ink rounded-full px-gutter-md py-0.5 font-label text-label-sm uppercase inline-flex items-center gap-1 cursor-pointer hover:bg-butter-yellow transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    straighten
                  </span>
                  <span>Size chart</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-gutter-sm">
                {SIZES.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`${
                        active ? 'nb-pill bg-pink' : 'nb-border-sm bg-card-cream'
                      } w-12 h-12 rounded-full text-ink font-label text-label-md cursor-pointer tabular-nums`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add to Bag CTA */}
            <button
              type="button"
              onClick={handleAddToBag}
              className="nb-btn w-full bg-pink text-ink rounded-full py-gutter-md font-label text-label-lg uppercase cursor-pointer"
            >
              Add to bag
            </button>

            {/* Accordions */}
            <div className="flex flex-col">
              <details open className="py-gutter-md border-t-[2.5px] border-ink">
                <summary className="font-label text-label-lg uppercase cursor-pointer">
                  Comfort
                </summary>
                <p className="font-body text-body-sm text-ink mt-gutter-xs">
                  {product.comfortNote}
                </p>
              </details>
              <details className="py-gutter-md border-t-[2.5px] border-ink">
                <summary className="font-label text-label-lg uppercase cursor-pointer">
                  Quality
                </summary>
                <p className="font-body text-body-sm text-ink mt-gutter-xs">
                  {product.qualityNote}
                </p>
              </details>
              <details className="py-gutter-md border-t-[2.5px] border-b-[2.5px] border-ink">
                <summary className="font-label text-label-lg uppercase cursor-pointer">
                  Design
                </summary>
                <p className="font-body text-body-sm text-ink mt-gutter-xs">
                  {product.designNote}
                </p>
              </details>
            </div>

            {/* Ask Doxy Chip */}
            <button
              type="button"
              onClick={() =>
                navigate('doxy-chat', {
                  doxyPrompt: `How should I style and pair the ${product.name}?`,
                })
              }
              className="nb-pill bg-lilac text-ink rounded-full px-gutter-lg py-gutter-sm font-label text-label-sm self-start cursor-pointer"
            >
              Not sure what to wear it with? Ask Doxy
            </button>
          </div>
        </div>

        {/* PAIR IT WITH */}
        <section className="pt-gutter-sm">
          <h2 className="font-headline text-headline-md text-teal bg-ink rounded-full px-gutter-lg py-gutter-xs inline-block uppercase mb-gutter-md">
            PAIR IT WITH
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 items-stretch gap-gutter-md">
            {pairedProducts.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => navigate('product', { productSlug: item.slug })}
                className="flex flex-col h-full text-left cursor-pointer group"
              >
                <div
                  className={`nb-card relative aspect-square w-full ${item.bg} rounded-xl overflow-hidden transition-transform duration-150 group-hover:-translate-y-0.5`}
                >
                  <SafeImage
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    fallbackLabel={item.name}
                  />
                </div>
                <span className="font-label text-label-sm uppercase mt-gutter-xs text-ink">
                  {item.name}
                </span>
                <span className="font-body text-body-sm text-ink/80">{item.cat}</span>
                <div className="mt-auto pt-gutter-xs">
                  <span className="nb-pill bg-butter-yellow text-ink font-price text-label-sm rounded-full px-gutter-sm py-0.5 inline-block tabular-nums">
                    {item.label}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Size Chart Modal */}
      {sizeChartOpen && (
        <div
          className="fixed inset-0 bg-ink/50 z-50 flex items-center justify-center p-page-margin"
          onClick={() => setSizeChartOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="size-chart-title"
            className="nb-modal bg-card-cream text-ink w-full max-w-md p-gutter-lg flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 id="size-chart-title" className="font-headline text-headline-md uppercase">
                SIZE CHART: WOMEN
              </h2>
              <button
                type="button"
                onClick={() => setSizeChartOpen(false)}
                aria-label="Close size chart"
                className="w-8 h-8 rounded-full flex items-center justify-center text-ink hover:bg-ink/10 cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <p className="font-body text-body-sm text-ink">
              If you are in between sizes then choose the bigger size.
            </p>

            <div className="border border-ink rounded-sm overflow-hidden">
              <table className="w-full border-collapse text-center font-body text-body-sm tabular-nums">
                <thead>
                  <tr className="bg-pink/65 font-label text-label-sm uppercase">
                    <th className="py-gutter-sm px-2 border-b border-r border-ink">EURO</th>
                    <th className="py-gutter-sm px-2 border-b border-r border-ink">US</th>
                    <th className="py-gutter-sm px-2 border-b border-r border-ink">UK</th>
                    <th className="py-gutter-sm px-2 border-b border-ink">CMS</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_CHART_ROWS.map((row, idx) => {
                    const isSelected = selectedSize === row.euro;
                    const rowBorder = idx < SIZE_CHART_ROWS.length - 1 ? 'border-b border-ink' : '';
                    return (
                      <tr
                        key={row.euro}
                        onClick={() => {
                          setSelectedSize(row.euro);
                          setSizeChartOpen(false);
                        }}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-butter-yellow/60 font-medium' : 'hover:bg-butter-yellow/35'
                        }`}
                      >
                        <td className={`py-gutter-xs px-2 border-r border-ink ${rowBorder}`}>{row.euro}</td>
                        <td className={`py-gutter-xs px-2 border-r border-ink ${rowBorder}`}>{row.us}</td>
                        <td className={`py-gutter-xs px-2 border-r border-ink ${rowBorder}`}>{row.uk}</td>
                        <td className={`py-gutter-xs px-2 ${rowBorder}`}>{row.cms}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-md uppercase">
                HOW TO MEASURE YOUR FOOT
              </h3>
              <p className="font-body text-body-sm text-ink">
                Place your foot flat on the ground. Measure the distance between A (tip of the toe)
                and B (end of the heel) in centimetres. That&apos;s the length of your foot.
              </p>
            </div>
          </div>
        </div>
      )}

      <DoxyFab aboveTabBar={false} />
    </div>
  );
}
