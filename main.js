(function () {
  "use strict";

  /* ---------- CONFIG: edit these ---------- */
  var WHATSAPP = (window.POC_CONFIG || {}).whatsapp || "6281200000000"; // set in config.js

  // Sample dishes. Put a photo path in `image` (e.g. "img/rendang.jpg") to replace the placeholder.
  var DISHES = [
    { id: 1, cat: "mains", name: "Ayam Goreng Kremes", desc: "Fried chicken with crispy kremes and sambal.", desc_id: "Ayam goreng dengan kremes renyah dan sambal.", price: 38000, image: "" },
    { id: 2, cat: "mains", name: "Rendang Sapi", desc: "Beef slow-cooked in coconut milk and spices.", desc_id: "Daging sapi dimasak lama dengan santan dan rempah.", price: 65000, image: "" },
    { id: 3, cat: "mains", name: "Semur Ayam", desc: "Chicken braised in sweet soy sauce with potato.", desc_id: "Ayam semur kecap manis dengan kentang.", price: 36000, image: "" },
    { id: 4, cat: "rice", name: "Nasi Goreng Kampung", desc: "Homestyle fried rice with egg and crackers.", desc_id: "Nasi goreng rumahan dengan telur dan kerupuk.", price: 32000, image: "" },
    { id: 5, cat: "rice", name: "Soto Ayam", desc: "Turmeric chicken soup with rice and egg.", desc_id: "Soto ayam kuah kuning dengan nasi dan telur.", price: 34000, image: "" },
    { id: 6, cat: "sides", name: "Sayur Lodeh", desc: "Vegetables in a light coconut broth.", desc_id: "Sayuran dalam kuah santan ringan.", price: 24000, image: "" },
    { id: 7, cat: "dessert", name: "Brownies Panggang", desc: "Fudgy homemade brownies, box of 9.", desc_id: "Brownies fudgy buatan rumah, isi 9.", price: 55000, image: "" },
    { id: 8, cat: "preorder", name: "Nasi Box Keluarga", desc: "Serves 4: rice, two mains and veg. Order 1 day ahead.", desc_id: "Untuk 4 orang: nasi, dua lauk, dan sayur. Pesan H-1.", price: 180000, image: "", tag: "Pre-order" }
  ];

  /* ---------- i18n ---------- */
  var T = {
    en: {
      hotline: "Hotline", nav_home: "Home", nav_menu: "Menu ▾", nav_menu_plain: "Menu", nav_how: "How to order", nav_promo: "Promotion", nav_loc: "Locations", nav_contact: "Contact",
      cat_all: "All dishes", cat_rice: "Rice & Noodles", cat_mains: "Main dishes", cat_sides: "Sides & Veg", cat_dessert: "Sweets", cat_preorder: "Pre-order",
      hero_eyebrow: "Homemade kitchen", hero_title: "Two chefs. One table.",
      hero_lead: "Pair O' Chefs makes homemade food from scratch, cooked to order and delivered to your door.",
      hero_cta1: "Order now", hero_cta2: "How to order",
      off1_eyebrow: "Delivery", off1_title: "Pair O' Chefs Kitchen", off1_text: "Home-cooked food made by the hands of our experienced chefs, from everyday favourites to slow-cooked classics. Delivery only, no walk-in orders.", off1_cta: "Delivery areas",
      off2_eyebrow: "Homemade", off2_title: "Cooked fresh, every order", off2_text: "No factory food. We cook in small batches with fresh ingredients, the way it is done at home.", off2_cta: "See the menu",
      menu_eyebrow: "Our menu", menu_title: "Pick your plate", menu_note: "Sample dishes and prices. Replace them in main.js with your real menu.",
      band: "There's nothing better than a good meal shared with good company.",
      how_eyebrow: "Simple", how_title: "How to order",
      s1_t: "Choose", s1_p: "Pick your dishes from the menu and add them to your cart.",
      s2_t: "Confirm", s2_p: "Place your order, pay by QRIS or transfer, and send us the receipt on WhatsApp. We confirm the time and delivery fee.",
      s3_t: "Enjoy", s3_p: "We deliver it fresh to your door.",
      promo_eyebrow: "Promotion", promo_title: "Share a pair, save a little", promo_text: "Order any two main dishes together and get a free dessert to share. Valid for delivery orders.", promo_big: "2 mains + 1 dessert", promo_small: "Sample promo. Edit the text in index.html.",
      loc_eyebrow: "Delivery only", loc_title: "Where we cook",
      contact_eyebrow: "Contact us", contact_title: "Let's cook something", contact_text: "Questions about your order or the menu. We reply within one working day.",
      f_name: "Name", f_phone: "Phone", f_msg: "Message", f_send: "Send on WhatsApp",
      foot_text: "Homemade food cooked by two chefs.", foot_explore: "Explore", foot_follow: "Follow", foot_built: "All rights reserved",
      add: "Add to cart", added: "Added to cart", pre: "Pre-order", cart_empty: "Your cart is empty", order_hi: "Hi Pair O' Chefs, I would like to order:", total: "Total"
    },
    id: {
      hotline: "Hotline", nav_home: "Beranda", nav_menu: "Menu ▾", nav_menu_plain: "Menu", nav_how: "Cara Pesan", nav_promo: "Promo", nav_loc: "Lokasi", nav_contact: "Kontak",
      cat_all: "Semua menu", cat_rice: "Nasi & Mie", cat_mains: "Lauk Utama", cat_sides: "Pendamping & Sayur", cat_dessert: "Kue & Manis", cat_preorder: "Pre-order",
      hero_eyebrow: "Dapur masakan rumahan", hero_title: "Dua koki. Satu meja.",
      hero_lead: "Pair O' Chefs memasak makanan rumahan dari nol, dimasak sesuai pesanan dan diantar ke depan pintu Anda.",
      hero_cta1: "Pesan sekarang", hero_cta2: "Cara pesan",
      off1_eyebrow: "Antar", off1_title: "Dapur Pair O' Chefs", off1_text: "Masakan rumahan dari tangan koki berpengalaman, dari menu favorit sehari-hari sampai hidangan masak lama. Hanya pesan antar, tidak melayani pesanan di tempat.", off1_cta: "Area antar",
      off2_eyebrow: "Rumahan", off2_title: "Dimasak segar, setiap pesanan", off2_text: "Bukan makanan pabrik. Kami masak dalam porsi kecil dengan bahan segar, seperti di rumah.", off2_cta: "Lihat menu",
      menu_eyebrow: "Menu kami", menu_title: "Pilih hidangan Anda", menu_note: "Contoh menu dan harga. Ganti di main.js dengan menu asli Anda.",
      band: "Tidak ada yang lebih baik dari makanan enak yang dinikmati bersama orang tersayang.",
      how_eyebrow: "Mudah", how_title: "Cara Pesan",
      s1_t: "Pilih", s1_p: "Pilih hidangan dari menu dan masukkan ke keranjang.",
      s2_t: "Konfirmasi", s2_p: "Buat pesanan, bayar lewat QRIS atau transfer, lalu kirim bukti bayar lewat WhatsApp. Kami konfirmasi waktu dan ongkir.",
      s3_t: "Nikmati", s3_p: "Kami antar segar ke depan pintu Anda.",
      promo_eyebrow: "Promo", promo_title: "Berdua lebih hemat", promo_text: "Pesan dua hidangan utama sekaligus dan dapatkan dessert gratis untuk dinikmati bersama. Berlaku untuk pesanan antar.", promo_big: "2 hidangan utama + 1 dessert", promo_small: "Contoh promo. Ubah teks di index.html.",
      loc_eyebrow: "Hanya pesan antar", loc_title: "Dapur kami",
      contact_eyebrow: "Hubungi kami", contact_title: "Ayo masak bersama", contact_text: "Pertanyaan tentang pesanan atau menu. Kami balas dalam satu hari kerja.",
      f_name: "Nama", f_phone: "Telepon", f_msg: "Pesan", f_send: "Kirim lewat WhatsApp",
      foot_text: "Makanan rumahan dimasak oleh dua koki.", foot_explore: "Jelajahi", foot_follow: "Ikuti", foot_built: "Hak cipta dilindungi",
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
  var FISH = '<svg viewBox="0 0 100 60" aria-hidden="true"><path d="M10 26 H90 C90 46 72 56 50 56 C28 56 10 46 10 26 Z"/><path d="M36 18 q-5 -6 0 -12 M50 18 q-5 -6 0 -12 M64 18 q-5 -6 0 -12"/></svg>';

  function renderChips() {
    var cats = ["all", "mains", "rice", "sides", "dessert", "preorder"];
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
        '<div class="card__body"><h3>' + d.name + "</h3><p>" + (lang === "id" && d.desc_id ? d.desc_id : d.desc) + "</p>" +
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
