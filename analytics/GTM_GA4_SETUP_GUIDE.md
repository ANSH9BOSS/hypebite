# Hypebite Hosting — GTM & GA4 Setup Guide (`www.hypebite.host`)

- **GTM Container ID**: `GTM-KWPSXP7T`
- **GA4 Measurement ID**: `G-H6JMFNZEMS`
- **GA4 Data Stream ID**: `16625438358`
- **Strict Scope**: Public marketing website (`www.hypebite.host`) only. `/pay` and all subdomains (`billing.`, `panel.`, `status.`) are excluded.

## 1. Import the Container into Google Tag Manager
1. Sign in to [Google Tag Manager](https://tagmanager.google.com/) and open **`GTM-KWPSXP7T`**.
2. Go to **Admin → Import Container**.
3. Upload `analytics/gtm-container-GTM-KWPSXP7T.json`.
4. Choose **Existing Workspace → Default Workspace** and select **Merge → Overwrite conflicting tags, triggers, and variables**.
5. Confirm that the Google Tag (`G-H6JMFNZEMS`) has `send_page_view = false` (so our deduplicated SPA `page_view` event is the single source of page views — **zero duplicates**).

## 2. Enable Consent Mode Overview & Publish
1. In GTM **Admin → Container Settings**, enable **Consent Overview**.
2. Click **Preview**, connect **Google Tag Assistant** to `https://www.hypebite.host/`.
3. Verify:
   - Before clicking **Accept all**, **no** request goes to `googletagmanager.com` and `consent` defaults are all `denied`.
   - After clicking **Accept all**, `GTM-KWPSXP7T` loads, `page_view` fires **once**, and clicking to `/minecraft-hosting` fires **one** more `page_view`.
   - Clicking **Reject all** clears `_ga` cookies and prevents tracking.
4. Click **Submit → Publish** inside GTM.

## 3. Configure GA4 Key Events (`G-H6JMFNZEMS`)
1. Open Google Analytics 4 → **Admin → Data Display → Events**.
2. Mark these 4 events as **Key Events** (once received in Realtime / DebugView):
   - `checkout_click` *(outbound click to billing — NOT a confirmed purchase)*
   - `begin_checkout` *(user clicked a Buy / Continue to Billing button)*
   - `generate_lead` *(contact enquiry / custom VDS inquiry)*
   - `discord_join_click` *(clicked Discord invite)*
3. **Never** mark `checkout_click` or `begin_checkout` as confirmed `purchase` revenue.
4. Set Data Retention to **14 months** and confirm **Enhanced Measurement → Page views → "Page changes based on browser history events"** is turned **OFF** (to avoid double-counting alongside our SPA `page_view` trigger).
