/**
 * SETUP
 * 1. Open your Google Sheet → copy ID from the URL:
 *    https://docs.google.com/spreadsheets/d/ THIS_PART_IS_THE_ID /edit
 * 2. Paste it into SPREADSHEET_ID below
 * 3. Extensions → Apps Script → paste this whole file → Save
 * 4. Run testWrite once in the editor (Run ▶) and approve permissions
 * 5. Deploy → Manage deployments → Edit → Version: New version
 *    OR Deploy → New deployment → Web app
 *      Execute as: Me
 *      Who has access: Anyone
 * 6. Copy the /exec URL into .env as VITE_GOOGLE_SCRIPT_URL, restart npm run dev
 */

// ←←← PUT YOUR SHEET ID HERE (required)
const SPREADSHEET_ID = 'PASTE_YOUR_SPREADSHEET_ID_HERE'

const SHEET_NAME = 'Submissions'

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error('No post body received')
    }

    const data = JSON.parse(e.postData.contents)
    const sheet = getOrCreateSheet_()

    sheet.appendRow([
      new Date().toISOString(),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.firstYear || '',
      data.status || '',
      data.maritalStatus || '',
      data.coupleReturn || '',
      data.childCare || '',
      data.tuition || '',
      data.medicalExpenses || '',
      data.investmentIncome || '',
      data.rrspFhsa || '',
      data.charitableDonations || '',
      data.disabilities || '',
      data.notes || '',
    ])

    return json_({ result: 'success' })
  } catch (err) {
    return json_({ result: 'error', message: String(err) })
  }
}

function doGet() {
  try {
    // Proves the script can open the sheet
    const ss = openSpreadsheet_()
    return json_({
      result: 'ok',
      message: 'Maple Trust intake endpoint is live',
      spreadsheet: ss.getName(),
      spreadsheetId: ss.getId(),
    })
  } catch (err) {
    return json_({ result: 'error', message: String(err) })
  }
}

/** Run this once from the Apps Script editor to verify write access */
function testWrite() {
  const sheet = getOrCreateSheet_()
  sheet.appendRow([
    new Date().toISOString(),
    'TEST',
    'test@example.com',
    '',
    'Yes',
    'Employed',
    'Single',
    'N/A',
    'No',
    'No',
    'No',
    'No',
    'No',
    'No',
    'No',
    'testWrite from Apps Script editor',
  ])
}

function openSpreadsheet_() {
  if (!SPREADSHEET_ID || SPREADSHEET_ID.indexOf('PASTE_') === 0) {
    throw new Error('Set SPREADSHEET_ID in Code.gs to your Google Sheet ID')
  }
  return SpreadsheetApp.openById(SPREADSHEET_ID)
}

function getOrCreateSheet_() {
  const ss = openSpreadsheet_()
  let sheet = ss.getSheetByName(SHEET_NAME)
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME)
    sheet.appendRow([
      'Timestamp',
      'Name',
      'Email',
      'Phone',
      'First Year Filing',
      'Employment Status',
      'Marital Status',
      'Couple Return',
      'Child Care',
      'Tuition',
      'Medical Expenses',
      'Investment Income',
      'RRSP / FHSA',
      'Charitable Donations',
      'Disabilities',
      'Notes',
    ])
    sheet.setFrozenRows(1)
  }
  return sheet
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON)
}
