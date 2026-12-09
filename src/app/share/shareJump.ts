/** Einmal von der Einladung zum Schalter springen – ein Merker im Speicher, kein Eintrag in der Adresse. */
let wanted = false
export function wantShareJump(): void { wanted = true }
export function takeShareJump(): boolean {
  const jump = wanted
  wanted = false
  return jump
}
