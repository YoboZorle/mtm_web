# Website forms → Google Sheet (about 10 minutes)

Every form on the website (Followership Form, Prayer Request, Counselling, Join a Ministry, Plan a Visit, Contact) will save into one Google Sheet. Each form gets its own tab.

## 1. Create the sheet

1. Sign in to the church's Google account (use the church account rather than a personal one, so access isn't lost if someone leaves).
2. Go to https://sheets.new and name the sheet **MTM Website Forms**.

## 2. Add the script

1. In the sheet, open **Extensions → Apps Script**.
2. Delete everything in `Code.gs` and paste in the whole of `google-sheets/Code.gs` from this project.
3. *Optional:* to get an email for each new submission, put your address in `NOTIFY_EMAIL` near the top, e.g. `NOTIFY_EMAIL: "office@joinmtm.org",`.
4. Click **Save** (the disk icon).
5. *Optional:* choose `setup` in the function dropdown and click **Run** to create all the tabs straight away. Otherwise they appear on the first submission.

## 3. Publish it as a web app

1. Click **Deploy → New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Set **Execute as:** *Me*, and **Who has access:** *Anyone*.
   - "Anyone" only lets people *send* forms. Nobody can read the sheet unless you share it with them.
4. Click **Deploy**, then **Authorize access**. Choose the church account.
   - If Google shows "Google hasn't verified this app": click **Advanced → Go to (project name)**, then **Allow**. This is normal for your own script.
5. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/AKfy…/exec`.

## 4. Connect the website

1. Open `js/main.js`.
2. Near the top, paste the URL into `formEndpoint`:
   ```js
   formEndpoint: "https://script.google.com/macros/s/AKfy…/exec",
   ```
3. Push to GitHub as usual.
4. Test it: submit the First Timer form on the live site. A new row should appear in the **First Timers** tab within a few seconds.

To check that the script is live, open the Web app URL in a browser. It should say *"Manifestation Time Ministries forms endpoint is running."*

## What you get in the sheet

| Tab | From |
|---|---|
| Followership | /connect/followership (the old first-timer and membership links open it too) |
| Prayer Requests | /connect/prayer |
| Counselling | /connect/counselling |
| Join a Ministry | /connect/join and the ministry buttons |
| Plan a Visit | Services page |
| Contact Messages | Contact page |

- **Submitted at:** date and time in Lagos time.
- **Status:** starts as *New*. Use the dropdown (Contacted / Followed up / Done) to track follow-up.
- **The other columns** come from the form labels. If a field is added to the website later, its column is added automatically.

## Good to know

- **Privacy:** prayer and counselling requests are personal.
  - Share the sheet only with the pastoral and follow-up team (Share button → add their emails as *Editor* or *Viewer*).
  - Never set the sheet to "Anyone with the link".
- **If you change the script later:** go to Deploy → **Manage deployments** → pencil icon → *Version: New version* → Deploy. Doing it this way keeps the same URL, so the website keeps working. A *New deployment* gives a new URL, which you would then have to paste into `js/main.js` again.
- **Spam:** a hidden field catches most bots. Their submissions are dropped and never reach the sheet.
- **Limits:** a free Google account handles thousands of submissions a day, far more than a church site needs.
