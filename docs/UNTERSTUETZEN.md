# ANITEW unterstützen — Zahlung einrichten

Übernommen aus AKIYES (`docs/UNTERSTUETZEN.md`), Wunsch des Nutzers am 2.12.2026:
„Unterstützen einbauen wie bei AKIYES“ und „alles von AKIYES für Stripe übernehmen“.

Alles Folgende stellt ein CEO in der App ein: **Ich → ANITEW unterstützen →
Verwaltung öffnen → Kampagne**. Leere Links heißen „gibt es nicht“. Angenommen
werden nur `https://`-Links.

## PayPal

- **Einmalig / monatlich / jährlich**: ein PayPal-Spendenknopf aus dem
  Geschäftskonto (`https://www.paypal.com/donate/?hosted_button_id=…`). Den
  Betrag wählt man bei PayPal. Zum Start stehen dieselben Knöpfe wie bei AKIYES.
- PayPal meldet ANITEW nichts zurück. Wer dort gibt, bekommt kein Abzeichen,
  wird aber in dieser Runde nicht noch einmal gefragt.
- Abos kündigt man im eigenen PayPal-Konto unter „Automatische Zahlungen“.
  Sobald ein monatlicher oder jährlicher PayPal-Link eingetragen ist, verlinkt
  ANITEW dorthin.

## Stripe

- **Einmalig**: ein **Payment Link** mit „Kunde wählt den Betrag“
  (`https://buy.stripe.com/…`). Stripe bietet Karte, Apple Pay und Google Pay an.
- **Monatlich / jährlich**: ein Payment Link mit wiederkehrendem Preis.
- **Kaffee**: ein Payment Link mit festem kleinem Betrag.

### Abzeichen nur mit Beleg: Rücksprung von Stripe

„Ich unterstütze schon“ gibt es nicht mehr, denn jeder hätte darauf tippen
können. Das Abzeichen bekommt nur, wessen Zahlung Stripe bestätigt. Dafür sind
zwei Schritte nötig, jeder nur einmal:

1. **In jedem Stripe-Zahlungslink** diese Adresse eintragen, genau so, mit den
   geschweiften Klammern. Der Weg im Dashboard: Payment Links → Link → „Nach der
   Zahlung“ → „Zu deiner Website weiterleiten“.

   ```
   https://anitew.impekaltech.workers.dev/?unterstuetzt={CHECKOUT_SESSION_ID}
   ```

   Die Verwaltung in der App zeigt dieselbe Adresse zum Kopieren. Nach dem Umzug
   auf `anitew.impekal.com` zeigt sie die neue Adresse; dann die Links anpassen.

2. **Einen eingeschränkten Stripe-Schlüssel** anlegen, der nur **Checkout
   Sessions: Lesen** darf. Der Weg im Dashboard: Entwickler → API-Schlüssel →
   „Eingeschränkten Schlüssel erstellen“. Dann den Schlüssel dem Worker als
   Geheimnis geben:

   ```
   npx wrangler secret put STRIPE_SCHLUESSEL
   ```

Was dann passiert:

1. Stripe schickt nach der Zahlung zurück in ANITEW, und „ANITEW unterstützen“
   öffnet sich.
2. Die App nimmt die Kennung der Zahlung sofort aus der Adresse und fragt den
   Worker (`/api/unterstuetzen/bestaetigen`).
3. Der Worker fragt Stripe nur lesend, ob die Zahlung bezahlt ist.

Gemerkt wird nur ein Fingerabdruck (SHA-256) der Kennung. Damit gibt ein
weitergegebener Link höchstens dreimal ein Abzeichen, für die eigenen Geräte.
Über die Person wird nichts gespeichert. Zahlungen, die älter als 14 Tage sind,
zählen nicht. Je Adresse sind fünf Versuche pro Minute erlaubt.

Ohne den Schlüssel sagt die App ehrlich, dass sie Stripe-Zahlungen noch nicht
bestätigen kann. Ein Abzeichen gibt es dann nicht.

### Abo verwalten oder kündigen

Gehe im Stripe-Dashboard zu Einstellungen → Billing → **Kundenportal**:

1. Das Portal einschalten.
2. Kündigen erlauben.
3. Den **Login-Link** kopieren (`https://billing.stripe.com/p/login/…`).
4. In der Verwaltung unter Stripe → „Link zum Kundenportal“ eintragen.

Nur Links zu `stripe.com` werden angenommen. Wer den Link öffnet, gibt seine
E-Mail ein und bekommt von Stripe einen Anmeldelink.
