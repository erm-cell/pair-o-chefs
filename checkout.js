(function () {
  "use strict";

  var CFG = window.POC_CONFIG || {};
  var WHATSAPP = CFG.whatsapp || "6281200000000";

  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  }
  function rp(n) { return "Rp" + n.toLocaleString("id-ID"); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function toast(msg) {
    var el = $("#toast"); el.textContent = msg; el.classList.add("is-on");
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove("is-on"); }, 2400);
  }

  /* ---------- State ---------- */
  var lines = [];
  try { lines = JSON.parse(store("poc-cart-lines") || "[]") || []; } catch (e) { lines = []; }

  // stage: draft -> placed -> claimed
  var inv;
  function newInvoice() {
    var d = new Date();
    var ymd = String(d.getFullYear()).slice(2) + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2);
    inv = {
      no: "POC-" + ymd + "-" + Math.floor(1000 + Math.random() * 9000),
      date: d.toISOString(),
      code: Math.floor(1 + Math.random() * 999), // unique code added to the total
      stage: "draft",
      sig: ""
    };
    store("poc-invoice", JSON.stringify(inv));
  }
  function saveInv() { store("poc-invoice", JSON.stringify(inv)); }
  function sig() { return JSON.stringify(lines.map(function (l) { return [l.id, l.qty]; })); }

  try { inv = JSON.parse(store("poc-invoice") || "null"); } catch (e) { inv = null; }
  if (!inv || !inv.stage || !inv.code) newInvoice();
  // cart changed after the order was placed -> this is a new order
  if (inv.stage !== "draft" && lines.length && inv.sig !== sig()) newInvoice();

  function persistCart() {
    var map = {};
    lines.forEach(function (l) { map[l.id] = l.qty; });
    store("poc-cart", JSON.stringify(map));
    store("poc-cart-lines", JSON.stringify(lines));
  }
  function subtotal() { return lines.reduce(function (n, l) { return n + l.price * l.qty; }, 0); }
  function total() { return subtotal() + inv.code; }
  function locked() { return inv.stage !== "draft"; }

  /* ---------- Order log (Google Sheet via Apps Script) ---------- */
  function customer() {
    var f = $("#custForm").elements;
    return { name: f.name.value.trim(), phone: f.phone.value.trim(), address: f.address.value.trim(), notes: f.notes.value.trim() };
  }
  function log(status) {
    if (!CFG.orderLogUrl) return;
    var c = customer();
    var payload = {
      token: CFG.orderLogToken || "",
      invoice: inv.no, status: status, date: inv.date,
      name: c.name, phone: c.phone, address: c.address, notes: c.notes,
      items: lines.map(function (l) { return l.qty + "x " + l.name; }).join("; "),
      subtotal: subtotal(), code: inv.code, total: total()
    };
    try {
      fetch(CFG.orderLogUrl, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) }).catch(function () {});
    } catch (e) {}
  }

  /* ---------- Render ---------- */
  var LABEL = { draft: "DRAFT", placed: "AWAITING PAYMENT", claimed: "PAYMENT SENT" };

  function render() {
    var has = lines.length > 0;
    $("#empty").hidden = has;
    $("#invoice").hidden = !has;
    if (!has) return;

    var lock = locked();
    $("#rows").innerHTML = lines.map(function (l, i) {
      return '<div class="inv-row" role="row">' +
        '<span class="nm" role="cell">' + esc(l.name) + "</span>" +
        '<span class="r" role="cell">' + rp(l.price) + "</span>" +
        '<span class="c qty" role="cell">' +
          (lock ? "" : '<button type="button" class="qbtn" data-dec="' + i + '" aria-label="Less ' + esc(l.name) + '">−</button>') +
          "<b>" + l.qty + "</b>" +
          (lock ? "" : '<button type="button" class="qbtn" data-inc="' + i + '" aria-label="More ' + esc(l.name) + '">+</button>') +
        "</span>" +
        '<span class="r amt" role="cell">' + rp(l.price * l.qty) + "</span>" +
        (lock ? "<span></span>" : '<button type="button" class="rm" data-rm="' + i + '" aria-label="Remove ' + esc(l.name) + '">✕</button>') +
        "</div>";
    }).join("");

    $("#subtotal").textContent = rp(subtotal());
    $("#uniq").textContent = rp(inv.code);
    $("#total").textContent = rp(total());
    $$(".payAmount").forEach(function (el) { el.textContent = rp(total()); });

    $("#invNo").textContent = inv.no;
    $("#invDate").textContent = new Date(inv.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    var badge = $("#invStatus");
    badge.textContent = LABEL[inv.stage];
    badge.className = "badge" + (inv.stage !== "draft" ? " badge--wait" : "");

    $("#placeSec").hidden = lock;
    $("#paySec").hidden = !lock;
    $$("#custForm input, #custForm textarea").forEach(function (el) { el.disabled = lock; });
    $("#paidBtn").textContent = inv.stage === "claimed" ? "Send receipt on WhatsApp again" : "I've paid — send receipt on WhatsApp";
  }

  $("#storeName").textContent = CFG.storeName || "Pair O' Chefs";
  $("#storeAddr").textContent = CFG.storeAddress || "";
  $("#storeMail").textContent = CFG.storeEmail || "";

  /* Customer form is remembered */
  var form = $("#custForm");
  try {
    var saved = JSON.parse(store("poc-customer") || "{}");
    Object.keys(saved).forEach(function (k) { if (form.elements[k]) form.elements[k].value = saved[k]; });
  } catch (e) {}
  form.addEventListener("input", function () { store("poc-customer", JSON.stringify(customer())); });

  /* Quantity buttons (only while draft) */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b || locked()) return;
    if (b.dataset.inc !== undefined) { lines[+b.dataset.inc].qty++; }
    else if (b.dataset.dec !== undefined) { var i = +b.dataset.dec; if (lines[i].qty > 1) lines[i].qty--; else lines.splice(i, 1); }
    else if (b.dataset.rm !== undefined) { lines.splice(+b.dataset.rm, 1); }
    else return;
    persistCart(); render();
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

  /* ---------- Actions ---------- */
  function validate() {
    var c = customer(), f = form.elements;
    if (!c.name) { toast("Please enter your name."); f.name.focus(); return false; }
    if (!c.phone) { toast("Please enter your phone number."); f.phone.focus(); return false; }
    if (!c.address) { toast("Please enter your delivery address."); f.address.focus(); return false; }
    return true;
  }

  $("#placeBtn").addEventListener("click", function () {
    if (!validate()) return;
    inv.stage = "placed"; inv.sig = sig(); saveInv();
    log("PENDING");
    render();
    $("#paySec").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("#paidBtn").addEventListener("click", function () {
    var c = customer();
    var msg = "Hi " + (CFG.storeName || "Pair O' Chefs") + ", I have paid for invoice " + inv.no + ".\n\n" +
      lines.map(function (l) { return "- " + l.qty + "x " + l.name + " (" + rp(l.price * l.qty) + ")"; }).join("\n") +
      "\nSubtotal: " + rp(subtotal()) + "\nUnique code: " + rp(inv.code) + "\nTotal paid: " + rp(total()) + "\n\n" +
      "Name: " + c.name + "\nPhone: " + c.phone + "\nDeliver to: " + c.address +
      (c.notes ? "\nNotes: " + c.notes : "") +
      "\n\nI will attach the payment receipt here.";
    inv.stage = "claimed"; saveInv();
    log("PAID_CLAIMED");
    render();
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  function reset(status) {
    if (status) log(status);
    lines = []; persistCart(); newInvoice(); render();
  }
  $("#clearBtn").addEventListener("click", function () {
    if (!confirm("Clear everything in your cart?")) return;
    reset();
  });
  $("#cancelBtn").addEventListener("click", function () {
    if (!confirm("Cancel this order? If you already paid, please message us on WhatsApp instead.")) return;
    reset("CANCELLED");
  });

  render();
})();
