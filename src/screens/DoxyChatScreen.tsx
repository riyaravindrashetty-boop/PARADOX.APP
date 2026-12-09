import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import { getDoxyReply } from '../data/doxyEngine';
import { useApp } from '../context/AppContext';
import { DoxyAvatarSvg, SafeImage } from '../components/Chrome';
import { ChatMessage } from '../types';

const CHIP_COLORS = [
  'bg-butter-yellow',
  'bg-lilac',
  'bg-sky-blue',
  'bg-peach',
  'bg-teal',
  'bg-card-cream',
];

export function DoxyChatScreen() {
  const {
    navigate,
    chatMessages,
    setChatMessages,
    resetChat,
    addToBag,
    showToast,
    pendingDoxyPrompt,
    clearPendingDoxyPrompt,
    foundSpots,
    pairPoints,
  } = useApp();

  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const feedEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  const isMidChat = chatMessages.length > 1;

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, typing]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const sendMessage = useCallback(
    (rawText: string) => {
      const text = rawText.trim();
      if (!text || typing) return;

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text,
      };

      const nextHistory = [...chatMessages, userMsg];
      setChatMessages(nextHistory);
      setTyping(true);

      const result = getDoxyReply(
        text,
        chatMessages.map((m) => m.text),
        {
          foundSpotsCount: foundSpots.length,
          foundSpots,
          pairPoints,
        }
      );

      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        const modelMsg: ChatMessage = {
          id: `m-${Date.now()}`,
          role: 'model',
          text: result.reply,
          recommendedProductSlug: result.recommendedProductSlug,
          followUpChips: result.followUpChips,
        };
        setChatMessages((prev) => [...prev, modelMsg]);
        setTyping(false);
      }, 200);
    },
    [chatMessages, foundSpots, pairPoints, setChatMessages, typing]
  );

  useEffect(() => {
    if (pendingDoxyPrompt) {
      const prompt = pendingDoxyPrompt;
      clearPendingDoxyPrompt();
      sendMessage(prompt);
    }
  }, [pendingDoxyPrompt, clearPendingDoxyPrompt, sendMessage]);

  const handleChipClick = (chip: string) => {
    const lower = chip.toLowerCase();
    if (lower === 'start over') {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setTyping(false);
      resetChat();
      inputRef.current?.focus();
      return;
    }
    if (lower === 'show a wildcard') {
      navigate('pair');
      return;
    }
    if (lower === 'open shop') {
      navigate('shop');
      return;
    }
    if (lower === 'open club') {
      navigate('club');
      return;
    }
    if (lower === 'open play hub') {
      navigate('play');
      return;
    }
    if (lower === 'preview florals') {
      navigate('classic-florals');
      return;
    }
    if (lower === 'read our story') {
      navigate('our-story');
      return;
    }
    if (lower === 'open bag') {
      navigate('bag');
      return;
    }
    if (lower === 'add to bag') {
      const lastRecommended = [...chatMessages]
        .reverse()
        .find((m) => m.recommendedProductSlug)?.recommendedProductSlug;
      if (lastRecommended) {
        const prod = PRODUCTS.find((p) => p.slug === lastRecommended);
        if (prod) {
          addToBag(prod.slug, 38);
          showToast(`Added ${prod.name} (EU 38) to bag`);
          navigate('bag');
          return;
        }
      }
    }
    sendMessage(chip);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || typing) return;
    const val = input;
    setInput('');
    sendMessage(val);
  };

  const lastMessage = chatMessages[chatMessages.length - 1];
  const activeChips =
    lastMessage?.role === 'model' && lastMessage.followUpChips
      ? lastMessage.followUpChips
      : [];

  return (
    <div className="doxy-dots text-ink font-body h-[100dvh] flex flex-col md:py-4 md:px-4">
      <div className="flex-1 min-h-0 w-full max-w-3xl mx-auto flex flex-col doxy-dots md:nb-card md:rounded-xl md:overflow-hidden">
        {/* Chat Header */}
        <header className="nb-header shrink-0 bg-light-surface px-page-margin py-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <button
              type="button"
              onClick={() => navigate('home')}
              aria-label="Close chat"
              className="nb-btn bg-card-cream text-ink rounded-full w-10 h-10 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <div className="flex items-center gap-gutter-sm flex-1 min-w-0">
              <div className="nb-border-sm w-10 h-10 rounded-full bg-teal flex items-center justify-center shrink-0 overflow-hidden">
                <DoxyAvatarSvg wink={isMidChat} />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-gutter-xs">
                  <span className="font-headline text-headline-md text-pink bg-ink rounded-full px-gutter-md py-0.5 uppercase leading-none">
                    DOXY
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-butter-yellow nb-border-sm inline-block" />
                </div>
                <p className="font-body text-label-sm text-ink truncate mt-0.5">
                  Pairadox&apos;s resident question mark
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (timerRef.current) window.clearTimeout(timerRef.current);
                setTyping(false);
                resetChat();
                inputRef.current?.focus();
              }}
              aria-label="Start over"
              className="nb-btn bg-card-cream text-ink rounded-full w-10 h-10 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined">refresh</span>
            </button>
          </div>
        </header>

        {/* Scrollable Chat Feed */}
        <main className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
          {chatMessages.map((msg) => {
            const isUser = msg.role === 'user';
            const recommendedProduct = msg.recommendedProductSlug
              ? PRODUCTS.find((p) => p.slug === msg.recommendedProductSlug)
              : undefined;

            return (
              <React.Fragment key={msg.id}>
                <div
                  className={
                    isUser
                      ? 'flex justify-end'
                      : 'flex items-end gap-gutter-sm max-w-[85%] sm:max-w-md'
                  }
                >
                  <div
                    className={
                      isUser
                        ? 'bubble-user bg-pink text-ink px-gutter-md py-gutter-sm max-w-[85%] sm:max-w-md'
                        : 'bubble-doxy bg-card-cream text-ink p-gutter-md'
                    }
                  >
                    <p className="font-body text-body-md text-ink">{msg.text}</p>
                  </div>
                </div>

                {recommendedProduct && (
                  <div className="nb-card bg-card-cream text-ink rounded-xl p-gutter-md flex flex-col gap-gutter-sm max-w-[260px]">
                    <div
                      className={`nb-border-sm ${recommendedProduct.bg} rounded-lg w-full aspect-square overflow-hidden`}
                    >
                      <SafeImage
                        src={recommendedProduct.img}
                        alt={recommendedProduct.name}
                        className="w-full h-full object-cover"
                        fallbackLabel={recommendedProduct.name}
                      />
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <h2 className="font-label text-label-md uppercase text-ink">
                        {recommendedProduct.name}
                      </h2>
                      <p className="font-body text-body-sm text-ink/80">
                        {recommendedProduct.cat}
                      </p>
                      <span className="nb-pill bg-butter-yellow text-ink font-price text-label-md rounded-full px-gutter-md py-0.5 self-start tabular-nums">
                        {recommendedProduct.label}
                      </span>
                      <div className="flex gap-gutter-xs mt-gutter-xs">
                        <button
                          type="button"
                          onClick={() =>
                            navigate('product', { productSlug: recommendedProduct.slug })
                          }
                          className="nb-pill bg-card-cream text-ink rounded-full px-gutter-md py-0.5 font-label text-label-sm uppercase cursor-pointer"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            addToBag(recommendedProduct.slug, 38);
                            showToast(`Added ${recommendedProduct.name} (EU 38) to bag`);
                            navigate('bag');
                          }}
                          className="nb-pill bg-pink text-ink rounded-full px-gutter-md py-0.5 font-label text-label-sm uppercase cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}

          {typing && (
            <div className="flex items-end gap-gutter-sm max-w-xs">
              <div className="bubble-doxy bg-card-cream text-ink px-gutter-md py-gutter-sm flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-ink animate-bounce" />
                <span
                  className="w-2 h-2 rounded-full bg-pink animate-bounce"
                  style={{ animationDelay: '100ms' }}
                />
                <span
                  className="w-2 h-2 rounded-full bg-teal animate-bounce"
                  style={{ animationDelay: '200ms' }}
                />
              </div>
            </div>
          )}

          {/* Quick-Reply Chips */}
          {!typing && activeChips.length > 0 && (
            <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
              {activeChips.map((chip, idx) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleChipClick(chip)}
                  className={`nb-pill ${
                    CHIP_COLORS[idx % CHIP_COLORS.length]
                  } text-ink rounded-full px-gutter-md py-gutter-xs font-label text-label-sm cursor-pointer whitespace-nowrap`}
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          <div ref={feedEndRef} />
        </main>

        {/* Bottom Input Bar */}
        <footer
          className="shrink-0 bg-light-surface px-page-margin py-gutter-sm"
          style={{ borderTop: '3px solid var(--line)' }}
        >
          <form onSubmit={handleSubmit} className="flex items-center gap-gutter-sm">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Doxy anything…"
              aria-label="Ask Doxy anything"
              className="nb-border-sm bg-card-cream text-ink rounded-full px-gutter-lg py-gutter-xs flex-1 min-w-0 font-body text-body-sm h-11 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            />
            <button
              type="submit"
              disabled={typing || !input.trim()}
              aria-label="Send message"
              className="nb-btn w-11 h-11 rounded-full bg-butter-yellow text-ink flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50"
            >
              <span className="material-symbols-outlined">arrow_upward</span>
            </button>
          </form>
        </footer>
      </div>
    </div>
  );
}
