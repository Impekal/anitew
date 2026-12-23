# Privacy policy

**As of: 2026-12-10**

<!-- verbindlich: de -->
> **The German version is the legally binding one.** This translation is provided for convenience. In case of any discrepancy, the German text at [/datenschutz.html](/datenschutz.html) applies.

> The short part first: **ANITEW stores everything on your device first.** There is **no ANITEW account**,
> no advertising, no external analytics services and no trackers. Training,
> memories, measurements and profile stay on your device. Only features you
> explicitly switch on or trigger — Google Drive sync, AI features, anonymous
> sharing of your progress, photo analysis and system notifications — use the network services they need.

This document describes what the current version of ANITEW actually does.

---

## 1. Controller for data protection

Controller within the meaning of the General Data Protection Regulation (GDPR):

**ANITEW by [Impekal](https://impekal.com)**  
Owner: **Dr. Mèhèza Kalibani**  
Holstenwall 24  
20335 Hamburg  
Germany

E-mail: [anitew@impekal.com](mailto:anitew@impekal.com)  
Phone: +49 151 12784951

Further provider details are given in the [legal notice](/impressum.en.html).

## 2. What is stored on your device

Browser storage (mainly IndexedDB; alongside it localStorage/sessionStorage for device preferences such as theme, first-start markers and transient notices) holds, among other things:

| What | What for |
|---|---|
| Training sessions and answers | Repetition schedule and evaluations |
| Repetition dates | Due re-encounters |
| Measurements | Comparison within your own series of measurements |
| Your own memories, cards and memory palace | Personal training |
| Settings such as language, sound and reminder time | Next start |
| Optional habit entries (sleep, exercise, screen time, breathing exercise) | “Your comparison” under “Habits for memory” |

These contents are **not** copied to an ANITEW server for Web Push.

ANITEW can additionally compute purely technical diagnostic information and
aggregated beta metrics on the device. They contain no memory texts, answer
contents, API keys or OAuth tokens and are **not transmitted automatically**.
A user has to export such a report explicitly before they can pass it on
voluntarily.

The same applies to the **study report** (Backup → Study report, for participants in an
effectiveness study): aggregated values only on participation, training time and recall, optionally with
a pilot ID from the study team – no words, names, answers, calendar dates, photos, keys or logins. It is
saved as a file only when you tap it and is never sent.

A **photo used as a template for your own memory palace** is downscaled and stored on this device only.
It is not part of the backup file or the Google Drive sync.

## 3. What ANITEW does not do

- No advertising, advertising ID or advertising profiling.
- No external analytics services, automatic usage statistics or trackers. Whether you share your
  progress anonymously is your own decision (section 10, “Share progress anonymously”).
- No upload of your training or memory contents for push.
- No access to contacts or location.
- No continuous background recording of microphone or camera.
- No public leaderboard or social user profiles.

## 4. Microphone, dictation and photos

### Dictation

If you explicitly start the dictation feature, ANITEW may use the microphone for
**one short dictation**. Speech recognition is only started if the browser
confirms local speech recognition and supports `processLocally`. ANITEW
deliberately does **not** fall back to a remote browser speech service. If local
processing is unavailable, dictation stays off. The recognised text is treated
like text you typed yourself.

### Photo selection and camera

“Choose photo” opens the image/camera picker provided by the device. The chosen
original photo first stays as a transient local working copy in browser memory
and is not automatically stored in IndexedDB, backup or Google Drive.

Only when you additionally tap **“Analyse photo”** does ANITEW create a reduced
JPEG copy in the browser without file/EXIF metadata and send it directly to the
AI provider you chose and set up with your own API key. The original photo is not
sent to the provider. The AI answer is only a suggestion; nothing is stored until
you explicitly confirm it.

## 5. What happens technically when the app is loaded

The app is delivered via Cloudflare Workers/Static Assets. As with any web
server, technical connection data such as IP address, time, browser and file
request arise at the infrastructure provider. ANITEW builds no usage profile
from this.

**In plain words:** After loading, **the training itself works offline**.
Network access is only needed for online features you explicitly choose.
Drive sync, AI features and system notifications are off until you touch them.
Only an explicit activation or action starts the respective online path.

## 6. Backup and restore

“Save backup” creates a JSON file with your ANITEW state. You decide where it
goes. Whoever holds this file can read its contents.

**Not included in the backup** are device-bound values: stored AI API keys, the
device’s Google account display and the technical state of the Drive sync. They
leave the device neither in the file nor during Drive sync; even when reading an
older file that still contains such values, they are discarded.

With the optional Google Drive sync, ANITEW places the same backup file in a
dedicated `Anitew` folder of your Google Drive. ANITEW does not touch other
files.

## 7. System notifications / Web Push

If you explicitly tap “Allow notifications” and your device supports Web Push,
the browser creates a **technical push address** for this device. For delivery,
ANITEW stores on the server only:

- this technical push address,
- the identifier of the reminder (`daily`, `benchmark` or, if you turn one on under
  “Habits for memory”, `habit-evening`, `habit-winddown`, `habit-move`, `habit-breathe`, `habit-screen`, `habit-social`),
- the due time,
- for recurring reminders (daily; `habit-social` weekly) the time of day, the
  IANA time zone and, for the weekly one, the day of the week,
- the generic notification text — also as a short delivery note that waits at
  the server after triggering until your device picks it up, but at most
  24 hours **from the due time** (60 minutes for the measurement reminder, 3 hours for habit reminders);
  after that it is deleted instead of delivered late. The period counts from
  the due time and does not restart with another delivery attempt. This period
  applies regardless of whether later reminders are still scheduled or whether
  the push service is currently unreachable. If neither an appointment nor a
  note remains, the entire server-side entry is deleted.

**Not stored for this purpose:** training answers, memory contents, profile,
name, e-mail address, measurements or backup files.

Storage takes place in a Cloudflare Durable Object derived solely from the push
address. There is no ANITEW user account for this and no cross-platform user ID.
The actual delivery path runs via the push service determined by the
browser/operating system (on Apple devices the corresponding Apple
infrastructure).

“No reminder” deletes the daily reminder. “Start over” attempts to delete the
server-side push entry and additionally revokes the local push subscription;
this invalidates the previous push address even if the server is currently
unreachable. Notification permission can also be withdrawn at any time in the
system/browser settings.

On iPhone and iPad, Web Push only works for a web app added to the home screen
on supported iOS/iPadOS versions. Where Web Push is unavailable on a device,
ANITEW promises no closed-app system notification and falls back to the note
“only while open”.

## 8. Deletion and portability

- **Portability:** “Save backup” exports your local state.
- **Complete restart:** “Start over” deletes the local ANITEW data, switches
  the Google sync off locally and revokes the push subscription. Optionally,
  ANITEW’s own backup file in your Google Drive can be deleted as well. If the
  OAuth worker is unreachable at the time of the restart, the technical browser
  sign-out is caught up at the next reachable start; a Drive sync cannot start
  in the meantime because its local switch has already been deleted.
- **Reminder off only:** “No reminder” ends the daily reminder without deleting
  your training data.

## 9. Google Drive sync

Google Drive is off until you switch it on yourself. Sign-in works via Google
OAuth. Alongside Drive access, ANITEW requests the Google basic information
(`openid email profile`) — only so the interface can show who you are connected
as. The Cloudflare Worker exchanges the Google authorisation code for tokens and
keeps the session — including the Google refresh token — encrypted in an
`HttpOnly` cookie of your browser. The lifetime is fixed at a maximum of 180 days
from sign-in; the period is **not** extended by use.

Google's consent screen lists Drive access as a separate box that is not
ticked in advance. Whether you ticked it is something Google tells the worker
in its reply; the worker keeps **a yes or no** about it in the same encrypted
session and passes that yes/no on to the interface — never Google's list of
permissions itself. Only this way can ANITEW tell you right at sign-in that
the box stayed empty, instead of letting you find out at the first save
attempt through an error message from Google. Without that tick everything
stays on your device; nothing is lost.

When you tap “Disconnect Google account”, the Drive sync is switched off
**immediately and permanently** on the device and the locally shown account
identity is removed. If the worker is reachable, it also deletes the HttpOnly
session cookie and attempts to revoke the Google token. If the worker is
temporarily unreachable — for example because the device is offline — the
browser cannot technically delete the HttpOnly cookie itself. ANITEW then only
notes this pending technical logout locally and retries it at the next start or
when the device comes back online. The Drive sync stays off in the meantime; the
left-over cookie alone does not activate it. Independently of this, the sealed
session ends at the latest with its fixed 180-day period.

**Transitional rule for older sign-ins:** Sessions created before this fixed
period was introduced carry no sign-in time within them; it cannot be determined
retrospectively and is not estimated either. Such sessions therefore expire at
the latest **30 days** after first use with the new version — shorter than any
remaining time they would have had before. After that a new sign-in is needed;
for it, the fixed 180-day period from sign-in then applies. There is no ANITEW
user database in which tokens would be held. The device then uses the access for
the ANITEW folder in your own Drive. Name/e-mail shown in the interface for
account control are held locally in ANITEW’s device storage and removed on
disconnect.

Google’s own privacy terms apply in addition.

## 10. AI features with your own API key

The coach sends a question only after you store your own keys and explicitly ask it. Google Gemini, OpenRouter, Groq, NVIDIA, ChatGPT (OpenAI) and Claude (Anthropic) are supported; previously saved Mistral keys keep working. You can save multiple keys and arrange their order. On an error, quota limit, empty answer or timeout, the next configured entry is tried. Your question and numeric context may therefore go to several configured providers. Each key is sent only to its own provider. The interface identifies the entry currently being tried.

When you save a key, ANITEW checks it once with its provider (listing the models, for OpenRouter the key information, for NVIDIA a one-word request). The names of the available models — never a key — are remembered on the device for up to 12 hours so you can pick a model or let “automatic” take the best one. If a model is retired, overloaded or out of quota, ANITEW first tries another model of the **same** key at the same provider, and only then the next entry. **NVIDIA** does not accept requests directly from the browser: only if you explicitly allow forwarding do key, question and numeric context go through ANITEW’s Cloudflare Worker to NVIDIA and the answer back. The worker stores and logs none of it; it fetches NVIDIA’s public model list without a key.

Memory texts are sent only when you explicitly request AI suggestions; the same ordered fallback applies. Keys remain in local storage and are excluded from file backups and Google Drive sync. Keys in old imported backups are ignored. The provider’s privacy policy and your account’s costs and limits also apply.

Photo analysis supports Gemini, Anthropic and OpenAI. Only after “Analyse photo” is a prepared image copy sent to the first configured entry. Images do not automatically fall back to a reserve provider. If the first entry does not support photos, analysis stops with an explanation.

Training portraits are bundled locally and cached for offline use. Training does not request images from Pexels or another image service. Names and scene details are fictional exercise data; sources are listed under “Portraits and photo credits”.

**Support ANITEW.** The page loads the public campaign (goal, progress, payment links) from ANITEW’s server; it contains no user data. Payment happens only at PayPal or Stripe under their terms; ANITEW learns nothing about you. How often ANITEW politely asked and whether you wear the supporter badge stays on this device only. **Confirmation via Stripe:** When Stripe sends you back to ANITEW after a payment, the address contains the ID of that payment (checkout session). ANITEW removes it from the address at once and sends it to ANITEW’s server, which only asks Stripe whether it is paid and not older than 14 days (read-only, no names, no amounts). Only a fingerprint (SHA-256) of the ID and how often it was redeemed are stored (at most three times, for your own devices) — nothing about you. “Manage or cancel a subscription” leads to Stripe’s customer portal or to your PayPal account.

**Administration (ANITEW team only).** If you are signed in with Google, the “Support ANITEW” page checks whether your account belongs to the team. Only the SHA-256 check value of your Google address is sent to ANITEW’s server, not the address itself; nothing is stored. For team members (CEO/admin) the server stores name, Google address, role and, per device, only the fingerprint of a session; when signing in it asks Google who the access belongs to. Entries are deleted as soon as someone is removed from the administration.

**Share progress anonymously (voluntary, off by default).** If you switch this on under “Backup”, the app sends exactly four numbers to ANITEW’s server at most twice – after about four and after about twelve weeks of training: the point in time (4 or 12 weeks), how many of 20 words you retained on the following day at the start and how many now, and which of three groups your training days per week fall into. The app shows you the same numbers beforehand. Not included are name, account, device or user identifier, date, words and answers. The server adds the numbers to totals and does not store the single contribution. Your IP address is technically needed for the transmission and is used briefly to fend off mass requests; it is not stored with the numbers. The CEOs of the ANITEW team see averages only, from 20 contributions on and after that only in steps of at least 10 new ones. They can delete all totals. On your device ANITEW remembers whether you agreed (on this device only), whether you were asked and which of the two contributions have been sent (also in your backup, so that a second device does not send again). The sole purpose is to see whether and how retention changes on average.

## 11. Legal bases and storage periods

Insofar as ANITEW processes data only on your device, you determine its
existence through use, export and deletion. For voluntarily activated online
features, processing serves to provide the feature explicitly chosen in each
case. Concrete periods: the encrypted Google session cookie expires at the
latest 180 days after sign-in and is not extended by use. On sign-out the local
Drive sync ends immediately; the worker deletes the cookie on confirmed logout.
If the worker cannot be reached at that moment, precisely this technical logout
is retried at the next online start. Sessions from before the 180-day rule
expire, under the transitional rule in section 9, at the latest 30 days after
first use with the new version. Server-side push entries exist until the
appointment has been delivered and picked up, you end the reminder or the push
subscription ends — unfetched delivery notes for at most 24 hours (measurement reminder: 60 minutes, habit reminders: 3 hours). Technical infrastructure logs and data at external
providers are additionally subject to their statutory and contractual retention
rules.

“Share progress anonymously” is based on your consent (Art. 6(1)(a) GDPR, section 25(1)
of the German TDDDG), insofar as personal data such as the IP address is processed
during sending. You can withdraw it at any time for the future by switching it off. The
totals contain no reference to a person and remain until ANITEW deletes them; technical
recovery points of the database at Cloudflare then expire within 30 days.

## 12. Your rights

Insofar as personal data is processed by the controller, you have, to the extent
provided by law, in particular the rights to information, rectification,
erasure, restriction of processing, data portability and objection. There is
also the right to lodge a complaint with a competent data protection supervisory
authority. The e-mail address given above is sufficient for enquiries.

An anonymously shared contribution cannot be named, changed or deleted individually
afterwards: nobody, not even ANITEW, can tell which part of the totals is yours.

## 13. Children

ANITEW has no chat function between users, no public leaderboard and no
advertising. The voluntary online features described above follow the same
technical rules regardless of age.

## 14. Changes

If the processing changes, this policy will be adapted with a new date. A feature
that transmits additional data must not appear silently under an old privacy
text.
