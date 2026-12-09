import React, { useState } from 'react';
import { ASSETS } from '../data/catalog';
import { useApp } from '../context/AppContext';
import { BottomTabBar, DoxyFab, MainHeader, SafeImage } from '../components/Chrome';

export function OurStoryScreen() {
  const { navigate, showToast } = useApp();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmail('');
    showToast('Welcome, Sole Mate! Use code SOLEMATE');
  };

  return (
    <div className="min-h-screen pb-24">
      <MainHeader
        backLabel="← Home"
        onBack={() => navigate('home')}
        rightSlot={
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="font-label text-label-md text-ink cursor-pointer hover:underline"
          >
            Shop
          </button>
        }
      />

      <main className="max-w-3xl mx-auto px-page-margin pt-gutter-lg pb-section flex flex-col gap-gutter-xl">
        <section className="flex flex-col gap-gutter-md">
          <h1 className="font-headline text-headline-lg-mobile text-pink bg-ink rounded-md px-gutter-md py-gutter-xs inline-block uppercase self-start">
            WHAT IS BEHIND PAIRADOX?
          </h1>
          <p className="font-body text-body-md text-ink">
            A paradox is something that shouldn&apos;t exist, yet does. Pairadox embraces this
            contradiction, challenging conventions to make the unexpected possible.
          </p>
          <p className="font-body text-body-md text-ink">
            Rooted in Indian craftsmanship, driven by maximalism and brought to life through
            storytelling, we reimagine the familiar into footwear that is expressive, playful,
            handcrafted and unapologetically different.
          </p>
          <div className="nb-card bg-teal rounded-xl p-gutter-lg flex items-center justify-center">
            <div className="nb-border-sm bg-card-cream rounded-full p-gutter-md flex items-center justify-center">
              <SafeImage
                src={ASSETS.pInk}
                alt="PAIRADOX filled P logo"
                className="w-24 h-24 object-contain"
                fallbackLabel="P∞?"
              />
            </div>
          </div>
        </section>

        {/* Mission, Vision, Our Logo */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <div className="nb-card bg-teal text-ink rounded-xl p-gutter-lg">
            <h2 className="font-headline text-headline-md uppercase mb-gutter-xs">Mission</h2>
            <p className="font-body text-body-md">
              Making handcrafted Indian footwear an everyday, playful choice. We take craft out of
              the &apos;occasion-only&apos; box.
            </p>
          </div>
          <div className="nb-card bg-butter-yellow text-ink rounded-xl p-gutter-lg">
            <h2 className="font-headline text-headline-md uppercase mb-gutter-xs">Vision</h2>
            <p className="font-body text-body-md">
              Making the unlikely pair of craft and fashion the new normal, from Indian wardrobes to
              the world.
            </p>
          </div>
          <div className="nb-card bg-pink text-ink rounded-xl p-gutter-lg">
            <h2 className="font-headline text-headline-md uppercase mb-gutter-xs">Our logo</h2>
            <p className="font-body text-body-md">
              The P for Pairadox, an infinity loop for limitless possibilities, and a question mark
              for curiosity.
            </p>
          </div>
        </section>

        {/* Who We Make It For */}
        <section className="nb-card bg-card-cream text-ink rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md uppercase">WHO WE MAKE IT FOR</h2>
          <p className="font-body text-body-md">
            Young, expressive people, mostly 18 to 30, who see fashion as an extension of identity.
            Individuality over imitation. Craft as a quality signal. Freedom to experiment.
          </p>
        </section>

        {/* 3 Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <div className="nb-card bg-lilac text-ink rounded-xl p-gutter-md flex items-center gap-gutter-md">
            <span className="font-display text-display-lg-mobile">01</span>
            <div>
              <h3 className="font-label text-label-lg uppercase">Comfort</h3>
              <p className="font-body text-body-sm">Made for everyday movement.</p>
            </div>
          </div>
          <div className="nb-card bg-sky-blue text-ink rounded-xl p-gutter-md flex items-center gap-gutter-md">
            <span className="font-display text-display-lg-mobile">02</span>
            <div>
              <h3 className="font-label text-label-lg uppercase">Quality</h3>
              <p className="font-body text-body-sm">Craftsmanship in every detail.</p>
            </div>
          </div>
          <div className="nb-card bg-peach text-ink rounded-xl p-gutter-md flex items-center gap-gutter-md">
            <span className="font-display text-display-lg-mobile">03</span>
            <div>
              <h3 className="font-label text-label-lg uppercase">Design</h3>
              <p className="font-body text-body-sm">Where opposites come together.</p>
            </div>
          </div>
        </section>

        {/* Newsletter Box */}
        <section className="nb-card bg-teal text-ink rounded-xl p-gutter-lg">
          <h2 className="font-headline text-headline-md uppercase mb-gutter-xs">
            Become a SOLE MATE!
          </h2>
          <p className="font-body text-body-sm mb-gutter-md">
            Early access to drops, hidden “?” games and 30% off your first purchase.
          </p>
          <form onSubmit={handleSubmit} className="flex gap-gutter-sm">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              aria-label="Email"
              className="nb-border-sm bg-card-cream text-ink rounded-full px-gutter-md py-gutter-xs flex-1 font-body text-body-sm"
            />
            <button
              type="submit"
              className="nb-btn bg-pink text-ink rounded-full px-gutter-lg py-gutter-xs font-label text-label-md uppercase cursor-pointer"
            >
              Join
            </button>
          </form>
        </section>
      </main>

      <DoxyFab aboveTabBar />
      <BottomTabBar />
    </div>
  );
}
