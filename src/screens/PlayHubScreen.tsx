import React, { useEffect, useRef, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import { useApp } from '../context/AppContext';
import { HiddenSpotId, ScreenId } from '../types';
import {
  BottomTabBar,
  DoxyFab,
  MainHeader,
  SafeImage,
} from '../components/Chrome';

interface ParadoxSpot {
  id: number;
  label: string;
  top: string;
  left: string;
  detail: string;
  badgeBg: string;
}

const PARADOX_SPOTS: ParadoxSpot[] = [
  { id: 1, label: 'Star sticker', top: '20%', left: '22%', detail: '★', badgeBg: 'bg-butter-yellow text-ink' },
  { id: 2, label: 'Extra mirror gem', top: '44%', left: '64%', detail: '◆', badgeBg: 'bg-teal text-ink' },
  { id: 3, label: 'Infinity loop', top: '62%', left: '34%', detail: '∞', badgeBg: 'bg-lilac text-ink' },
  { id: 4, label: 'Marigold sole dot', top: '76%', left: '72%', detail: '●', badgeBg: 'bg-peach text-ink' },
  { id: 5, label: 'Hidden ? charm', top: '26%', left: '78%', detail: '?', badgeBg: 'bg-pink text-ink' },
];

const ALL_SPOTS: Array<{ id: HiddenSpotId; label: string; screen: ScreenId }> = [
  { id: 'home', label: 'Home', screen: 'home' },
  { id: 'pair', label: 'Pair Studio', screen: 'pair' },
  { id: 'journal', label: 'Journal', screen: 'journal' },
  { id: 'florals', label: 'Florals', screen: 'classic-florals' },
  { id: 'play', label: 'Play Hub', screen: 'play' },
];

const BRICK_COLORS = [
  'bg-pink',
  'bg-teal',
  'bg-butter-yellow',
  'bg-peach',
  'bg-pink',
  'bg-teal',
  'bg-butter-yellow',
  'bg-peach',
  'bg-pink',
  'bg-teal',
];

function BrickBreakerGame({
  onWin,
}: {
  onWin: () => void;
}) {
  const [bricks, setBricks] = useState<boolean[]>(() => Array(10).fill(true));
  const [paddleX, setPaddleX] = useState(50); // percent 15..85
  const [ball, setBall] = useState({ x: 50, y: 74, vx: 1.4, vy: -1.8 });
  const [playing, setPlaying] = useState(false);
  const [won, setWon] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);

  const bricksRef = useRef(bricks);
  bricksRef.current = bricks;
  const paddleRef = useRef(paddleX);
  paddleRef.current = paddleX;
  const ballRef = useRef(ball);
  ballRef.current = ball;
  const onWinRef = useRef(onWin);
  onWinRef.current = onWin;

  useEffect(() => {
    if (!playing || won) return;
    const id = window.setInterval(() => {
      let { x, y, vx, vy } = ballRef.current;
      x += vx;
      y += vy;

      if (x <= 5 || x >= 95) {
        vx = -vx;
        x = Math.max(5, Math.min(95, x));
      }
      if (y <= 6) {
        vy = Math.abs(vy);
      }

      // Paddle collision near y = 86..92
      if (y >= 84 && y <= 92 && vy > 0) {
        const px = paddleRef.current;
        if (Math.abs(x - px) <= 18) {
          vy = -Math.abs(vy);
          vx = ((x - px) / 18) * 2.1 || vx;
        }
      }

      // Reset if missed bottom
      if (y > 97) {
        const resetBall = { x: paddleRef.current, y: 76, vx: 1.4, vy: -1.8 };
        ballRef.current = resetBall;
        setBall(resetBall);
        return;
      }

      // Brick collision (top 2 rows: row 0 y=8..20, row 1 y=22..34)
      if (y <= 36) {
        const row = y <= 21 ? 0 : 1;
        const col = Math.min(4, Math.max(0, Math.floor((x / 100) * 5)));
        const idx = row * 5 + col;
        if (bricksRef.current[idx]) {
          vy = -vy;
          const nextBricks = [...bricksRef.current];
          nextBricks[idx] = false;
          bricksRef.current = nextBricks;
          setBricks(nextBricks);
          if (nextBricks.every((b) => !b)) {
            setWon(true);
            setPlaying(false);
            onWinRef.current();
          }
        }
      }

      const nextBall = { x, y, vx, vy };
      ballRef.current = nextBall;
      setBall(nextBall);
    }, 24);
    return () => window.clearInterval(id);
  }, [playing, won]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setPaddleX(Math.max(15, Math.min(85, pct)));
  };

  const resetGame = () => {
    const freshBricks = Array(10).fill(true);
    const freshBall = { x: 50, y: 74, vx: 1.4, vy: -1.8 };
    bricksRef.current = freshBricks;
    ballRef.current = freshBall;
    setBricks(freshBricks);
    setBall(freshBall);
    setWon(false);
    setPlaying(true);
  };

  return (
    <div className="flex flex-col gap-gutter-sm">
      <div
        ref={boardRef}
        onPointerMove={handlePointerMove}
        className="nb-card bg-card-cream rounded-xl p-gutter-md relative h-52 select-none touch-none overflow-hidden"
      >
        <div className="grid grid-cols-5 gap-1.5">
          {bricks.map((alive, idx) => (
            <span
              key={idx}
              className={`nb-border-sm ${BRICK_COLORS[idx]} h-5 rounded-sm text-center font-label text-label-sm leading-4 transition-opacity ${
                alive ? 'opacity-100' : 'opacity-15'
              }`}
            >
              {idx === 1 || idx === 7 ? '?' : ''}
            </span>
          ))}
        </div>

        {/* Ball */}
        <span
          className="w-4 h-4 rounded-full bg-ink absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${ball.x}%`, top: `${ball.y}%` }}
        />

        {/* Paddle */}
        <span
          className="w-20 h-3 rounded-full bg-ink absolute bottom-3 -translate-x-1/2"
          style={{ left: `${paddleX}%` }}
        />
      </div>

      <div className="flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={() => (won ? resetGame() : setPlaying((p) => !p))}
          className="nb-btn bg-butter-yellow text-ink rounded-full px-gutter-lg py-gutter-xs font-label text-label-sm uppercase cursor-pointer"
        >
          {won ? 'Play again' : playing ? 'Pause' : 'Start game'}
        </button>
        <span className="font-body text-body-sm text-ink">
          Move finger or cursor across board to steer
        </span>
      </div>
    </div>
  );
}

export function PlayHubScreen() {
  const {
    navigate,
    pairPoints,
    addPairPoints,
    foundSpots,
    discoverSpot,
    rideCouponUnlocked,
    unlockRideCoupon,
    showToast,
  } = useApp();

  const [mode, setMode] = useState<'hub' | 'spot' | 'ride'>('hub');
  const [foundDiffs, setFoundDiffs] = useState<number[]>([]);
  const [hintId, setHintId] = useState<number | null>(null);
  const [spotBonusClaimed, setSpotBonusClaimed] = useState(false);
  const [pulsePlaySpot, setPulsePlaySpot] = useState(false);

  const sneaker = PRODUCTS[0];

  const handleDiffClick = (spot: ParadoxSpot) => {
    if (foundDiffs.includes(spot.id)) return;
    const next = [...foundDiffs, spot.id];
    setFoundDiffs(next);
    setHintId(null);
    if (next.length === PARADOX_SPOTS.length) {
      if (!spotBonusClaimed) {
        setSpotBonusClaimed(true);
        addPairPoints(25);
        showToast('All 5 spotted! +25 bonus Pair Points');
      } else {
        showToast('All 5 differences spotted again!');
      }
    } else {
      showToast(`Found ${next.length} of 5: ${spot.label}`);
    }
  };

  const handleResetSpot = () => {
    setFoundDiffs([]);
    setHintId(null);
  };

  const handleHint = () => {
    const remaining = PARADOX_SPOTS.find((s) => !foundDiffs.includes(s.id));
    if (!remaining) {
      showToast('You found all 5!');
      return;
    }
    setHintId(remaining.id);
    showToast(`Hint: Look for the ${remaining.label}`);
  };

  const playSpotFound = foundSpots.includes('play');

  return (
    <div className="min-h-screen pb-24">
      <MainHeader />

      <main className="max-w-3xl mx-auto px-page-margin pt-gutter-lg pb-section flex flex-col gap-gutter-lg relative">
        {mode === 'hub' && (
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h1 className="font-headline text-headline-lg-mobile text-teal bg-ink rounded-full px-gutter-lg py-gutter-xs inline-block uppercase">
                PLAY, GET POINTS
              </h1>
              <div className="flex items-center gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => {
                    setPulsePlaySpot(false);
                    discoverSpot('play');
                  }}
                  aria-label="Secret Pair Points sticker"
                  className={`nb-border-sm ${
                    playSpotFound ? 'bg-butter-yellow text-ink' : 'bg-ink text-pink'
                  } ${
                    pulsePlaySpot && !playSpotFound ? 'ring-4 ring-butter-yellow animate-bounce' : ''
                  } rounded-full w-8 h-8 flex items-center justify-center font-headline text-headline-md cursor-pointer`}
                >
                  ?
                </button>
                <span className="nb-pill bg-pink text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-md tabular-nums">
                  {pairPoints} Pair Points
                </span>
              </div>
            </div>

            {/* Card 1: Spot the Paradox (Yellow) */}
            <article className="nb-card bg-butter-yellow text-ink rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-headline-md uppercase">Spot the Paradox</h2>
                <span className="nb-pill bg-card-cream text-ink rounded-full px-gutter-md py-0.5 font-label text-label-sm uppercase">
                  New this month
                </span>
              </div>
              <p className="font-body text-body-sm text-ink">
                Compare two sneakers side by side, tap all 5 extra quirks on Sneaker B, and win +25 bonus Pair Points.
              </p>
              <button
                type="button"
                onClick={() => setMode('spot')}
                className="nb-btn bg-card-cream text-ink rounded-full px-gutter-xl py-gutter-xs font-label text-label-md uppercase self-start cursor-pointer"
              >
                Play
              </button>
            </article>

            {/* Card 2: Find the ? (Pink) */}
            <article className="nb-card bg-pink text-ink rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-headline-md uppercase">Find the ?</h2>
                <span className="nb-pill bg-card-cream text-ink rounded-full px-gutter-md py-0.5 font-label text-label-sm uppercase tabular-nums">
                  {foundSpots.length} / 5 found · +{foundSpots.length * 5} pts
                </span>
              </div>
              <p className="font-body text-body-sm text-ink">
                A secret dark <span className="font-label">?</span> sticker hides on 5 pages of the app. Tap a page below to jump there, spot the <span className="font-label">?</span>, and collect 5 Pair Points each.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm my-gutter-xs">
                {ALL_SPOTS.map((spot) => {
                  const found = foundSpots.includes(spot.id);
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => {
                        if (spot.id === 'play') {
                          if (!playSpotFound) {
                            setPulsePlaySpot(true);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                            showToast('Look at the top right corner of this page and tap the ?');
                          } else {
                            showToast('Play Hub ? already collected!');
                          }
                        } else {
                          navigate(spot.screen);
                        }
                      }}
                      className={`${
                        found
                          ? 'nb-pill bg-butter-yellow text-ink'
                          : 'nb-border-sm bg-card-cream text-ink hover:bg-butter-yellow/70'
                      } rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase cursor-pointer inline-flex items-center gap-1.5 transition-colors`}
                    >
                      <span>{found ? '✓' : '?'}</span>
                      <span>{spot.label}</span>
                      {!found && <span aria-hidden="true">→</span>}
                    </button>
                  );
                })}
              </div>
            </article>

            {/* Card 3: Ride & Reward (Teal) */}
            <article className="nb-card bg-teal text-ink rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md uppercase">Ride &amp; Reward</h2>
              <p className="font-body text-body-sm text-ink">
                Finished a ride near us? Break the bricks to find our store and win a coupon.
              </p>
              <button
                type="button"
                onClick={() => setMode('ride')}
                className="nb-btn bg-butter-yellow text-ink rounded-full px-gutter-xl py-gutter-xs font-label text-label-md uppercase self-start cursor-pointer"
              >
                Play brick breaker
              </button>
            </article>
          </div>
        )}

        {/* Frame A: Spot the Paradox */}
        {mode === 'spot' && (
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <button
                type="button"
                onClick={() => setMode('hub')}
                className="nb-pill bg-card-cream text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase cursor-pointer"
              >
                ← Games
              </button>
              <span className="nb-pill bg-pink text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase tabular-nums">
                {foundDiffs.length} of 5 found
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-ink/80">
                  Sneaker A · Original
                </span>
                <div
                  onClick={() => showToast('Spot and tap the extra quirks on Sneaker B!')}
                  className="nb-card bg-teal rounded-xl relative aspect-square overflow-hidden cursor-pointer"
                >
                  <SafeImage
                    src={sneaker.img}
                    alt="Sneaker A Original"
                    className="w-full h-full object-cover"
                    fallbackLabel={sneaker.name}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-ink/80">
                  Sneaker B · Tap 5 differences
                </span>
                <div className="nb-card bg-teal rounded-xl relative aspect-square overflow-hidden">
                  <SafeImage
                    src={sneaker.img}
                    alt="Sneaker B — tap 5 differences"
                    className="w-full h-full object-cover"
                    fallbackLabel={sneaker.name}
                  />
                  {PARADOX_SPOTS.map((spot) => {
                    const found = foundDiffs.includes(spot.id);
                    const hinted = hintId === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => handleDiffClick(spot)}
                        aria-label={spot.label}
                        style={{ top: spot.top, left: spot.left }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center font-headline text-label-lg cursor-pointer transition-all ${
                          found
                            ? 'nb-pill bg-pink text-ink scale-110 ring-2 ring-ink'
                            : hinted
                            ? 'nb-pill bg-butter-yellow text-ink scale-125 animate-bounce'
                            : `${spot.badgeBg} opacity-90 hover:scale-110 shadow-sm`
                        }`}
                      >
                        {spot.detail}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={handleHint}
                  className="nb-pill bg-lilac text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-sm cursor-pointer"
                >
                  Need a hint?
                </button>
                {foundDiffs.length > 0 && (
                  <button
                    type="button"
                    onClick={handleResetSpot}
                    className="nb-border-sm bg-card-cream text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase cursor-pointer"
                  >
                    Play again
                  </button>
                )}
              </div>
              <span className="nb-pill bg-butter-yellow text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase">
                {foundDiffs.length === 5
                  ? 'Nailed it! +25 bonus Pair Points'
                  : 'Tap all 5 quirks on Sneaker B'}
              </span>
            </div>
          </div>
        )}

        {/* Frame B: Ride & Reward Brick Breaker */}
        {mode === 'ride' && (
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setMode('hub')}
                className="nb-pill bg-card-cream text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase cursor-pointer"
              >
                ← Games
              </button>
              <span className="nb-pill bg-teal text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase">
                {rideCouponUnlocked ? 'Unlocked!' : 'Break all bricks'}
              </span>
            </div>

            <div className="nb-card bg-butter-yellow text-ink rounded-md p-gutter-sm text-center font-label text-label-sm uppercase">
              You are 200 metres away from Pairadox! Play and find us.
            </div>

            <BrickBreakerGame
              onWin={() => {
                unlockRideCoupon();
                showToast('Coupon RIDE200 unlocked + 20 Pair Points!');
              }}
            />

            <div
              className="bg-butter-yellow text-ink rounded-md p-gutter-md text-center"
              style={{ border: '3px dashed #1D1A2B' }}
            >
              <p className="font-label text-label-sm uppercase">
                {rideCouponUnlocked
                  ? 'You found us! Show this coupon at billing (or apply in Bag)'
                  : 'Clear the bricks to unlock your store coupon'}
              </p>
              <p className="font-headline text-headline-md uppercase mt-gutter-xs">RIDE200</p>
            </div>
          </div>
        )}
      </main>

      <DoxyFab aboveTabBar />
      <BottomTabBar />
    </div>
  );
}
