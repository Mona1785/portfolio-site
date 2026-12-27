import { useSyncExternalStore } from "react";

export type CookieChoice = "accepted" | "declined";

type State = {
  /** null until the visitor has chosen. */
  choice: CookieChoice | null;
  bannerOpen: boolean;
};

const STORAGE_KEY = "cookie-choice";
/** Set by Clarity (_clck, _clsk) and Google Analytics (_ga, _ga_<id>). */
const ANALYTICS_COOKIE = /^(_clck|_clsk|_ga(_.*)?)$/;

let state: State | null = null;
const listeners = new Set<() => void>();

function readChoice(): CookieChoice | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "accepted" || saved === "declined" ? saved : null;
  } catch {
    // Storage is blocked, so the banner asks again on the next visit.
    return null;
  }
}

function getState(): State {
  if (!state) {
    const choice = readChoice();
    state = { choice, bannerOpen: choice === null };
  }
  return state;
}

function setState(next: State) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** null while the page is loading, before the saved choice can be read. */
export function useCookieChoice(): State | null {
  return useSyncExternalStore(subscribe, getState, () => null);
}

export function openCookieBanner() {
  setState({ ...getState(), bannerOpen: true });
}

export function deleteAnalyticsCookies() {
  const names = document.cookie
    .split("; ")
    .map((cookie) => cookie.split("=")[0])
    .filter((name) => ANALYTICS_COOKIE.test(name));
  // Analytics tools set cookies on the widest domain they can, such as
  // ".hello-mona.com", and a cookie is only deleted from the domain it is on.
  const parts = location.hostname.split(".");
  const domains = parts.map((_, i) => `; domain=.${parts.slice(i).join(".")}`);
  for (const name of names) {
    for (const domain of ["", ...domains]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}

export function saveCookieChoice(choice: CookieChoice) {
  const wasAccepted = getState().choice === "accepted";
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // The choice still counts until the page is closed.
  }
  setState({ choice, bannerOpen: false });

  if (choice === "declined") {
    deleteAnalyticsCookies();
    // Scripts that are already running can't be unloaded, so start again
    // without them.
    if (wasAccepted) location.reload();
  }
}
