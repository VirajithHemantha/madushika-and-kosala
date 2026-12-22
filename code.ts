/**
 * Madushika & Kosala — Wedding RSVP + Wishes → Google Sheets
 *
 * Spreadsheet:
 *   https://docs.google.com/spreadsheets/d/1BNM1WrJRs_mbjbG5sMaxeCL70eDBMWrCCRWQXU_v5uQ/edit
 *
 * Sheets "RSVP" and "Wishes" are created automatically, with styled headers,
 * the first time they are needed (or run setupSheets() once by hand).
 *
 * Deploy: Deploy > New deployment > Web app
 *         Execute as: Me   |   Who has access: Anyone
 * Then paste the Web App URL into src/config.ts (GOOGLE_SCRIPT_URL).
 */

var SPREADSHEET_ID = '1BNM1WrJRs_mbjbG5sMaxeCL70eDBMWrCCRWQXU_v5uQ';

var SHEETS = {
  RSVP: {
    name: 'RSVP',
    headers: ['Timestamp', 'Full Name', 'Number of Guests', 'Dietary Notes', 'Attendance', 'Invited As'],
    widths: [170, 220, 140, 300, 110, 220],
    fields: ['name', 'guests', 'dietary', 'attendance', 'invitedAs'],
    color: '#7a1f2b',
  },
  Wishes: {
    name: 'Wishes',
    headers: ['Timestamp', 'Guest Name', 'Message'],
    widths: [170, 220, 500],
    fields: ['name', 'message'],
    color: '#1f5c45',
  },
};

function getSpreadsheet_() {
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

/** Returns the sheet, creating it with formatted headers if it does not exist. */
function getOrCreateSheet_(config) {
  var ss = getSpreadsheet_();
  var sheet = ss.getSheetByName(config.name);

  if (!sheet) {
    sheet = ss.insertSheet(config.name);
  }

  // (Re)write headers if the first row is empty — also repairs a blank sheet created by hand
  if (sheet.getLastRow() === 0 || sheet.getRange(1, 1).getValue() === '') {
    var header = sheet.getRange(1, 1, 1, config.headers.length);
    header
      .setValues([config.headers])
      .setFontWeight('bold')
      .setFontColor('#ffffff')
      .setBackground(config.color)
      .setHorizontalAlignment('center')
      .setVerticalAlignment('middle');
    sheet.setFrozenRows(1);
    sheet.setRowHeight(1, 32);
    for (var i = 0; i < config.widths.length; i++) {
      sheet.setColumnWidth(i + 1, config.widths[i]);
    }
    sheet.getRange(2, 1, sheet.getMaxRows() - 1, 1).setNumberFormat('yyyy-mm-dd hh:mm:ss');
    sheet.getRange(2, 1, sheet.getMaxRows() - 1, config.headers.length).setWrap(true).setVerticalAlignment('top');
  }

  return sheet;
}

/** Prevents formula injection from user input (e.g. "=IMPORTXML(...)"). */
function clean_(value) {
  var s = value == null ? '' : String(value).trim();
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s.substring(0, 5000);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    return json_({ result: 'error', error: 'Server busy, please try again.' });
  }

  try {
    var params = (e && e.parameter) || {};
    var key = params.sheet === 'Wishes' ? 'Wishes' : params.sheet === 'RSVP' ? 'RSVP' : null;
    if (!key) {
      return json_({ result: 'error', error: 'Unknown sheet: ' + params.sheet });
    }

    var config = SHEETS[key];
    var sheet = getOrCreateSheet_(config);

    var row = [new Date()];
    for (var i = 0; i < config.fields.length; i++) {
      row.push(clean_(params[config.fields[i]]));
    }
    sheet.appendRow(row);

    return json_({ result: 'success', sheet: config.name, row: sheet.getLastRow() });
  } catch (error) {
    return json_({ result: 'error', error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

/** Visiting the Web App URL in a browser confirms the deployment works. */
function doGet() {
  return json_({ result: 'ok', message: 'Madushika & Kosala wedding script is running.' });
}

/** Optional: run once from the Apps Script editor to create both sheets right away. */
function setupSheets() {
  getOrCreateSheet_(SHEETS.RSVP);
  getOrCreateSheet_(SHEETS.Wishes);
}
