(function () {
  "use strict";

  var CFG = window.POC_CONFIG || {};
  var WHATSAPP = CFG.whatsapp || "6281200000000";

  function $(s) { return document.querySelector(s); }
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  }
  function rp(n) { return "Rp" + n.toLocaleString("id-ID"); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function toast(msg) {
    var el = $("#toast"); el.textContent = msg; el.classList.add("is-on");
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove("is-on"); }, 2200);
  }

  var lines = [];
  try { lines = JSON.parse(store("poc-cart-lines") || "[]") || []; } catch (e) { lines = []; }

  /* Invoice number and date stay the same on refresh */
  var inv;
  try { inv = JSON.parse(store("poc-invoice") || "null"); } catch (e) { inv = null; }
  if (!inv) {
    var d = new Date();
    var ymd = String(d.getFullYear()).slice(2) + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2);
    inv = { no: "POC-" + ymd + "-" + Math.floor(1000 + Math.random() * 9000), date: d.toISOString(), status: "UNPAID" };
    store("poc-invoice", JSON.stringify(inv));
  }

  function persist() {
    var map = {};
    lines.forEach(function (l) { map[l.id] = l.qty; });
    store("poc-cart", JSON.stringify(map));
    store("poc-cart-lines", JSON.stringify(lines));
  }
  function subtotal() { return lines.reduce(function (n, l) { return n + l.price * l.qty; }, 0); }

  function render() {
    var has = lines.length > 0;
    $("#empty").hidden = has;
    $("#invoice").hidden = !has;
    if (!has) return;

    $("#rows").innerHTML = lines.map(function (l, i) {
      return '<div class="inv-row" role="row">' +
        '<span class="nm" role="cell">' + esc(l.name) + "</span>" +
        '<span class="r" role="cell" data-label="Price">' + rp(l.price) + "</span>" +
        '<span class="c qty no-print-ctrl" role="cell">' +
          '<button type="button" class="qbtn no-print" data-dec="' + i + '" aria-label="Less ' + esc(l.name) + '">−</button>' +
          '<b>' + l.qty + "</b>" +
          '<button type="button" class="qbtn no-print" data-inc="' + i + '" aria-label="More ' + esc(l.name) + '">+</button>' +
        "</span>" +
        '<span class="r amt" role="cell">' + rp(l.price * l.qty) + "</span>" +
        '<button type="button" class="rm no-print" data-rm="' + i + '" aria-label="Remove ' + esc(l.name) + '">✕</button>' +
        "</div>";
    }).join("");

    var total = rp(subtotal());
    $("#subtotal").textContent = total;
    $("#total").textContent = total;
    $("#payAmount").textContent = total;
    $("#payAmount2").textContent = total;
  }

  /* Header details */
  $("#storeName").textContent = CFG.storeName || "Pair O' Chefs";
  $("#storeAddr").textContent = CFG.storeAddress || "";
  $("#storeMail").textContent = CFG.storeEmail || "";
  $("#invNo").textContent = inv.no;
  $("#invDate").textContent = new Date(inv.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  function setStatus() {
    var el = $("#invStatus");
    el.textContent = inv.status;
    el.className = "badge" + (inv.status !== "UNPAID" ? " badge--wait" : "");
  }
  setStatus();

  /* Customer form is remembered */
  var form = $("#custForm");
  try {
    var c = JSON.parse(store("poc-customer") || "{}");
    Object.keys(c).forEach(function (k) { if (form.elements[k]) form.elements[k].value = c[k]; });
  } catch (e) {}
  function toggleAddr() { $("#addrRow").hidden = form.elements.type.value !== "delivery"; }
  toggleAddr();
  form.addEventListener("input", function () {
    var o = {}; ["name", "phone", "type", "address", "notes"].forEach(function (k) { o[k] = form.elements[k].value; });
    store("poc-customer", JSON.stringify(o));
  });
  form.elements.type.addEventListener("change", toggleAddr);

  /* Quantity buttons */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.inc !== undefined) { lines[+b.dataset.inc].qty++; }
    else if (b.dataset.dec !== undefined) { var i = +b.dataset.dec; if (lines[i].qty > 1) lines[i].qty--; else lines.splice(i, 1); }
    else if (b.dataset.rm !== undefined) { lines.splice(+b.dataset.rm, 1); }
    else return;
    persist(); render();
  });

  /* Payment tabs */
  function tab(which) {
    var q = which === "qris";
    $("#payQris").hidden = !q; $("#payBank").hidden = q;
    $("#tabQris").setAttribute("aria-pressed", String(q));
    $("#tabBank").setAttribute("aria-pressed", String(!q));
  }
  $("#tabQris").addEventListener("click", function () { tab("qris"); });
  $("#tabBank").addEventListener("click", function () { tab("bank"); });

  var img = $("#qrisImg");
  img.addEventListener("error", function () { img.hidden = true; $("#qrisMissing").hidden = false; });
  img.src = CFG.qrisImage || "qris.png";

  $("#bankList").innerHTML = (CFG.banks || []).map(function (b) {
    return '<div class="bank"><strong>' + esc(b.bank) + "</strong><span>" + esc(b.number) + "</span><span>a/n " + esc(b.name) + "</span></div>";
  }).join("");

  /* Actions */
  $("#printBtn").addEventListener("click", function () { window.print(); });
  $("#clearBtn").addEventListener("click", function () {
    if (!confirm("Clear everything in your cart?")) return;
    lines = []; persist(); store("poc-invoice", ""); render();
  });

  $("#paidBtn").addEventListener("click", function () {
    var f = form.elements;
    if (!f.name.value.trim() || !f.phone.value.trim()) { toast("Please fill in your name and phone."); (f.name.value.trim() ? f.phone : f.name).focus(); return; }
    if (f.type.value === "delivery" && !f.address.value.trim()) { toast("Please add your delivery address."); f.address.focus(); return; }

    var msg = "Hi " + (CFG.storeName || "Pair O' Chefs") + ", I have paid for invoice " + inv.no + ".\n\n" +
      lines.map(function (l) { return "- " + l.qty + "x " + l.name + " (" + rp(l.price * l.qty) + ")"; }).join("\n") +
      "\nTotal: " + rp(subtotal()) + "\n\n" +
      "Name: " + f.name.value.trim() + "\nPhone: " + f.phone.value.trim() + "\n" +
      (f.type.value === "delivery" ? "Delivery to: " + f.address.value.trim() : "Pickup at branch") +
      (f.notes.value.trim() ? "\nNotes: " + f.notes.value.trim() : "") +
      "\n\nI will attach the payment receipt here.";

    inv.status = "AWAITING CONFIRMATION"; store("poc-invoice", JSON.stringify(inv)); setStatus();
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  render();
})();
