"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import type { CartItemDTO, ProductDTO } from "@/lib/types";

interface ToastMessage {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

interface StoreContextValue {
  cartItems: CartItemDTO[];
  cartSubtotal: number;
  cartCount: number;
  cartLoading: boolean;
  wishlistIds: number[];
  wishlistItems: ProductDTO[];
  compareItems: ProductDTO[];
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  isCompareModalOpen: boolean;
  quickViewProduct: ProductDTO | null;
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setCompareModalOpen: (open: boolean) => void;
  setQuickViewProduct: (product: ProductDTO | null) => void;
  refreshCart: () => Promise<void>;
  refreshWishlist: () => Promise<void>;
  addToCart: (
    productId: number,
    quantity?: number,
    selectedColor?: string,
    openDrawer?: boolean
  ) => Promise<boolean>;
  updateCartItemQuantity: (itemId: number, quantity: number) => Promise<void>;
  removeCartItem: (itemId: number) => Promise<void>;
  toggleWishlist: (productId: number) => Promise<boolean>;
  toggleCompare: (product: ProductDTO) => void;
  clearCompare: () => void;
  showToast: (message: string, type?: "success" | "error" | "info") => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItemDTO[]>([]);
  const [cartSubtotal, setCartSubtotal] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [cartLoading, setCartLoading] = useState(false);

  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [wishlistItems, setWishlistItems] = useState<ProductDTO[]>([]);

  const [compareItems, setCompareItems] = useState<ProductDTO[]>([]);

  const [isCartOpen, setCartOpen] = useState(false);
  const [isWishlistOpen, setWishlistOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isCompareModalOpen, setCompareModalOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductDTO | null>(
    null
  );

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback(
    (message: string, type: "success" | "error" | "info" = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const refreshCart = useCallback(async () => {
    try {
      const res = await fetch("/api/cart", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setCartItems(data.items ?? []);
      setCartSubtotal(data.subtotal ?? 0);
      setCartCount(data.totalCount ?? 0);
    } catch {
      // ignore transient network failure
    }
  }, []);

  const refreshWishlist = useCallback(async () => {
    try {
      const res = await fetch("/api/wishlist", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setWishlistItems(data.items ?? []);
      setWishlistIds(data.productIds ?? []);
    } catch {
      // ignore transient network failure
    }
  }, []);

  useEffect(() => {
    refreshCart();
    refreshWishlist();
  }, [refreshCart, refreshWishlist]);

  // Global keyboard shortcut: Cmd/Ctrl + K for search, Escape to close overlays
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setQuickViewProduct(null);
        setCompareModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const addToCart = useCallback(
    async (
      productId: number,
      quantity = 1,
      selectedColor = "",
      openDrawer = false
    ) => {
      setCartLoading(true);
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId, quantity, selectedColor }),
        });
        const data = await res.json();
        if (!res.ok) {
          showToast(data.error ?? "خطا در افزودن به سبد خرید", "error");
          return false;
        }
        setCartItems(data.items ?? []);
        setCartSubtotal(data.subtotal ?? 0);
        setCartCount(data.totalCount ?? 0);
        showToast("محصول به سبد خرید اضافه شد", "success");
        if (openDrawer) setCartOpen(true);
        return true;
      } catch {
        showToast("ارتباط با سرور برقرار نشد", "error");
        return false;
      } finally {
        setCartLoading(false);
      }
    },
    [showToast]
  );

  const updateCartItemQuantity = useCallback(
    async (itemId: number, quantity: number) => {
      setCartLoading(true);
      try {
        const res = await fetch(`/api/cart/${itemId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ quantity }),
        });
        const data = await res.json();
        if (!res.ok) {
          showToast(data.error ?? "خطا در تغییر تعداد", "error");
          return;
        }
        setCartItems(data.items ?? []);
        setCartSubtotal(data.subtotal ?? 0);
        setCartCount(data.totalCount ?? 0);
      } catch {
        showToast("خطا در به‌روزرسانی سبد خرید", "error");
      } finally {
        setCartLoading(false);
      }
    },
    [showToast]
  );

  const removeCartItem = useCallback(
    async (itemId: number) => {
      setCartLoading(true);
      try {
        const res = await fetch(`/api/cart/${itemId}`, {
          method: "DELETE",
        });
        const data = await res.json();
        if (!res.ok) {
          showToast(data.error ?? "خطا در حذف محصول", "error");
          return;
        }
        setCartItems(data.items ?? []);
        setCartSubtotal(data.subtotal ?? 0);
        setCartCount(data.totalCount ?? 0);
        showToast("محصول از سبد خرید حذف شد", "info");
      } catch {
        showToast("خطا در حذف محصول", "error");
      } finally {
        setCartLoading(false);
      }
    },
    [showToast]
  );

  const toggleWishlist = useCallback(
    async (productId: number) => {
      try {
        const res = await fetch("/api/wishlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId }),
        });
        const data = await res.json();
        if (!res.ok) {
          showToast(data.error ?? "خطا در تغییر علاقه‌مندی", "error");
          return false;
        }
        setWishlistIds(data.productIds ?? []);
        await refreshWishlist();
        showToast(
          data.saved
            ? "به لیست علاقه‌مندی‌ها اضافه شد"
            : "از لیست علاقه‌مندی‌ها حذف شد",
          data.saved ? "success" : "info"
        );
        return Boolean(data.saved);
      } catch {
        showToast("خطا در ارتباط با سرور", "error");
        return false;
      }
    },
    [refreshWishlist, showToast]
  );

  const toggleCompare = useCallback(
    (product: ProductDTO) => {
      setCompareItems((prev) => {
        const exists = prev.some((p) => p.id === product.id);
        if (exists) {
          showToast("از لیست مقایسه حذف شد", "info");
          return prev.filter((p) => p.id !== product.id);
        }
        if (prev.length >= 3) {
          showToast("حداکثر ۳ محصول را می‌توانید هم‌زمان مقایسه کنید", "info");
          return prev;
        }
        showToast(`«${product.name}» به مقایسه اضافه شد`, "success");
        return [...prev, product];
      });
    },
    [showToast]
  );

  const clearCompare = useCallback(() => {
    setCompareItems([]);
    setCompareModalOpen(false);
  }, []);

  return (
    <StoreContext.Provider
      value={{
        cartItems,
        cartSubtotal,
        cartCount,
        cartLoading,
        wishlistIds,
        wishlistItems,
        compareItems,
        isCartOpen,
        isWishlistOpen,
        isSearchOpen,
        isCompareModalOpen,
        quickViewProduct,
        setCartOpen,
        setWishlistOpen,
        setSearchOpen,
        setCompareModalOpen,
        setQuickViewProduct,
        refreshCart,
        refreshWishlist,
        addToCart,
        updateCartItemQuantity,
        removeCartItem,
        toggleWishlist,
        toggleCompare,
        clearCompare,
        showToast,
      }}
    >
      {children}

      {/* Toast stack */}
      <div className="pointer-events-none fixed bottom-6 right-6 z-[90] flex flex-col gap-2.5 max-w-sm">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 18, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-white/12 bg-[#10131a]/95 px-4 py-3 text-sm text-[#F5F3EE] shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl"
            >
              {t.type === "success" && (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4A853]" />
              )}
              {t.type === "error" && (
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
              )}
              {t.type === "info" && (
                <Info className="h-4 w-4 shrink-0 text-sky-400" />
              )}
              <span className="leading-snug">{t.message}</span>
              <button
                type="button"
                onClick={() =>
                  setToasts((prev) => prev.filter((item) => item.id !== t.id))
                }
                className="mr-auto text-white/40 transition-colors hover:text-white"
                aria-label="بستن پیام"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
