"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { CartItem } from "@/lib/types";
import { ImageWithFallback } from "./ui/ImageWithFallback";

interface CheckoutDialogProps {
  items: CartItem[];
  total: number;
  onClose: () => void;
}

export function CheckoutDialog({ items, total, onClose }: CheckoutDialogProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-70 animate-fade-in" onClick={onClose} aria-hidden />

      <div className="fixed inset-0 z-70 flex items-center justify-center p-4">
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Order summary"
          className="card max-w-lg w-full max-h-[90vh] overflow-y-auto animate-dialog-in"
        >
          <div className="card-inner space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl" role="img" aria-hidden>🎉</span>
                <h2 className="text-lg font-bold text-text-primary">Awesome pick!</h2>
              </div>
              <button ref={closeRef} onClick={onClose} className="btn w-8 h-8 p-0! text-muted shrink-0" aria-label="Close">
                <X size={16} />
              </button>
            </div>

            <p className="text-muted text-sm leading-relaxed">
              This is the SceneSKU demo store — a showcase of AI-generated product scene packs across multiple categories. Real checkout is available at{" "}
              <a href="https://scenesku.com" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">scenesku.com</a>.
            </p>

            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.cartItemId} className="flex items-center gap-3 text-sm">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-[var(--btnBg)] shrink-0 relative">
                    <ImageWithFallback
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      className="object-cover"
                      fallbackClassName="absolute inset-0 bg-gradient-to-br from-accent/10 to-accent2/10"
                      sizes="40px"
                    />
                  </div>
                  <span className="text-text-primary truncate flex-1">{item.title}</span>
                  <span className="text-muted shrink-0">×{item.quantity}</span>
                  <span className="text-text-primary font-semibold shrink-0">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
              <div className="hr" />
              <div className="flex justify-between text-sm font-bold text-text-primary">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <a
              href="https://scenesku.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full py-3! text-center"
            >
              Visit SceneSKU to purchase →
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
