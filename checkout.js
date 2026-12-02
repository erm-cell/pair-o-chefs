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


  /* ---------- Language (shared with the main page) ---------- */
  var T = {
    en: {
      back: "← Back to menu", empty_t: "Your cart is empty", empty_p: "Add a few dishes first, then come back to see your invoice.", empty_a: "Browse the menu",
      inv_date: "Date", deliver_to: "Deliver to", f_name: "Name *", f_phone: "Phone / WhatsApp *", f_addr: "Delivery address *",
      f_notes: "Notes (allergies, preferred time, landmarks)", only_note: "Delivery only. We do not take walk-in orders.",
      items: "Items", h_item: "Item", h_price: "Price", h_qty: "Qty", h_amt: "Amount",
      subtotal: "Subtotal", uniq: "Unique code", delivery: "Delivery fee", delivery_v: "Confirmed on WhatsApp", total: "Total to pay",
      uniq_note: "The unique code lets us match your payment to this invoice. Please pay the exact total.",
      place: "Place order & show payment", clear: "Clear cart", payment: "Payment", tab_bank: "Bank transfer",
      qris_missing: "QRIS image not added yet.<br>Save yours as <code>qris.png</code> in the repo.",
      st1: "Open any e-wallet or mobile banking app and choose <strong>Scan / QRIS</strong>.",
      st2: "Scan the code and enter exactly <strong class=\"payAmount\">Rp0</strong>.",
      st3: "Take a screenshot of the receipt.",
      st4: "Tap <strong>I've paid</strong> below and send the receipt on WhatsApp.",
      bank_note: "Transfer exactly <strong class=\"payAmount\">Rp0</strong>, then tap <strong>I've paid</strong> and send the receipt on WhatsApp.",
      pay_foot: "Your order is confirmed once we receive your payment receipt. We send your official receipt after payment is verified.",
      paid: "I've paid — send receipt on WhatsApp", paid_again: "Send receipt on WhatsApp again", cancel: "Cancel order",
      s_draft: "DRAFT", s_placed: "AWAITING PAYMENT", s_claimed: "PAYMENT SENT",
      t_name: "Please enter your name.", t_phone: "Please enter your phone number.", t_addr: "Please enter your delivery address.",
      c_clear: "Clear everything in your cart?", c_cancel: "Cancel this order? If you already paid, please message us on WhatsApp instead.",
      less: "Less", more: "More", remove: "Remove", locale: "en-GB"
    },
    id: {
      back: "← Kembali ke menu", empty_t: "Keranjang masih kosong", empty_p: "Tambahkan beberapa hidangan dulu, lalu kembali untuk melihat invoice Anda.", empty_a: "Lihat menu",
      inv_date: "Tanggal", deliver_to: "Dikirim ke", f_name: "Nama *", f_phone: "Telepon / WhatsApp *", f_addr: "Alamat pengantaran *",
      f_notes: "Catatan (alergi, jam yang diinginkan, patokan alamat)", only_note: "Hanya pesan antar. Kami tidak melayani pesanan di tempat.",
      items: "Pesanan", h_item: "Menu", h_price: "Harga", h_qty: "Jml", h_amt: "Jumlah",
      subtotal: "Subtotal", uniq: "Kode unik", delivery: "Ongkos kirim", delivery_v: "Dikonfirmasi lewat WhatsApp", total: "Total bayar",
      uniq_note: "Kode unik membantu kami mencocokkan pembayaran Anda dengan invoice ini. Mohon bayar sesuai total persis.",
      place: "Buat pesanan & tampilkan pembayaran", clear: "Kosongkan keranjang", payment: "Pembayaran", tab_bank: "Transfer bank",
      qris_missing: "Gambar QRIS belum ditambahkan.<br>Simpan sebagai <code>qris.png</code> di repo.",
      st1: "Buka e-wallet atau aplikasi mobile banking, lalu pilih <strong>Scan / QRIS</strong>.",
      st2: "Scan kode ini dan masukkan nominal persis <strong class=\"payAmount\">Rp0</strong>.",
      st3: "Screenshot bukti pembayaran.",
      st4: "Tekan <strong>Saya sudah bayar</strong> di bawah dan kirim bukti bayar lewat WhatsApp.",
      bank_note: "Transfer nominal persis <strong class=\"payAmount\">Rp0</strong>, lalu tekan <strong>Saya sudah bayar</strong> dan kirim bukti bayar lewat WhatsApp.",
      pay_foot: "Pesanan Anda dikonfirmasi setelah kami menerima bukti pembayaran. Struk resmi kami kirim setelah pembayaran diverifikasi.",
      paid: "Saya sudah bayar — kirim bukti lewat WhatsApp", paid_again: "Kirim bukti lewat WhatsApp lagi", cancel: "Batalkan pesanan",
      s_draft: "DRAFT", s_placed: "MENUNGGU PEMBAYARAN", s_claimed: "BUKTI DIKIRIM",
      t_name: "Mohon isi nama Anda.", t_phone: "Mohon isi nomor telepon Anda.", t_addr: "Mohon isi alamat pengantaran.",
      c_clear: "Kosongkan semua isi keranjang?", c_cancel: "Batalkan pesanan ini? Jika sudah membayar, mohon hubungi kami lewat WhatsApp.",
      less: "Kurangi", more: "Tambah", remove: "Hapus", locale: "id-ID"
    }
  };
  var lang = "en";
  var savedLang = store("poc-lang");
  if (savedLang && T[savedLang]) lang = savedLang;
  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }

  function applyStatic() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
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
  
  function render() {
    applyStatic();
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
          (lock ? "" : '<button type="button" class="qbtn" data-dec="' + i + '" aria-label="' + t("less") + ' ' + esc(l.name) + '">−</button>') +
          "<b>" + l.qty + "</b>" +
          (lock ? "" : '<button type="button" class="qbtn" data-inc="' + i + '" aria-label="' + t("more") + ' ' + esc(l.name) + '">+</button>') +
        "</span>" +
        '<span class="r amt" role="cell">' + rp(l.price * l.qty) + "</span>" +
        (lock ? "<span></span>" : '<button type="button" class="rm" data-rm="' + i + '" aria-label="' + t("remove") + ' ' + esc(l.name) + '">✕</button>') +
        "</div>";
    }).join("");

    $("#subtotal").textContent = rp(subtotal());
    $("#uniq").textContent = rp(inv.code);
    $("#total").textContent = rp(total());
    $$(".payAmount").forEach(function (el) { el.textContent = rp(total()); });

    $("#invNo").textContent = inv.no;
    $("#invDate").textContent = new Date(inv.date).toLocaleDateString(t("locale"), { day: "2-digit", month: "short", year: "numeric" });
    var badge = $("#invStatus");
    badge.textContent = t("s_" + inv.stage);
    badge.className = "badge" + (inv.stage !== "draft" ? " badge--wait" : "");

    $("#placeSec").hidden = lock;
    $("#paySec").hidden = !lock;
    $$("#custForm input, #custForm textarea").forEach(function (el) { el.disabled = lock; });
    $("#paidBtn").textContent = inv.stage === "claimed" ? t("paid_again") : t("paid");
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

  document.addEventListener("click", function (e) {
    var b = e.target.closest(".lang button");
    if (!b) return;
    lang = b.dataset.lang; store("poc-lang", lang); render();
  });

  /* ---------- Actions ---------- */
  function validate() {
    var c = customer(), f = form.elements;
    if (!c.name) { toast(t("t_name")); f.name.focus(); return false; }
    if (!c.phone) { toast(t("t_phone")); f.phone.focus(); return false; }
    if (!c.address) { toast(t("t_addr")); f.address.focus(); return false; }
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
    // The shop owner reads this, so it is always in Indonesian.
    var msg = "Halo " + (CFG.storeName || "Pair O' Chefs") + ", saya sudah membayar invoice " + inv.no + ".\n\n" +
      lines.map(function (l) { return "- " + l.qty + "x " + l.name + " (" + rp(l.price * l.qty) + ")"; }).join("\n") +
      "\nSubtotal: " + rp(subtotal()) + "\nKode unik: " + rp(inv.code) + "\nTotal dibayar: " + rp(total()) + "\n\n" +
      "Nama: " + c.name + "\nTelepon: " + c.phone + "\nAlamat: " + c.address +
      (c.notes ? "\nCatatan: " + c.notes : "") +
      "\n\nBukti pembayaran saya lampirkan di chat ini.";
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
    if (!confirm(t("c_clear"))) return;
    reset();
  });
  $("#cancelBtn").addEventListener("click", function () {
    if (!confirm(t("c_cancel"))) return;
    reset("CANCELLED");
  });

  render();
})();
