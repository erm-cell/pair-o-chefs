/**
 * Pair O' Chefs order log. Paste this into Google Apps Script (see README).
 * Every order from the website becomes ONE row in the "Orders" sheet.
 * The row updates as the order moves: PENDING -> PAID_CLAIMED (or CANCELLED).
 */

// Must match orderLogToken in config.js. Change both to the same random word.
var TOKEN = "CHANGE_ME";

// Optional: get an email when a customer says they paid. Leave "" to skip.
var NOTIFY_EMAIL = "";

var HEADERS = ["Updated", "Invoice", "Status", "Name", "Phone", "Address", "Items",
               "Subtotal", "Unique code", "Total", "Notes", "Order date", "Flag"];
var ACTIVE = ["PENDING", "PAID_CLAIMED"];

function doPost(e) {
  var d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out("bad request"); }
  if (d.token !== TOKEN) return out("forbidden");

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName("Orders") || ss.insertSheet("Orders");
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var vals = sh.getDataRange().getValues();
    var row = -1, flag = "";
    for (var i = 1; i < vals.length; i++) {
      if (vals[i][1] === d.invoice) { row = i + 1; break; }
    }
    // Same total as another open order? Warn, so you check the receipt carefully.
    if (ACTIVE.indexOf(d.status) > -1) {
      for (var j = 1; j < vals.length; j++) {
        if (vals[j][1] !== d.invoice && Number(vals[j][9]) === Number(d.total) && ACTIVE.indexOf(vals[j][2]) > -1) {
          flag = "SAME AMOUNT AS " + vals[j][1];
          break;
        }
      }
    }
    var data = [new Date(), safe(d.invoice), safe(d.status), safe(d.name), "'" + safe(d.phone), safe(d.address),
                safe(d.items), Number(d.subtotal) || 0, Number(d.code) || 0, Number(d.total) || 0,
                safe(d.notes), safe(d.date), flag];
    if (row > 0) sh.getRange(row, 1, 1, data.length).setValues([data]);
    else sh.appendRow(data);
  } finally {
    lock.release();
  }

  if (NOTIFY_EMAIL && d.status === "PAID_CLAIMED") {
    MailApp.sendEmail(NOTIFY_EMAIL, "Payment claimed: " + d.invoice,
      d.name + " (" + d.phone + ") says they paid Rp" + d.total + ".\n" + d.items + "\nDeliver to: " + d.address);
  }
  return out("ok");
}

function doGet() { return out("Pair O' Chefs order log is running."); }

// Stops values that start with = + - @ from running as spreadsheet formulas.
function safe(v) {
  v = String(v == null ? "" : v);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
function out(t) { return ContentService.createTextOutput(t); }
