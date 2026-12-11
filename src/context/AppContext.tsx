"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { WATCH_PRODUCTS } from "@/data/watches";
import {
  appendDemoEvent,
  captureUtmFromUrl,
  clearDemoEvents,
  getDemoEvents,
  getSavedBookings,
  getSavedCompare,
  getSavedQuiz,
  getSavedUtm,
  getSavedWishlist,
  saveBookings,
  saveCompare,
  saveQuiz,
  saveWishlist,
  UtmAttribution,
} from "@/lib/storage";
import { DemoEventLog, DemoEventType, QuizAnswers, StoreBooking, WatchProduct } from "@/types";

interface ToastMessage {
  id: string;
  text: string;
}

interface AppContextValue {
  wishlistIds: string[];
  compareIds: string[];
  quizAnswers: QuizAnswers | null;
  bookings: StoreBooking[];
  demoEvents: DemoEventLog[];
  utmAttribution: UtmAttribution;
  quickViewProduct: WatchProduct | null;
  isSearchOpen: boolean;
  isHydrated: boolean;
  toasts: ToastMessage[];
  toggleWishlist: (watchId: string) => void;
  toggleCompare: (watchId: string) => void;
  clearWishlist: () => void;
  clearCompare: () => void;
  setQuizResult: (answers: QuizAnswers | null) => void;
  addBooking: (booking: Omit<StoreBooking, "id" | "createdAt">) => StoreBooking;
  logEvent: (type: DemoEventType, label: string, detail?: string) => void;
  resetDemoEvents: () => void;
  openQuickView: (product: WatchProduct) => void;
  closeQuickView: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  pushToast: (text: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswers | null>(null);
  const [bookings, setBookings] = useState<StoreBooking[]>([]);
  const [demoEvents, setDemoEvents] = useState<DemoEventLog[]>([]);
  const [utmAttribution, setUtmAttribution] = useState<UtmAttribution>({});
  const [quickViewProduct, setQuickViewProduct] = useState<WatchProduct | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback((text: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  useEffect(() => {
    const captured = captureUtmFromUrl();
    setUtmAttribution(captured.utmSource || captured.utmCampaign ? captured : getSavedUtm());
    setWishlistIds(getSavedWishlist());
    setCompareIds(getSavedCompare());
    setQuizAnswers(getSavedQuiz());
    setBookings(getSavedBookings());
    setDemoEvents(getDemoEvents());
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    const captured = captureUtmFromUrl();
    if (captured.utmSource || captured.utmMedium || captured.utmCampaign) {
      setUtmAttribution(captured);
    }
  }, [pathname, isHydrated]);

  const logEvent = useCallback((type: DemoEventType, label: string, detail?: string) => {
    const updated = appendDemoEvent(type, label, detail);
    setDemoEvents(updated);
  }, []);

  const toggleWishlist = useCallback(
    (watchId: string) => {
      const watch = WATCH_PRODUCTS.find((w) => w.id === watchId);
      const exists = wishlistIds.includes(watchId);
      const next = exists
        ? wishlistIds.filter((id) => id !== watchId)
        : [...wishlistIds, watchId];

      setWishlistIds(next);
      saveWishlist(next);

      if (watch) {
        logEvent(
          exists ? "wishlist_remove" : "wishlist_add",
          exists ? `Removed ${watch.name}` : `Wishlisted ${watch.name}`,
          watch.collectionName
        );
        pushToast(
          exists
            ? `${watch.name} removed from Wishlist`
            : `${watch.name} saved to Wishlist`
        );
      }
    },
    [wishlistIds, logEvent, pushToast]
  );

  const toggleCompare = useCallback(
    (watchId: string) => {
      const watch = WATCH_PRODUCTS.find((w) => w.id === watchId);
      const exists = compareIds.includes(watchId);

      if (exists) {
        const next = compareIds.filter((id) => id !== watchId);
        setCompareIds(next);
        saveCompare(next);
        if (watch) pushToast(`${watch.name} removed from Comparison`);
        return;
      }

      if (compareIds.length >= 3) {
        pushToast("Comparison supports up to 3 timepieces. Remove one first.");
        return;
      }

      const next = [...compareIds, watchId];
      setCompareIds(next);
      saveCompare(next);

      if (watch) {
        logEvent("compare_add", `Added ${watch.name} to Compare`, watch.collectionName);
        pushToast(`${watch.name} added to Comparison (${next.length}/3)`);
      }
    },
    [compareIds, logEvent, pushToast]
  );

  const clearWishlist = useCallback(() => {
    setWishlistIds([]);
    saveWishlist([]);
    pushToast("Wishlist cleared");
  }, [pushToast]);

  const clearCompare = useCallback(() => {
    setCompareIds([]);
    saveCompare([]);
    pushToast("Comparison cleared");
  }, [pushToast]);

  const setQuizResult = useCallback(
    (answers: QuizAnswers | null) => {
      setQuizAnswers(answers);
      saveQuiz(answers);
      if (answers) {
        logEvent(
          "quiz_complete",
          `Quiz: ${answers.milestone} · ${answers.style}`,
          `${answers.budget} · ${answers.strap}`
        );
      }
    },
    [logEvent]
  );

  const addBooking = useCallback(
    (bookingInput: Omit<StoreBooking, "id" | "createdAt">): StoreBooking => {
      const booking: StoreBooking = {
        ...bookingInput,
        id: `DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toISOString(),
      };
      setBookings((prev) => {
        const next = [booking, ...prev];
        saveBookings(next);
        return next;
      });
      logEvent(
        "store_booking",
        `Demo Booking: ${booking.city}`,
        `${booking.watchName} · ${booking.date}`
      );
      pushToast(`Demonstration booking confirmed (${booking.id})`);
      return booking;
    },
    [logEvent, pushToast]
  );

  const resetDemoEvents = useCallback(() => {
    clearDemoEvents();
    setDemoEvents([]);
    pushToast("Local demonstration event log cleared");
  }, [pushToast]);

  const openQuickView = useCallback(
    (product: WatchProduct) => {
      setQuickViewProduct(product);
      logEvent("quick_view", `Quick View: ${product.name}`, product.collectionName);
    },
    [logEvent]
  );

  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);
  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  return (
    <AppContext.Provider
      value={{
        wishlistIds,
        compareIds,
        quizAnswers,
        bookings,
        demoEvents,
        utmAttribution,
        quickViewProduct,
        isSearchOpen,
        isHydrated,
        toasts,
        toggleWishlist,
        toggleCompare,
        clearWishlist,
        clearCompare,
        setQuizResult,
        addBooking,
        logEvent,
        resetDemoEvents,
        openQuickView,
        closeQuickView,
        openSearch,
        closeSearch,
        pushToast,
      }}
    >
      {children}
      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto rounded-sm border border-gold/40 bg-navy/95 px-4 py-3 text-xs tracking-wide text-ivory shadow-2xl backdrop-blur-md"
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold mr-2 align-middle" />
            {toast.text}
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
