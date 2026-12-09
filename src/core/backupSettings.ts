/**
 * Welche Einstellungen ein Gerät verlassen dürfen.
 *
 * Die Backup-Datei und der automatische Drive-Abgleich teilen dasselbe Format.
 * Deshalb ist diese Funktion die Datenschutzgrenze für **beide** Wege.
 * Alles, was einen geheimen Zugang oder nur den Zustand dieses einen Geräts
 * beschreibt, bleibt lokal — auch wenn eine alte Sicherung solche Zeilen noch
 * enthält und später wieder eingelesen wird.
 */
export function isPortableSettingKey(key: string): boolean {
  // BYOK-Schlüssel sind echte Zugangsdaten. `coach.provider` dagegen ist nur
  // eine Vorliebe und darf mitreisen.
  if (key === 'coach.key' || key === 'coach.keys' || key.startsWith('coach.key.')) return false

  // OAuth-/Drive-Verbindung, Kontoanzeige, letzter Abgleich und eine lokale
  // Client-ID-Übersteuerung sind gerätegebundener technischer Zustand.
  if (key.startsWith('sync.')) return false

  // Fotos als Vorlage eines eigenen Palastes (7.12.2026) bleiben auf dem Gerät: Bilder der eigenen
  // Wohnung gehören weder in eine Sicherungsdatei noch zu Drive – und sie wären die größten Zeilen.
  if (key.startsWith('palace.photo.')) return false

  // Bilder der Bildabdeckung (Ausbau 8.12.2026, Punkt 5) ebenso: Felder und Beschriftungen reisen mit,
  // das eigene Foto nicht.
  if (key.startsWith('occlusion.image.')) return false

  // „Fortschritt anonym teilen“ (9.12.2026): Die Zustimmung gilt nur auf dem Gerät, auf dem sie gegeben
  // wurde. Dass schon gefragt und gesendet wurde, reist dagegen mit – sonst sendete ein zweites Gerät noch einmal.
  if (key === 'share.on') return false

  return true
}
