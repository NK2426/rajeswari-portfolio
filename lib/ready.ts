"use client";

import { useSyncExternalStore } from "react";

// True once the opening loader has faded (layout.tsx sets window.__rgReady and fires "rg:ready"),
// so entrance animations start when the page is actually visible.
declare global { interface Window { __rgReady?: boolean } }

const subscribe = (cb: () => void) => {
  window.addEventListener("rg:ready", cb);
  return () => window.removeEventListener("rg:ready", cb);
};

export function useReady() {
  return useSyncExternalStore(subscribe, () => !!window.__rgReady, () => false);
}
