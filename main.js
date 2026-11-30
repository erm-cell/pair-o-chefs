(function () {
  "use strict";

  /* ---------- CONFIG: edit these ---------- */
  var WHATSAPP = (window.POC_CONFIG || {}).whatsapp || "6281200000000"; // set in config.js

  // Sample dishes. Put a photo path in `image` (e.g. "img/snapper.jpg") to replace the placeholder.
  var DISHES = [
    { id: 1, cat: "seafood", name: "Grilled Snapper", desc: "Whole snapper, lemon butter, charred greens.", price: 98000, image: "" },
    { id: 2, cat: "seafood", name: "Garlic Butter Prawns", desc: "Tiger prawns, garlic, parsley, toasted bread.", price: 89000, image: "" },
    { id: 3, cat: "seafood", name: "Salt & Pepper Squid", desc: "Crisp squid, chili, spring onion, lime.", price: 64000, image: "" },
    { id: 4, cat: "mains", name: "Crab Linguine", desc: "Fresh crab, tomato, chili, white wine.", price: 92000, image: "" },
    { id: 5, cat: "mains", name: "Seafood Fried Rice", desc: "Wok-fired rice with prawns, squid and egg.", price: 58000, image: "" },
    { id: 6, cat: "sides", name: "Fish & Chips", desc: "Beer-battered fish, thick chips, tartar.", price: 72000, image: "" },
    { id: 7, cat: "dessert", name: "Vanilla Panna Cotta", desc: "Silky vanilla cream, seasonal fruit.", price: 38000, image: "" },
    { id: 8, cat: "preorder", name: "Seafood Party Tray", desc: "Serves 8. Order 2 days ahead.", price: 650000, image: "", tag: "Pre-order" }
  ];

  /* ---------- i18n ---------- */
  var T = {
    en: {
      hotline: "Hotline", nav_home: "Home", nav_menu: "Menu ▾", nav_menu_plain: "Menu", nav_how: "How to order", nav_promo: "Promotion", nav_loc: "Locations", nav_contact: "Contact",
      cat_all: "All dishes", cat_seafood: "Seafood", cat_mains: "Rice & Pasta", cat_sides: "Starters & Sides", cat_dessert: "Dessert", cat_preorder: "Pre-order",
      hero_eyebrow: "Seafood kitchen & catering", hero_title: "Two chefs. One table.",
      hero_lead: "Pair O' Chefs cooks fresh seafood and honest comfort dishes, cooked to order and delivered to your door.",
      hero_cta1: "Order now", hero_cta2: "Book catering",
      off1_eyebrow: "Delivery", off1_title: "Pair O' Chefs Kitchen", off1_text: "High-quality food made by the hands of our experienced chefs, from grilled catch of the day to slow-cooked classics. Delivery only, no walk-in orders.", off1_cta: "Delivery areas",
      off2_eyebrow: "Catering", off2_title: "Pair O' Chefs Catering", off2_text: "Office lunches, birthdays, weddings and festive seasons. Tell us your headcount and budget and we build the menu with you.", off2_cta: "Ask for a quote",
      menu_eyebrow: "Our menu", menu_title: "Pick your plate", menu_note: "Sample dishes and prices. Replace them in main.js with your real menu.",
      band: "There's nothing better than a good meal shared with good company.",
      how_eyebrow: "Simple", how_title: "How to order",
      s1_t: "Choose", s1_p: "Pick your dishes from the menu and add them to your cart.",
      s2_t: "Confirm", s2_p: "Place your order, pay by QRIS or transfer, and send us the receipt on WhatsApp. We confirm the time and delivery fee.",
      s3_t: "Enjoy", s3_p: "We deliver it fresh to your door.",
      promo_eyebrow: "Promotion", promo_title: "Share a pair, save a little", promo_text: "Order any two main dishes together and get a free dessert to share. Valid for delivery orders.", promo_big: "2 mains + 1 dessert", promo_small: "Sample promo. Edit the text in index.html.",
      loc_eyebrow: "Delivery only", loc_title: "Where we cook",
      contact_eyebrow: "Contact us", contact_title: "Let's cook something", contact_text: "Questions, reservations or a catering quote. We reply within one working day.",
      f_name: "Name", f_phone: "Phone", f_msg: "Message", f_send: "Send on WhatsApp",
      foot_text: "Fresh seafood cooked by two chefs.", foot_explore: "Explore", foot_follow: "Follow", foot_built: "All rights reserved",
      add: "Add to cart", added: "Added to cart", pre: "Pre-order", cart_empty: "Your cart is empty", order_hi: "Hi Pair O' Chefs, I would like to order:", total: "Total"
    },
    id: {
      hotline: "Hotline", nav_home: "Beranda", nav_menu: "Menu ▾", nav_menu_plain: "Menu", nav_how: "Cara Pesan", nav_promo: "Promo", nav_loc: "Lokasi", nav_contact: "Kontak",
      cat_all: "Semua menu", cat_seafood: "Seafood", cat_mains: "Nasi & Pasta", cat_sides: "Pembuka & Pendamping", cat_dessert: "Hidangan Penutup", cat_preorder: "Pre-order",
      hero_eyebrow: "Dapur seafood & katering", hero_title: "Dua koki. Satu meja.",
      hero_lead: "Pair O' Chefs memasak seafood segar dan hidangan nyaman, dimasak sesuai pesanan dan diantar ke depan pintu Anda.",
      hero_cta1: "Pesan sekarang", hero_cta2: "Pesan katering",
      off1_eyebrow: "Antar", off1_title: "Dapur Pair O' Chefs", off1_text: "Makanan berkualitas tinggi dari tangan koki berpengalaman, dari ikan bakar hasil tangkapan hari ini sampai hidangan klasik. Hanya pesan antar, tidak melayani pesanan di tempat.", off1_cta: "Area antar",
      off2_eyebrow: "Katering", off2_title: "Katering Pair O' Chefs", off2_text: "Makan siang kantor, ulang tahun, pernikahan, dan hari raya. Beri tahu jumlah tamu dan anggaran, kami susun menunya bersama Anda.", off2_cta: "Minta penawaran",
      menu_eyebrow: "Menu kami", menu_title: "Pilih hidangan Anda", menu_note: "Contoh menu dan harga. Ganti di main.js dengan menu asli Anda.",
      band: "Tidak ada yang lebih baik dari makanan enak yang dinikmati bersama orang tersayang.",
      how_eyebrow: "Mudah", how_title: "Cara Pesan",
      s1_t: "Pilih", s1_p: "Pilih hidangan dari menu dan masukkan ke keranjang.",
      s2_t: "Konfirmasi", s2_p: "Buat pesanan, bayar lewat QRIS atau transfer, lalu kirim bukti bayar lewat WhatsApp. Kami konfirmasi waktu dan ongkir.",
      s3_t: "Nikmati", s3_p: "Kami antar segar ke depan pintu Anda.",
      promo_eyebrow: "Promo", promo_title: "Berdua lebih hemat", promo_text: "Pesan dua hidangan utama sekaligus dan dapatkan dessert gratis untuk dinikmati bersama. Berlaku untuk pesanan antar.", promo_big: "2 hidangan utama + 1 dessert", promo_small: "Contoh promo. Ubah teks di index.html.",
      loc_eyebrow: "Hanya pesan antar", loc_title: "Dapur kami",
      contact_eyebrow: "Hubungi kami", contact_title: "Ayo masak bersama", contact_text: "Pertanyaan, reservasi, atau penawaran katering. Kami balas dalam satu hari kerja.",
      f_name: "Nama", f_phone: "Telepon", f_msg: "Pesan", f_send: "Kirim lewat WhatsApp",
      foot_text: "Seafood segar dimasak oleh dua koki.", foot_explore: "Jelajahi", foot_follow: "Ikuti", foot_built: "Hak cipta dilindungi",
      add: "Tambah ke keranjang", added: "Masuk keranjang", pre: "Pre-order", cart_empty: "Keranjang masih kosong", order_hi: "Halo Pair O' Chefs, saya ingin memesan:", total: "Total"
    }
  };

  var lang = "en";
  var filter = "all";
  var cart = {};

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function rp(n) { return "Rp" + n.toLocaleString("id-ID"); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- Render ---------- */
  var FISH = '<svg viewBox="0 0 100 60" aria-hidden="true"><ellipse cx="38" cy="30" rx="30" ry="12"/><path d="M68 30 L92 14 L92 46 Z"/><circle cx="18" cy="27" r="2"/></svg>';

  function renderChips() {
    var cats = ["all", "seafood", "mains", "sides", "dessert", "preorder"];
    $("#chips").innerHTML = cats.map(function (c) {
      return '<button type="button" class="chip" data-cat="' + c + '" aria-pressed="' + (c === filter) + '">' + t("cat_" + c) + "</button>";
    }).join("");
  }

  function renderGrid() {
    var list = DISHES.filter(function (d) { return filter === "all" || d.cat === filter; });
    $("#grid").innerHTML = list.map(function (d) {
      var art = d.image ? '<img src="' + d.image + '" alt="' + d.name + '" loading="lazy">' : FISH;
      var tag = d.tag ? '<span class="tag">' + t("pre") + "</span>" : "";
      return '<article class="card"><div class="card__art">' + art + tag + '</div>' +
        '<div class="card__body"><h3>' + d.name + "</h3><p>" + d.desc + "</p>" +
        '<div class="card__foot"><span class="price">' + rp(d.price) + "</span>" +
        '<button type="button" class="btn btn--sm" data-add="' + d.id + '">' + t("add") + "</button></div></div></article>";
    }).join("");
  }

  function applyLang() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    renderChips(); renderGrid();
    store("poc-lang", lang);
  }

  /* ---------- Cart ---------- */
  function count() { return Object.keys(cart).reduce(function (n, k) { return n + cart[k]; }, 0); }
  function saveCart() {
    store("poc-cart", JSON.stringify(cart));
    // snapshot of cart lines so checkout.html can show names and prices
    var lines = Object.keys(cart).map(function (id) {
      var d = DISHES.filter(function (x) { return String(x.id) === id; })[0];
      return d ? { id: d.id, name: d.name, price: d.price, qty: cart[id] } : null;
    }).filter(Boolean);
    store("poc-cart-lines", JSON.stringify(lines));
    $("#cartCount").textContent = count();
  }
  function toast(msg) {
    var el = $("#toast"); el.textContent = msg; el.classList.add("is-on");
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove("is-on"); }, 1800);
  }
  function orderText() {
    var total = 0;
    var lines = Object.keys(cart).map(function (id) {
      var d = DISHES.filter(function (x) { return String(x.id) === id; })[0];
      if (!d) return "";
      total += d.price * cart[id];
      return "- " + cart[id] + "x " + d.name + " (" + rp(d.price * cart[id]) + ")";
    }).filter(Boolean);
    return t("order_hi") + "\n" + lines.join("\n") + "\n" + t("total") + ": " + rp(total);
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", function (e) {
    var el = e.target.closest("button, a");
    if (!el) return;

    if (el.dataset.lang) { lang = el.dataset.lang; applyLang(); return; }

    if (el.classList.contains("chip")) { filter = el.dataset.cat; renderChips(); renderGrid(); return; }

    if (el.dataset.cat && el.tagName === "A") { // dropdown links
      filter = el.dataset.cat; renderChips(); renderGrid(); closeNav(); return;
    }

    if (el.dataset.add) {
      cart[el.dataset.add] = (cart[el.dataset.add] || 0) + 1; saveCart(); toast(t("added")); return;
    }

    if (el.id === "cartBtn") {
      if (!count()) { toast(t("cart_empty")); return; }
      window.location.href = "checkout.html";
      return;
    }

    if (el.classList.contains("has-sub") || (el.classList.contains("nav__link") && el.tagName === "BUTTON")) {
      if (window.matchMedia("(max-width: 960px)").matches) el.parentElement.classList.toggle("is-open");
      return;
    }

    if (el.tagName === "A" && el.getAttribute("href") && el.getAttribute("href").charAt(0) === "#") closeNav();
  });

  var toggle = $(".menu-toggle"), nav = $("#nav");
  function closeNav() { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); }
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeNav(); });

  $("#contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target;
    var msg = "Name: " + f.name.value + "\nPhone: " + f.phone.value + "\n" + f.msg.value;
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  /* ---------- Init ---------- */
  $("#year").textContent = new Date().getFullYear();
  try { cart = JSON.parse(store("poc-cart") || "{}") || {}; } catch (e) { cart = {}; }
  var saved = store("poc-lang");
  if (saved && T[saved]) lang = saved;
  $("#cartCount").textContent = count();
  applyLang();
})();
