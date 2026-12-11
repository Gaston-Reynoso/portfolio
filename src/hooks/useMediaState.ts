import { useSyncExternalStore } from "react"

const motionQuery = "(prefers-reduced-motion: reduce)"

function subscribeMotion(onChange: () => void) {
  const media = window.matchMedia(motionQuery)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

// true si la persona pidió "reducir movimiento"
export const useReducedMotion = () =>
  useSyncExternalStore(subscribeMotion, () => window.matchMedia(motionQuery).matches)

function subscribeVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange)
  return () => document.removeEventListener("visibilitychange", onChange)
}

// false cuando la pestaña está en segundo plano
export const usePageVisible = () =>
  useSyncExternalStore(subscribeVisibility, () => !document.hidden)
