/**
 * NeuroHack 2027 — registration receiver
 *
 * Saves each registration from the website into a Google Sheet and
 * (optionally) emails the participant a confirmation.
 *
 * SETUP (about 5 minutes, done once, from the organisers' Google account):
 *  1. Create a new Google Sheet, e.g. "NeuroHack 2027 registrations".
 *  2. In the Sheet: Extensions → Apps Script. Delete the sample code and paste this whole file.
 *  3. Edit the settings below (ORGANISER_EMAIL, SEND_CONFIRMATION).
 *  4. Click Deploy → New deployment → type "Web app".
 *       Execute as:      Me
 *       Who has access:  Anyone
 *     Click Deploy and approve the permissions it asks for.
 *  5. Copy the Web app URL (ends in /exec) and paste it into index.html:
 *       const REG_ENDPOINT='https://script.google.com/macros/s/.../exec';
 *  6. Commit index.html to GitHub. Registrations now appear in the "Registrations" tab.
 *
 * If you change this script later, use Deploy → Manage deployments → Edit → Version: New version,
 * so the URL stays the same.
 */

// ---------- Settings ----------
const SHEET_NAME = 'Registrations';
const SEND_CONFIRMATION = true;            // email each participant a confirmation
const ORGANISER_EMAIL = 'abdulfol@cvut.cz';  // gets a notice for each registration; participants' replies go here
const EVENT_NAME = 'NeuroHack 2027';
// ------------------------------

const COLUMNS = ['Timestamp', 'Name', 'Email', 'Institution', 'Country', 'Career stage',
                 'Taking part', 'Challenge', 'Team', 'Message', 'Consent', 'Duplicate email'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const p = (e && e.parameter) || {};
    if (p.website) return json_({ ok: true });            // spam trap: real people leave this empty
    if (!p.email || !p.name || p.consent !== 'yes') return json_({ ok: false, error: 'missing fields' });

    const sheet = getSheet_();
    const email = clean_(p.email).toLowerCase();
    const existing = sheet.getLastRow() > 1
      ? sheet.getRange(2, 3, sheet.getLastRow() - 1, 1).getValues().flat().map(String).map(s => s.toLowerCase())
      : [];
    const duplicate = existing.indexOf(email) !== -1;

    sheet.appendRow([
      new Date(), clean_(p.name), email, clean_(p.affiliation), clean_(p.country), clean_(p.stage),
      clean_(p.mode), clean_(p.challenge), clean_(p.team), clean_(p.message), 'yes', duplicate ? 'yes' : ''
    ]);

    if (SEND_CONFIRMATION) sendConfirmation_(p, email, duplicate);
    if (ORGANISER_EMAIL) {
      MailApp.sendEmail(ORGANISER_EMAIL, EVENT_NAME + ': new registration',
        clean_(p.name) + ' (' + email + ')\n' + clean_(p.affiliation) + ', ' + clean_(p.country) +
        '\nChallenge: ' + clean_(p.challenge) + '\nTaking part: ' + clean_(p.mode));
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Lets you open the web-app URL in a browser to check it is live.
function doGet() {
  return json_({ ok: true, service: EVENT_NAME + ' registration' });
}

function sendConfirmation_(p, email, duplicate) {
  const first = clean_(p.name).split(' ')[0];
  const body =
    'Dear ' + first + ',\n\n' +
    (duplicate ? 'We have updated your registration' : 'Thank you for registering your interest') +
    ' in ' + EVENT_NAME + ', the International Open Neuroscience Hackathon at the Czech Technical University in Prague.\n\n' +
    'Challenge: ' + clean_(p.challenge) + '\n' +
    'Taking part: ' + clean_(p.mode) + '\n' +
    (p.team ? 'Team: ' + clean_(p.team) + '\n' : '') +
    '\nWe will send data access, starter materials and event details to this address before the event.\n\n' +
    'Best regards,\nThe ' + EVENT_NAME + ' organising team\n' +
    'Analysis and Interpretation of Biomedical Data (AiD) group\n' +
    'Department of Cybernetics, Faculty of Electrical Engineering\n' +
    'Czech Technical University in Prague';
  const msg = { to: email, subject: EVENT_NAME + ': registration received', body: body };
  if (ORGANISER_EMAIL) msg.replyTo = ORGANISER_EMAIL;
  MailApp.sendEmail(msg);
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold');
  }
  return sheet;
}

// Trims, limits length and stops text being read as a spreadsheet formula.
function clean_(v) {
  let s = String(v == null ? '' : v).trim().slice(0, 2000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
