"use client";

import { useEffect, useState, useRef } from "react";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "./providers/CartProvider";
import { trackViewCart, trackRemoveFromCart } from "@/lib/analytics";
import { ImageWithFallback } from "./ui/ImageWithFallback";
import { CheckoutDialog } from "./CheckoutDialog";

export function CartDrawer() {
  const {
    items,
    count,
    total,
    removeFromCart,
    updateQuantity,
    isDrawerOpen,
    closeDrawer,
  } = useCart();

  const [showCheckout, setShowCheckout] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isDrawerOpen) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    trackViewCart(
      items.map((i) => ({ id: i.productId, name: i.title, price: i.price, quantity: i.quantity })),
      total,
    );

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (showCheckout) return;
        closeDrawer();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isDrawerOpen, closeDrawer, showCheckout, items, total]);

  if (!isDrawerOpen) return null;

  function handleRemove(cartItemId: string) {
    const item = items.find((i) => i.cartItemId === cartItemId);
    if (item) {
      trackRemoveFromCart({ id: item.productId, name: item.title, price: item.price, quantity: item.quantity });
    }
    removeFromCart(cartItemId);
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-60 animate-fade-in" onClick={closeDrawer} aria-hidden />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        className="fixed top-0 right-0 bottom-0 w-full max-w-md z-60 bg-[var(--panel)] border-l border-line shadow-xl flex flex-col animate-drawer-in"
      >
        <div className="flex items-center justify-between px-4.5 py-3.5 border-b border-line shrink-0">
          <h2 className="font-bold text-text-primary">Your Cart</h2>
          <button ref={closeRef} onClick={closeDrawer} className="btn w-8 h-8 p-0! text-muted" aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4.5 py-3">
          {items.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <p className="text-muted text-sm">Your cart is empty</p>
              <button onClick={closeDrawer} className="btn text-sm">Continue browsing</button>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.cartItemId} className="flex gap-3 items-start">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-[var(--btnBg)] shrink-0 relative">
                    <ImageWithFallback
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      className="object-cover"
                      fallbackClassName="absolute inset-0 bg-gradient-to-br from-accent/10 to-accent2/10"
                      sizes="56px"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary truncate">{item.title}</p>
                    <p className="text-sm text-muted">${item.price.toFixed(2)}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <button
                        onClick={() =>
                          item.quantity > 1
                            ? updateQuantity(item.cartItemId, item.quantity - 1)
                            : handleRemove(item.cartItemId)
                        }
                        className="btn w-7 h-7 p-0! text-muted"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm font-medium text-text-primary w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                        className="btn w-7 h-7 p-0! text-muted"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className="text-sm font-bold text-text-primary">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    <button
                      onClick={() => handleRemove(item.cartItemId)}
                      className="text-muted hover:text-red-500 transition-colors p-1"
                      aria-label="Remove item"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {count > 0 && (
          <div className="border-t border-line px-4.5 py-3.5 shrink-0 space-y-3">
            <div className="flex justify-between text-base font-bold text-text-primary">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button
              onClick={() => {
                setShowCheckout(true);
              }}
              className="btn btn-primary w-full py-3!"
            >
              Proceed to checkout
            </button>
          </div>
        )}
      </aside>

      {showCheckout && (
        <CheckoutDialog items={items} total={total} onClose={() => setShowCheckout(false)} />
      )}
    </>
  );
}
