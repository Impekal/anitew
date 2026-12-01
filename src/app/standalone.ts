/** Läuft die App vom Startbildschirm aus, oder in einem Browsertab? (main.tsx, App.tsx, useFoundation.ts) */
export function isStandalone(): boolean {
  if (window.matchMedia('(display-mode: standalone)').matches) return true
  // Safari auf iOS kennt `display-mode` nicht und setzt stattdessen dieses
  // eigene Merkmal — ohne den Sonderfall meldet jedes iPhone „im Browser“.
  return (navigator as { standalone?: boolean }).standalone === true
}
