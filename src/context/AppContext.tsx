import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { BagItem, ChatMessage, HiddenSpotId, ScreenId } from '../types';
import { JOURNAL_ARTICLES, PRODUCTS } from '../data/catalog';

interface AppContextValue {
  screen: ScreenId;
  navigate: (screen: ScreenId, opts?: { productSlug?: string; articleSlug?: string; doxyPrompt?: string }) => void;
  selectedProductSlug: string;
  selectedArticleSlug: string;
  bag: BagItem[];
  bagCount: number;
  addToBag: (productSlug: string, size: number) => void;
  updateBagQty: (productSlug: string, size: number, delta: number) => void;
  promoApplied: boolean;
  applyPromo: (code: string) => boolean;
  pairPoints: number;
  addPairPoints: (pts: number) => void;
  clubActivated: boolean;
  activateClub: () => void;
  foundSpots: HiddenSpotId[];
  discoverSpot: (spot: HiddenSpotId) => void;
  waitlistShoes: string[];
  joinWaitlist: (shoeName: string) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  chatMessages: ChatMessage[];
  setChatMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  resetChat: () => void;
  pendingDoxyPrompt: string | null;
  clearPendingDoxyPrompt: () => void;
  rideCouponUnlocked: boolean;
  unlockRideCoupon: () => void;
  doxyBalloonOpen: boolean;
  setDoxyBalloonOpen: (open: boolean) => void;
}

const INITIAL_CHAT_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: "Hiii! I'm Doxy ✦ Pairadox's resident question mark. Ask me anything, or let me pair you with your perfect mismatch!",
  followUpChips: [
    'Pair me up',
    'Under ₹2,500',
    "What's the Club?",
    'Spot a ?',
    'Classic Florals',
    'Our story',
  ],
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [selectedProductSlug, setSelectedProductSlug] = useState<string>('jalebi-mary-jane');
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string>(JOURNAL_ARTICLES[0].slug);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [bag, setBag] = useState<BagItem[]>([
    { productSlug: 'jalebi-mary-jane', size: 38, qty: 1 },
    { productSlug: 'pista-barfi-sneaker', size: 39, qty: 1 },
  ]);
  const [promoApplied, setPromoApplied] = useState(true);
  const [pairPoints, setPairPoints] = useState(412);
  const [clubActivated, setClubActivated] = useState(true);
  const [foundSpots, setFoundSpots] = useState<HiddenSpotId[]>(['home', 'journal', 'florals']);
  const [waitlistShoes, setWaitlistShoes] = useState<string[]>([]);
  const [rideCouponUnlocked, setRideCouponUnlocked] = useState(false);
  const [doxyBalloonOpen, setDoxyBalloonOpen] = useState(true);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([INITIAL_CHAT_MESSAGE]);
  const [pendingDoxyPrompt, setPendingDoxyPrompt] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const navigate = useCallback(
    (
      nextScreen: ScreenId,
      opts?: { productSlug?: string; articleSlug?: string; doxyPrompt?: string }
    ) => {
      if (opts?.productSlug && PRODUCTS.some((p) => p.slug === opts.productSlug)) {
        setSelectedProductSlug(opts.productSlug);
      }
      if (opts?.articleSlug && JOURNAL_ARTICLES.some((a) => a.slug === opts.articleSlug)) {
        setSelectedArticleSlug(opts.articleSlug);
      }
      if (opts?.doxyPrompt) {
        setPendingDoxyPrompt(opts.doxyPrompt);
      }
      setDrawerOpen(false);
      setScreen(nextScreen);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    []
  );

  const bagCount = bag.reduce((sum, item) => sum + item.qty, 0);

  const addToBag = useCallback((productSlug: string, size: number) => {
    setBag((prev) => {
      const idx = prev.findIndex((i) => i.productSlug === productSlug && i.size === size);
      if (idx >= 0) {
        return prev.map((item, i) => (i === idx ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { productSlug, size, qty: 1 }];
    });
  }, []);

  const updateBagQty = useCallback((productSlug: string, size: number, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.productSlug === productSlug && item.size === size
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const applyPromo = useCallback((code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'SOLEMATE') {
      setPromoApplied(true);
      return true;
    }
    return false;
  }, []);

  const addPairPoints = useCallback((pts: number) => {
    setPairPoints((prev) => prev + pts);
  }, []);

  const activateClub = useCallback(() => {
    setClubActivated(true);
  }, []);

  const discoverSpot = useCallback(
    (spot: HiddenSpotId) => {
      if (foundSpots.includes(spot)) {
        showToast('Already spotted this ? (+5 pts claimed)');
        return;
      }
      setFoundSpots((prev) => (prev.includes(spot) ? prev : [...prev, spot]));
      setPairPoints((pts) => pts + 5);
      showToast('You spotted a hidden ?! +5 Pair Points');
    },
    [foundSpots, showToast]
  );

  const joinWaitlist = useCallback((shoeName: string) => {
    setWaitlistShoes((prev) => (prev.includes(shoeName) ? prev : [...prev, shoeName]));
  }, []);

  const resetChat = useCallback(() => {
    setChatMessages([INITIAL_CHAT_MESSAGE]);
  }, []);

  const clearPendingDoxyPrompt = useCallback(() => {
    setPendingDoxyPrompt(null);
  }, []);

  const unlockRideCoupon = useCallback(() => {
    if (!rideCouponUnlocked) {
      setRideCouponUnlocked(true);
      setPairPoints((p) => p + 20);
    }
  }, [rideCouponUnlocked]);

  return (
    <AppContext.Provider
      value={{
        screen,
        navigate,
        selectedProductSlug,
        selectedArticleSlug,
        bag,
        bagCount,
        addToBag,
        updateBagQty,
        promoApplied,
        applyPromo,
        pairPoints,
        addPairPoints,
        clubActivated,
        activateClub,
        foundSpots,
        discoverSpot,
        waitlistShoes,
        joinWaitlist,
        drawerOpen,
        setDrawerOpen,
        toastMessage,
        showToast,
        chatMessages,
        setChatMessages,
        resetChat,
        pendingDoxyPrompt,
        clearPendingDoxyPrompt,
        rideCouponUnlocked,
        unlockRideCoupon,
        doxyBalloonOpen,
        setDoxyBalloonOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
