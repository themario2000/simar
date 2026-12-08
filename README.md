# SIMAR × MG Haus GmbH

Deutsche Vertriebswebsite als private Vorschau für den bevorstehenden Deutschlandstart. Statische Website ohne Installation oder Build-Schritt. Einstieg: `dist/index.html`.

## Umfang

- Responsive Verkaufsseite mit originalen SIMAR-Produktfotos.
- Vier Produktgruppen und separate Detailansicht für KlimaLux Gold.
- Deutscher Katalog: unveränderte SIMAR-Präsentation mit 35 Seiten, Download und passenden Seiteneinstiegen.
- Anfragevorbereitung über `mailto:info@mg-haus.com`, mit nativer Formularvalidierung und Kopierfallback. Kein serverseitiger Versand oder Speicherung.
- Tastaturbedienbare native Dialoge, mobile Navigation, reduzierte Bewegung, lokale Assets und Systemschriften.

## Quellen

Produktangaben und Bilder: die bereitgestellten Dateien `202510-SIMAR-Presentazione-DE-v01.pdf` (35 Seiten) und `SIMAR_Katalog_DE_original_mit_Bildern(1).pdf` (132 Seiten). Auf Wunsch des Nutzers wird als Download ausschließlich die am 7. September 2026 erneut angehängte Datei `01-202510-SIMAR-Presentazione-DE-v01.pdf` unverändert verwendet (35 Seiten, 9.223.277 Bytes). Die älteren Katalogangaben dienen weiterhin als Quelle für die bereits ausgewählten Produktabbildungen. Die Abbildungen dienen als Hersteller-Anwendungsbeispiele, nicht als Referenzprojekte von MG Haus.

- Hero: Katalog PDF-S. 1, eingebettetes Bild 4.
- Fensterfoto: Katalog PDF-S. 9, Bild 108.
- Schiebesysteme: Katalog PDF-S. 66, Bild 594.
- Haustür: Katalog PDF-S. 78, Bild 684.
- Sichtschutz: Katalog PDF-S. 102, Bild 1331.
- KlimaLux Gold: Katalog PDF-S. 28, Bild 316, und Präsentation S. 10.
- Logo: originaler Vektorinhalt der Präsentation S. 1, direkt gerendert.
- Anbieteradresse, Telefon, HRB und USt-ID: https://www.mg-haus.com/impressum . Rechtsform GmbH und Geschäftsführer nach den aktuellen Angaben des Nutzers. Die bestehende MG-Haus-Website zeigt teilweise noch UG; Registerangaben sind vor öffentlichem Start zu bestätigen.

## Vor dem öffentlichen Vertriebsstart

Die Website wurde für den Eigentümer privat veröffentlicht. `noindex, nofollow` bleibt bis zur öffentlichen Freigabe aktiv. Noch festzulegen sind die endgültige Domain, der konkrete Verkaufsbeginn, bestätigte Lieferprogramme und die aktualisierten Anbieterangaben. Die Datenschutzhinweise beschreiben die Vorschau und sind für öffentliches Hosting vollständig anzupassen. Keine festen Preise, Lieferfristen, pauschalen Leistungszusagen oder exklusive Vertriebsrechte werden behauptet.

## Sites

Die Projektidentität liegt in `.openai/hosting.json`. Für Änderungen und Veröffentlichung dasselbe Projekt verwenden. Quelldateien werden über das zugehörige Git-Repository gesichert; keine getrennte Library-Kopie dieses Repositories erstellen.
- Deutscher Katalog: unveränderte SIMAR-Präsentation mit 35 Seiten, Download und passenden Seiteneinstiegen.


## Showroom-Überarbeitung

Auf Nutzerwunsch: großflächiger Fotoauftakt, kontrastreiche Gestaltung mit Petrol, Anthrazit und korallfarbenen Bedienelementen, sechs Modellkarten sowie wählbare Bildergalerien in den Produktansichten. Zusätzliche Originalbilder sind in `image-sources.json` dokumentiert. Der unveränderte 35-seitige deutsche Katalog bleibt hinterlegt.

## Vollständiger Beispielkonfigurator

Die Unterseite `dist/standardfenster/` umfasst alle 21 eigenständigen Produktserien des eingebundenen 35-seitigen Katalogs: zwölf Fenster-/Fenstertürserien, drei Schiebesysteme, drei Eingangstüren und drei Fensterladensysteme. Kategorieauswahl und ein gruppierter Modellwechsel erschließen das Sortiment; jede Serie verlinkt ihre originale PDF-Seite. `catalog-data.js` enthält belegte Produktmerkmale sowie davon getrennte, ausdrücklich frei gewählte Beispielgrößen und Beispielpreise. Es sind sechs Größen pro Modell (126 Preisbeispiele), Farb- und gegebenenfalls Ausführungsaufpreise sowie Beispielfracht hinterlegt. Keine dieser Größen oder Farben ist eine bestätigte Lieferoption; es handelt sich nicht um eine SIMAR-Preisliste.

Die bestehende schematische 3D-Ansicht bleibt für Futur 70, KlimaLux Gold und Nature erhalten und steht zusätzlich für KlimaLux bereit. Alle übrigen Modelle verwenden passende Originalabbildungen, einschließlich verfügbarer Profil-/Detailansichten. So werden etwa Schiebesysteme und Ganzglasdesigns nicht als einfaches Dreh-Kipp-Fenster visualisiert. Die Anfrage übernimmt Produktgruppe, Modell, Quelle, Maße, Farbwunsch, Ausführung, Menge und vollständige Beispielrechnung. Es gibt weiterhin keinen Checkout, keine Zahlung und keinen automatischen E-Mail-Versand.


## Current state after instruction audit — 12 September 2026

- The original 21 German-presentation series remain. Fifteen systems/accessory groups from the supplied Italian general catalog extend the selector to 36 entries. Individual door-panel motifs and accessory variants are requested by catalog code, not represented as separately priced SKUs.
- New entries start with optional, unspecified measurements and quotation-only prices. Four additional window/sliding/shutter systems reuse the schematic viewer with appropriate movements once dimensions are entered. Accessory groups use original manufacturer images.
- KlimaLux ALU retains the catalog's 48 mm triple glazing description and is quotation-only pending a matching retail price. A missing three-rail size never borrows a two-rail description or price.
- The homepage and configurator allow indexing and have canonical URLs plus a two-page sitemap. Supporting Italian manufacturer-page excerpts remain noindex/follow.
- Cart/favorites server persistence and local inquiry lists remain independent. Checkout remains unavailable pending approved final prices and delivery/payment conditions.
- Validation covered 151 model/option/color combinations, optional dimensions, inquiry snapshots, 25 schematic geometries and a successful Worker build. DOM/offscreen-canvas checks do not replace real smartphone/tablet browser layout QA.

## Optional customer account

- Public visitors may continue as guests. `/konto/` offers dispatch-owned **Sign in with ChatGPT**, using top-level navigation through the documented Sites sign-in/sign-out routes. A ChatGPT account is required for this optional feature. No email-code authentication, mail delivery or app-managed passwords are implemented.
- Only Sites-verified identity headers establish ownership. Account and anonymous collection keys are distinct. Account cart/favorites and named projects use D1; every project query is scoped by owner. Email is returned for account display, not persisted as an ownership key.
- Guest lists are copied only by an explicit per-list action. Each copy is atomic at the collection level, idempotent for existing position IDs and limited to 20 items. Original guest lists remain in the browser's anonymous identity; account-only changes are never copied into them.
- Each account may save up to 20 named project snapshots of up to 20 validated selections. Prices are recomputed when reopened. Projects can be renamed and removed; reopening uses the existing selection preview without replacing cart or inquiry lists.
- The inquiry list remains local. Users may explicitly save a copy as an account project. A session-only temporary selection draft carries a pending project across the authentication redirect, then is discarded; it is not the project's persistent record.
- Mutations require same-origin JSON requests and the current server-issued owner scope. The scope is a stale-page guard, not an authentication token. Client identity transitions discard cached account lists and prepared checkout/email snapshots.
- The public site and catalogue remain accessible. Checkout remains disabled pending approved final prices and delivery/payment conditions.
- Verification: build, then `node --test tests/account.test.mjs` (Node 24). Tests execute the Worker against real SQLite using all migrations and cover ownership isolation, logout, cross-device identity, guest-copy retries/limits, project CRUD, all 36 models and the checkout guard. No live third-party sign-in was simulated or claimed as completed.

## Promotions and newsletter preparation

- `/verwaltung/` is the owner-only marketing surface. Authorization uses the verified Sites identity email against the secret runtime allowlist `SIMAR_ADMIN_EMAILS`; its value is never shipped in source or static assets. An ordinary customer account never grants administration rights.
- The promotion row defaults to an inactive 10% example. Percentage, inclusive calendar dates (Europe/Berlin), title and activation are editable. Discounts are additional to the precomputed MG-Haus prices and never apply to quotation-only selections, shipping or installation. Product cards, configurator, account projects, cart/favorites and inquiry totals share the calculation. Expiry clears prices and announcements locally even if the network is unavailable.
- D1 price periods record the actually scheduled price timeline from the time history collection starts. Editing truncates future periods and preserves past periods. Public reduction claims require a complete preceding 30-day reference; until then only the resulting price is displayed. If an earlier promotion set a lower reference, an advertised saving is computed against that reference, and the generic percentage banner is suppressed. Future base-catalogue price changes must also update/invalidate the historical coverage before allowing reduction advertising; never backfill invented historical prices.
- Newsletter signup is separate, optional and unchecked. Before delivery setup, addresses are saved as pending requests and the visitor is explicitly told that no confirmation email has been sent. No customer/account/inquiry email is automatically opted in. Consent request, confirmation and withdrawal events are retained independently when a subscriber signs up again.
- The prepared DOI integration uses the Resend HTTPS Email API with individual recipients, idempotency keys, hashed 48-hour confirmation tokens and rate limiting. Confirmation requires a previously accepted confirmation email; tokens cannot be reused. Link fragments avoid placing the tokens in server request URLs. The confirmation/withdrawal page requires an explicit POST action.
- Runtime `RESEND_API_KEY` (secret) and `NEWSLETTER_FROM` are not configured. No external test email has been sent. Resend must be connected and an authorized business sending address/domain verified before enabling confirmation delivery. Pending requests then need their confirmation emails issued without bypassing DOI.
- The owner can edit a newsletter subject/body, a monthly day (1–28), and the intent to send monthly. A preview includes the configurator URL, sender address and the provider unsubscribe placeholder. Saving never sends an email or schedules a task. **Monthly delivery is not active.** `NEWSLETTER_AUTOMATION_ID` must only be set after a real automation is created and verified.
- After Resend is connected: verify the sender and dedicated SIMAR segment, successfully read both Sites and Resend with native tools, then create the requested automation through Automations. A daily eligibility check can honor the editable monthly day while producing at most one issue per calendar month. Read current `shop_marketing_settings` and confirmed subscribers through Sites, reconcile the dedicated segment, and never re-enable provider-unsubscribed contacts without a new confirmed consent. Respect both local withdrawals and provider suppression. Check existing provider broadcasts for the month before sending to avoid duplicates. Never substitute a ChatGPT reminder for delivery, and do not create an automation before the provider read succeeds.
- Newsletter default content is a factual, editable product introduction with no invented promotional claim. Percentage offers in future issues require a currently valid, supported reference and complete terms.
- Primary references used: https://www.gesetze-im-internet.de/uwg_2004/__7.html ; https://www.gesetze-im-internet.de/pangv_2022/__11.html ; https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240152de.pdf ; https://www.datenschutzkonferenz-online.de/media/oh/OH-Werbung_Februar%202022_final.pdf ; https://resend.com/docs/api-reference/emails/send-email ; https://resend.com/docs/api-reference/broadcasts/create-broadcast .
- Verification: `node --test tests/account.test.mjs tests/marketing.test.mjs` after build. Includes Berlin DST boundaries, cent rounding, price-history references, stale revision rejection, owner isolation, DOI, consent history and honest disconnected states. DOM checks verify wiring and offline expiry, without claiming real-browser visual QA or live email delivery.
