import React, { useState } from 'react';
import { ASSETS, PRODUCTS } from '../data/catalog';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/Chrome';

export function BagScreen() {
  const {
    bag,
    updateBagQty,
    promoApplied,
    applyPromo,
    rideCouponUnlocked,
    navigate,
    showToast,
    addPairPoints,
    activateClub,
  } = useApp();

  const [promoInput, setPromoInput] = useState(promoApplied ? 'SOLEMATE' : '');
  const [rideApplied, setRideApplied] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [confirmName, setConfirmName] = useState<string | null>(null);
  const [orderCode, setOrderCode] = useState('PX4K7Q2');

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    addr: '',
    city: '',
    pin: '',
  });

  const lineItems = bag
    .map((item) => {
      const product = PRODUCTS.find((p) => p.slug === item.productSlug);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const subtotal = lineItems.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const promoDiscount = promoApplied ? Math.round(subtotal * 0.3) : 0;
  const rideDiscount = rideApplied && subtotal > 0 ? 200 : 0;
  const total = Math.max(0, subtotal - promoDiscount - rideDiscount);
  const earnedPoints = Math.floor(total / 15);
  const clubThreshold = 5000;
  const clubProgressPct = Math.min(100, Math.round((subtotal / clubThreshold) * 100));

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'SOLEMATE') {
      applyPromo(code);
      showToast('30% applied');
    } else if (code === 'RIDE200' && rideCouponUnlocked) {
      setRideApplied(true);
      showToast('₹200 Ride & Reward applied');
    } else {
      showToast('Code not valid');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, phone, addr, city, pin } = form;
    if (!name.trim() || !email.trim() || !phone.trim() || !addr.trim() || !city.trim() || !pin.trim()) {
      showToast('Please fill every field');
      return;
    }
    const generatedCode = `PX${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    setOrderCode(generatedCode);
    if (earnedPoints > 0) addPairPoints(earnedPoints);
    if (total >= clubThreshold || subtotal >= clubThreshold) {
      activateClub();
    }
    setCheckoutOpen(false);
    setConfirmName(name.trim());
  };

  const formatINR = (n: number) => `₹${n.toLocaleString('en-IN')}`;

  return (
    <div className="min-h-screen bg-light-surface">
      <div
        className="max-w-3xl mx-auto min-h-screen bg-light-surface p-page-margin flex flex-col gap-gutter-lg"
        style={{ borderLeft: '3px solid var(--line)', borderRight: '3px solid var(--line)' }}
      >
        <header
          className="flex items-center justify-between pb-gutter-sm"
          style={{ borderBottom: '2.5px solid var(--line)' }}
        >
          <h1 className="font-headline text-headline-lg-mobile text-ink uppercase">YOUR BAG</h1>
          <button
            type="button"
            onClick={() => navigate('shop')}
            aria-label="Close bag"
            className="nb-btn bg-card-cream text-ink rounded-full w-10 h-10 flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </header>

        {lineItems.length === 0 ? (
          <div className="nb-card bg-card-cream text-ink rounded-xl p-gutter-xl text-center flex flex-col items-center gap-gutter-md my-gutter-lg">
            <p className="font-headline text-headline-md uppercase">Your bag is empty</p>
            <p className="font-body text-body-sm">
              Pick a Mithai pair or mix your own in Pair Studio.
            </p>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="nb-btn bg-butter-yellow text-ink rounded-full px-gutter-xl py-gutter-sm font-label text-label-md uppercase cursor-pointer"
            >
              Browse Shop
            </button>
          </div>
        ) : (
          <>
            {/* Line Items */}
            <div className="flex flex-col gap-gutter-md">
              {lineItems.map((item) => (
                <div
                  key={`${item.productSlug}-${item.size}`}
                  className="flex items-center gap-gutter-md pb-gutter-md"
                  style={{ borderBottom: '2px solid var(--line)' }}
                >
                  <button
                    type="button"
                    onClick={() => navigate('product', { productSlug: item.product.slug })}
                    className={`nb-card relative ${item.product.bg} rounded-md shrink-0 overflow-hidden cursor-pointer`}
                    style={{ width: 72, height: 72 }}
                  >
                    <SafeImage
                      src={item.product.img}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                      fallbackLabel={item.product.name}
                    />
                  </button>
                  <div className="flex-1 min-w-0">
                    <h2 className="font-label text-label-md uppercase text-ink">
                      {item.product.name}
                    </h2>
                    <p className="font-body text-body-sm text-ink tabular-nums">
                      EU {item.size} · {item.product.label}
                    </p>
                    <span className="nb-pill bg-butter-yellow text-ink font-price text-label-sm rounded-full px-gutter-sm inline-block mt-gutter-xs tabular-nums">
                      {formatINR(item.product.price * item.qty)}
                    </span>
                  </div>
                  <div className="flex items-center gap-gutter-xs">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.product.name}`}
                      onClick={() => updateBagQty(item.productSlug, item.size, -1)}
                      className="nb-border-sm w-7 h-7 rounded-sm bg-card-cream font-label text-label-md cursor-pointer"
                    >
                      −
                    </button>
                    <span className="font-label text-label-md px-1 tabular-nums">{item.qty}</span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.product.name}`}
                      onClick={() => updateBagQty(item.productSlug, item.size, 1)}
                      className="nb-border-sm w-7 h-7 rounded-sm bg-card-cream font-label text-label-md cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Doxy Promo Sticker */}
            <div className="nb-pill bg-butter-yellow text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-sm self-start">
              Psst, first order? Try SOLEMATE for 30% off.
            </div>

            {/* Promo Row */}
            <form onSubmit={handlePromoSubmit} className="flex gap-gutter-sm">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code"
                aria-label="Promo code"
                className="nb-border-sm bg-card-cream text-ink rounded-full px-gutter-md py-gutter-xs flex-1 font-body text-body-sm"
              />
              <button
                type="submit"
                className="nb-btn bg-card-cream text-ink rounded-full px-gutter-lg py-gutter-xs font-label text-label-md uppercase cursor-pointer"
              >
                Apply
              </button>
            </form>

            {/* Summary */}
            <div className="flex flex-col gap-gutter-xs font-body text-body-md">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(subtotal)}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between">
                  <span>First purchase (30%)</span>
                  <span className="tabular-nums">−{formatINR(promoDiscount)}</span>
                </div>
              )}
              {rideApplied && (
                <div className="flex justify-between">
                  <span>Ride &amp; Reward (RIDE200)</span>
                  <span className="tabular-nums">−{formatINR(rideDiscount)}</span>
                </div>
              )}
              <div
                className="flex justify-between font-title text-title-md pt-gutter-xs"
                style={{ borderTop: '2px solid var(--line)' }}
              >
                <span>Total</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            {/* Lilac Pair Points Sticker */}
            <div className="nb-card bg-lilac text-ink rounded-md p-gutter-md flex flex-col gap-gutter-xs">
              <p className="font-label text-label-md uppercase tabular-nums">
                This order earns {earnedPoints} Pair Points
              </p>
              <div className="w-full h-3 bg-card-cream nb-border-sm rounded-full overflow-hidden">
                <div
                  className="h-full bg-butter-yellow transition-all duration-300"
                  style={{ width: `${clubProgressPct}%` }}
                />
              </div>
              <p className="font-body text-body-sm">
                {subtotal >= clubThreshold
                  ? 'Unlocked: Your Pairadox Club card activates with this order!'
                  : 'Spend ₹5,000 in a single order to unlock your Club card'}
              </p>
            </div>

            {/* Checkout CTA */}
            <button
              type="button"
              onClick={() => setCheckoutOpen(true)}
              className="nb-btn w-full bg-pink text-ink rounded-full py-gutter-md font-label text-label-lg uppercase cursor-pointer"
            >
              Checkout
            </button>
          </>
        )}
      </div>

      {/* Checkout Modal */}
      {checkoutOpen && (
        <div className="fixed inset-0 bg-ink/50 z-50 flex items-center justify-center p-page-margin">
          <div className="nb-modal bg-light-surface text-ink w-full max-w-sm p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md uppercase">CHECKOUT</h2>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                aria-label="Close checkout"
                className="nb-border-sm bg-card-cream rounded-full w-8 h-8 flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-gutter-sm" noValidate>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Full name"
                aria-label="Full name"
                className="nb-border-sm bg-card-cream rounded-md px-gutter-md py-gutter-xs font-body text-body-sm"
              />
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email"
                aria-label="Email"
                className="nb-border-sm bg-card-cream rounded-md px-gutter-md py-gutter-xs font-body text-body-sm"
              />
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Phone"
                aria-label="Phone"
                className="nb-border-sm bg-card-cream rounded-md px-gutter-md py-gutter-xs font-body text-body-sm"
              />
              <textarea
                rows={2}
                value={form.addr}
                onChange={(e) => setForm({ ...form, addr: e.target.value })}
                placeholder="Address"
                aria-label="Address"
                className="nb-border-sm bg-card-cream rounded-md px-gutter-md py-gutter-xs font-body text-body-sm"
              />
              <div className="grid grid-cols-2 gap-gutter-sm">
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="City"
                  aria-label="City"
                  className="nb-border-sm bg-card-cream rounded-md px-gutter-md py-gutter-xs font-body text-body-sm"
                />
                <input
                  type="text"
                  value={form.pin}
                  onChange={(e) => setForm({ ...form, pin: e.target.value })}
                  placeholder="PIN"
                  aria-label="PIN"
                  className="nb-border-sm bg-card-cream rounded-md px-gutter-md py-gutter-xs font-body text-body-sm"
                />
              </div>
              <p className="font-body text-body-sm">Demo checkout: pay on delivery.</p>
              <button
                type="submit"
                className="nb-btn w-full bg-pink text-ink rounded-full py-gutter-sm font-label text-label-lg uppercase cursor-pointer"
              >
                Place order
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Order Confirmation Modal */}
      {confirmName && (
        <div className="fixed inset-0 bg-ink/50 z-50 flex items-center justify-center p-page-margin">
          <div className="nb-modal bg-light-surface text-ink w-full max-w-sm p-gutter-xl text-center relative flex flex-col items-center gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile text-teal bg-ink rounded-full px-gutter-lg py-gutter-xs uppercase">
              ORDER PLACED!
            </h2>
            <p className="font-body text-body-md text-ink">
              Thank you, {confirmName}. Your order {orderCode} is confirmed.
            </p>
            <button
              type="button"
              onClick={() => {
                setConfirmName(null);
                navigate('shop');
              }}
              className="nb-btn bg-butter-yellow text-ink rounded-full px-gutter-xl py-gutter-sm font-label text-label-lg uppercase cursor-pointer"
            >
              Keep shopping
            </button>
            <div className="nb-card bg-card-cream rounded-xl p-gutter-sm flex items-center gap-gutter-sm text-left mt-gutter-sm">
              <SafeImage
                src={ASSETS.doxySwirl}
                alt="Doxy"
                className="w-8 h-8 object-contain shrink-0"
                fallbackLabel="?"
              />
              <span className="font-body text-body-sm">
                Yay, order confirmed! What are you pairing them with?
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
