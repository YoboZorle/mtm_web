# Search & visibility: what's set up and what to do next

## Already built into the site

| What | Where | Why it matters |
|---|---|---|
| Real page addresses (`/about`, `/services`, `/give/offering` …) | `js/main.js`, host rewrite files | Google can index each page separately |
| Page titles and descriptions per page | `PAGE_META` in `js/main.js` | What shows in Google results |
| Canonical links | `<head>` + `setMeta()` | Stops duplicate pages competing |
| Link previews (Open Graph, X cards) | `<head>`, `assets/og-image.jpg` | Branded card when links are shared on WhatsApp, Facebook, X |
| Structured data (Church, address, service hours, Lead Pastor, FAQ) | `<script id="ld-site">` in `<head>` | Google, Bing and AI assistants read the church facts directly |
| Upcoming services as events | `<script id="ld-events">` (built automatically) | Services can appear as events in Google |
| `sitemap.xml` | site root | Lists every page for Google and Bing |
| `robots.txt` | site root | Allows search engines and AI search crawlers |
| `llms.txt` | site root | Plain-text church profile for ChatGPT, Claude, Perplexity and Google AI |
| Icons and app manifest | `favicon.*`, `assets/icons/`, `site.webmanifest` | Browser tab icon, phone home-screen icon, icon in Google results |

**When something changes** (service times, address, pastor, ministries): update the page text, the `ld-site` block in `index.html` and `llms.txt` so they all say the same thing. After a big update, change the `<lastmod>` dates in `sitemap.xml`.

## Do these once (about 30 minutes in total)

1. **Google Search Console** (https://search.google.com/search-console)
   - Add property → Domain → `joinmtm.org`, and verify with the DNS record it gives you (at your domain provider).
   - Or choose "URL prefix", pick "HTML tag", and paste the code into `<meta name="google-site-verification" content="">` in `index.html`.
   - Then go to Sitemaps and submit `sitemap.xml`.
   - Use "URL inspection" on `https://joinmtm.org/` and click "Request indexing".
2. **Google Business Profile** (https://business.google.com). This matters most for "church near me" and "church in Port Harcourt" searches.
   - Category: *Church*. Name: *Manifestation Time Ministries*.
   - Address: #4 Hospital Road, UBA Building (Top Floor), Port Harcourt. Website: `https://joinmtm.org`.
   - Add the service hours (Sun 8:00 AM–12:00 PM, Wed 5:30–7:30 PM, Sat 7:00–9:30 AM), real photos of the church, and a phone number.
   - Ask members to leave Google reviews.
3. **Bing Webmaster Tools** (https://www.bing.com/webmasters): choose "Import from Google Search Console". Bing also feeds ChatGPT search and Copilot.
4. **Same details everywhere.** Use the exact same name, address and website link on Facebook, YouTube, Instagram and Selar. Add `https://joinmtm.org` to each profile's bio or "About" section.
5. **Check it works:**
   - Paste `https://joinmtm.org` into https://search.google.com/test/rich-results (it should find Church, FAQ and Event).
   - Paste it into https://developers.facebook.com/tools/debug/ to refresh the WhatsApp/Facebook preview.

## Keep it growing

- Post each new service or programme in the events list (`js/main.js`). It appears on the site and in Google's event data automatically.
- Upload sermons to YouTube with "Manifestation Time Ministries, Port Harcourt" in the title or description.
- Keep the photos in `assets/custom/` small (under about 300 KB each). Fast pages rank higher, especially on mobile data.
