/**
 * GA4 event helpers.
 *
 * Every function guards on `window.gtag` so it's safe to call server-side
 * or before the script loads. Events fire only when consent has been granted
 * (the GoogleAnalytics component + Consent Mode v2 handle that).
 */

function gtag(...args: unknown[]) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag(...(args as Parameters<typeof window.gtag>));
  }
}

function event(name: string, params?: Record<string, unknown>) {
  gtag("event", name, params);
}

interface ProductItem {
  id: string;
  name: string;
  price: number;
  category?: string;
  variant?: string;
  list?: string;
}

export function trackViewItem(item: ProductItem) {
  event("view_item", {
    currency: "USD",
    value: item.price,
    items: [
      {
        item_id: item.id,
        item_name: item.name,
        price: item.price,
        item_category: item.category,
        item_variant: item.variant,
      },
    ],
  });
}

export function trackSelectItem(item: ProductItem) {
  event("select_item", {
    item_list_name: item.list ?? "product_grid",
    items: [
      {
        item_id: item.id,
        item_name: item.name,
        price: item.price,
        item_category: item.category,
      },
    ],
  });
}

export function trackAddToCart(item: ProductItem) {
  event("add_to_cart", {
    currency: "USD",
    value: item.price,
    items: [
      {
        item_id: item.id,
        item_name: item.name,
        price: item.price,
        item_category: item.category,
        item_variant: item.variant,
      },
    ],
  });
}

export function trackViewItemList(items: ProductItem[], listName: string) {
  event("view_item_list", {
    item_list_name: listName,
    items: items.map((item) => ({
      item_id: item.id,
      item_name: item.name,
      price: item.price,
      item_category: item.category,
    })),
  });
}

export function trackNavClick(label: string, destination: string) {
  event("navigation_click", {
    link_text: label,
    link_url: destination,
  });
}

export function trackConsentDecision(decision: "accepted" | "rejected") {
  event("consent_decision", {
    consent_outcome: decision,
  });
}

export function trackThemeChange(theme: string) {
  event("theme_change", {
    theme,
  });
}

export function trackViewCart(
  items: { id: string; name: string; price: number; quantity: number }[],
  total: number,
) {
  event("view_cart", {
    currency: "USD",
    value: total,
    items: items.map((i) => ({
      item_id: i.id,
      item_name: i.name,
      price: i.price,
      quantity: i.quantity,
    })),
  });
}

export function trackRemoveFromCart(item: {
  id: string;
  name: string;
  price: number;
  quantity: number;
}) {
  event("remove_from_cart", {
    currency: "USD",
    value: item.price * item.quantity,
    items: [
      {
        item_id: item.id,
        item_name: item.name,
        price: item.price,
        quantity: item.quantity,
      },
    ],
  });
}
