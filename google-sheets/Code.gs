/**
 * Manifestation Time Ministries: website forms -> Google Sheet
 * -------------------------------------------------------------
 * Paste this whole file into Extensions > Apps Script of your Google Sheet,
 * then follow google-sheets/SETUP.md (Deploy > New deployment > Web app).
 *
 * Every form gets its own tab. Columns are created automatically from the
 * form's field names, so adding a field to the website adds a column here.
 */

const SETTINGS = {
  // Optional: email address(es) to notify for each new submission, comma-separated.
  // Leave "" for no emails. Example: "office@joinmtm.org, pastor@example.com"
  NOTIFY_EMAIL: "",
  // Which forms send an email (only used when NOTIFY_EMAIL is set)
  NOTIFY_FORMS: ["followership", "first-timer", "membership", "prayer-request", "counselling", "join-ministry", "contact", "visit"],
  TIMEZONE: "Africa/Lagos",
};

// Website form -> tab name
const TABS = {
  "followership": "Followership",
  "first-timer": "First Timers",
  "membership": "Membership",
  "prayer-request": "Prayer Requests",
  "counselling": "Counselling",
  "join-ministry": "Join a Ministry",
  "visit": "Plan a Visit",
  "contact": "Contact Messages",
  "newsletter": "Newsletter",
};

const FIXED = ["Submitted at", "Status"]; // first two columns on every tab

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000); // one write at a time, so rows never overwrite each other
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (body.website) return reply({ ok: true }); // spam trap filled in: ignore quietly

    const formId = String(body.form || "").slice(0, 40);
    const tabName = TABS[formId] || "Other forms";
    const fields = (Array.isArray(body.fields) ? body.fields : [])
      .filter((f) => Array.isArray(f) && f.length === 2 && String(f[0]).trim())
      .map(([k, v]) => [String(k).trim().slice(0, 80), clean(v)]);
    if (!fields.length) return reply({ ok: false, error: "No fields received" });

    const sheet = getTab(tabName);
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
    if (tabName === "Other forms" && headers.indexOf("Form") === -1) fields.unshift(["Form", formId]);
    fields.forEach(([k]) => {
      if (headers.indexOf(k) === -1) {
        headers.push(k);
        sheet.getRange(1, headers.length).setValue(k).setFontWeight("bold");
      }
    });
    const values = Object.fromEntries(fields);
    const row = headers.map((h) => (h === "Submitted at" ? new Date() : h === "Status" ? "New" : values[h] ?? ""));
    sheet.appendRow(row);
    sheet.getRange(sheet.getLastRow(), 1).setNumberFormat("dd mmm yyyy, h:mm am/pm");

    notify(formId, tabName, fields);
    return reply({ ok: true, tab: tabName });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// Opening the web-app address in a browser shows this, so you can check it is live.
function doGet() {
  return reply({ ok: true, message: "Manifestation Time Ministries forms endpoint is running." });
}

// Optional: run once from the editor to create every tab in advance.
function setup() {
  Object.values(TABS).forEach(getTab);
  SpreadsheetApp.getActiveSpreadsheet().setSpreadsheetTimeZone(SETTINGS.TIMEZONE);
}

function getTab(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, FIXED.length).setValues([FIXED]).setFontWeight("bold");
    sh.setFrozenRows(1);
    sh.setColumnWidth(1, 170);
    // Status dropdown for the follow-up team
    const rule = SpreadsheetApp.newDataValidation()
      .requireValueInList(["New", "Contacted", "Followed up", "Done"], true)
      .setAllowInvalid(true).build();
    sh.getRange("B2:B").setDataValidation(rule);
  }
  return sh;
}

// Text as it was typed. A leading = + - @ is kept as text, so "+234 803…" stays a phone
// number and nothing typed into a form can run as a spreadsheet formula.
function clean(v) {
  if (Array.isArray(v)) v = v.join(", ");
  let s = String(v == null ? "" : v).slice(0, 5000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function notify(formId, tabName, fields) {
  if (!SETTINGS.NOTIFY_EMAIL || SETTINGS.NOTIFY_FORMS.indexOf(formId) === -1) return;
  try {
    const url = SpreadsheetApp.getActiveSpreadsheet().getUrl();
    const lines = fields.map(([k, v]) => k + ": " + String(v).replace(/^'/, "")).join("\n");
    MailApp.sendEmail({
      to: SETTINGS.NOTIFY_EMAIL,
      subject: "New " + tabName + " submission – Manifestation Time Ministries",
      body: lines + "\n\nOpen the sheet: " + url,
    });
  } catch (err) {
    console.warn("Email not sent: " + err);
  }
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
