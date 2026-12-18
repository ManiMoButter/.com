/* =========================================================
   ManiMo Butter — SETTINGS (edit this part only)
   ========================================================= */

// Your Facebook Page username. If your page link is
// https://m.me/manimobutter  →  put "manimobutter"
const MESSENGER_USERNAME = "YOUR_PAGE_USERNAME";

// Products, prices and the photo for each size
const PRODUCTS = {
  peanut: {
    label: "Peanut Butter",
    variants: {
      Creamy: {
        tagline: "“Walang sabit, unlike your ex.”",
        desc: "Smooth and rich, made with pure peanuts. No flour, no fillers. Perfect on pandesal or straight from the spoon.",
        sizes: [
          { size: "500g", price: 165, img: "images/creamy-500.jpg" },
          { size: "250g", price: 85,  img: "images/creamy-250.jpg" },
        ],
      },
      Crunchy: {
        tagline: "“Maingay kainin, pero masarap.”",
        desc: "Loaded with real peanut bits for a satisfying bite. Still no flour and no fillers, just pure peanuts.",
        sizes: [
          { size: "500g", price: 180, img: "images/crunchy-500.jpg" },
          { size: "250g", price: 95,  img: "images/crunchy-250.jpg" },
        ],
      },
    },
  },
  coco: {
    label: "Coco Jam",
    variants: {
      "Coco Jam": {
        tagline: "“Lasapin mo ang sarap ko.”",
        desc: "Thick, caramel-sweet coconut jam made with natural panotcha sugar (tagapulot) and pure coconut milk.",
        sizes: [
          { size: "250g", price: 160, img: "images/coco-250.jpg" },
          { size: "4oz",  price: 75,  img: "images/coco-4oz.jpg" },
        ],
      },
    },
  },
};

// Gallery photos (swipe on phone)
const GALLERY = [
  { src: "images/gallery-coco-wall.jpg",      alt: "A wall of ManiMo Coco Jam jars" },
  { src: "images/creamy-500.jpg",             alt: "ManiMo Creamy 500g" },
  { src: "images/gallery-coco-pink.jpg",      alt: "Coco Jam with pink lids" },
  { src: "images/crunchy-500.jpg",            alt: "ManiMo Crunchy 500g" },
  { src: "images/gallery-coco-pyramid.jpg",   alt: "A pyramid of Coco Jam jars" },
  { src: "images/creamy-250.jpg",             alt: "ManiMo Creamy 250g" },
  { src: "images/coco-4oz.jpg",               alt: "Coco Jam 4oz" },
  { src: "images/crunchy-250.jpg",            alt: "ManiMo Crunchy 250g" },
  { src: "images/coco-250.jpg",               alt: "Coco Jam 250g" },
  { src: "images/hero-lineup.jpg",            alt: "The full ManiMo Peanut Butter lineup" },
];

// FAQ
const FAQS = [
  ["How do I order?", "Pick your product, flavor and size, then tap <b>Add to order</b> or <b>Buy now</b>. When you tap <b>Send order via Messenger</b>, your whole order is copied automatically. Just paste it in the chat and send."],
  ["Do I pay on this website?", "No. There's no online payment here. We'll confirm your order and payment in Messenger."],
  ["Does your peanut butter have flour?", "No. ManiMo Peanut Butter has no flour and no fillers. It's pure peanuts."],
  ["What's in the Coco Jam?", "Our Coco Jam is made with natural sugar, tagapulot or what some call panotcha, and pure coconut milk."],
  ["Creamy or Crunchy, what's the difference?", "Creamy is smooth and easy to spread. Crunchy has real peanut bits for extra bite."],
  ["Where are you located? Do you deliver?", "We're in Burgos, Ilocos Norte. Message us to arrange pick-up or delivery in your area."],
  ["How should I store it?", "Keep the lid tightly closed in a cool, dry place and always use a clean, dry spoon."],
  ["Are you open to resellers?", "Yes, we're open to resellers! Just send us a message on Messenger and we'll share the details."],
  ["Can I order in bulk or for gifts?", "Yes! Message us how many jars you need and when."],
];

/* =========================================================
   SITE LOGIC — no need to edit below
   ========================================================= */
const $ = s => document.querySelector(s);
const peso = n => "₱" + n.toLocaleString("en-PH");
const msgBase = () => "https://m.me/" + encodeURIComponent(MESSENGER_USERNAME);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (_) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} },
};

/* ---------- product picker ---------- */
const st = { product: "peanut", variant: "Creamy", size: 0, qty: 1 };
const cur = () => {
  const p = PRODUCTS[st.product], v = p.variants[st.variant];
  return { p, v, s: v.sizes[st.size] };
};
const fullName = (product, variant) => product === "peanut" ? `Peanut Butter ${variant}` : variant;

// preload all product photos so switching is instant
Object.values(PRODUCTS).forEach(p => Object.values(p.variants).forEach(v => v.sizes.forEach(s => { new Image().src = s.img; })));

function setImg(src, alt) {
  const img = $("#pImg");
  if (img.getAttribute("src") === src) return;
  img.classList.add("swap");
  setTimeout(() => { img.src = src; img.alt = alt; img.onload = () => img.classList.remove("swap"); if (img.complete) img.classList.remove("swap"); }, 200);
}

function renderProduct() {
  const { p, v, s } = cur();
  $("#pTag").textContent = p.label;
  $("#pName").textContent = st.variant;
  $("#pTagline").textContent = v.tagline;
  $("#pDesc").textContent = v.desc;
  $("#pPrice").textContent = peso(s.price);
  $("#qVal").textContent = st.qty;
  setImg(s.img, `ManiMo ${fullName(st.product, st.variant)} ${s.size}`);

  const names = Object.keys(p.variants);
  $("#variantOpt").style.display = names.length > 1 ? "" : "none";
  $("#variantSeg").innerHTML = names.map(n => `<button class="${n === st.variant ? "active" : ""}" data-v="${n}">${n}</button>`).join("");
  $("#sizeBtns").innerHTML = v.sizes.map((x, i) => `<button class="${i === st.size ? "active" : ""}" data-s="${i}">${x.size}<small>${peso(x.price)}</small></button>`).join("");
}

function selectProduct(key, variant) {
  st.product = key;
  st.variant = variant || Object.keys(PRODUCTS[key].variants)[0];
  st.size = 0; st.qty = 1;
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.product === key));
  renderProduct();
}

document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => selectProduct(t.dataset.product)));
$("#variantSeg").addEventListener("click", e => {
  const b = e.target.closest("[data-v]"); if (!b) return;
  st.variant = b.dataset.v;
  if (!PRODUCTS[st.product].variants[st.variant].sizes[st.size]) st.size = 0;
  renderProduct();
});
$("#sizeBtns").addEventListener("click", e => {
  const b = e.target.closest("[data-s]"); if (!b) return;
  st.size = +b.dataset.s; renderProduct();
});
$("#qMinus").onclick = () => { if (st.qty > 1) { st.qty--; $("#qVal").textContent = st.qty; } };
$("#qPlus").onclick  = () => { if (st.qty < 99) { st.qty++; $("#qVal").textContent = st.qty; } };

/* ---------- quick picks in hero ---------- */
const PICKS = [
  { key: "peanut", variant: "Creamy",   name: "Creamy",   img: "images/creamy-250.jpg" },
  { key: "peanut", variant: "Crunchy",  name: "Crunchy",  img: "images/crunchy-250.jpg" },
  { key: "coco",   variant: "Coco Jam", name: "Coco Jam", img: "images/coco-4oz.jpg" },
];
$("#picks").innerHTML = PICKS.map((x, i) => {
  const min = Math.min(...PRODUCTS[x.key].variants[x.variant].sizes.map(s => s.price));
  return `<a href="#shop" class="pick" data-pick="${i}"><img src="${x.img}" alt="${x.name}">${x.name}<small>from ${peso(min)}</small></a>`;
}).join("");
$("#picks").addEventListener("click", e => {
  const a = e.target.closest("[data-pick]"); if (!a) return;
  const x = PICKS[+a.dataset.pick];
  selectProduct(x.key, x.variant);
});

/* ---------- order ---------- */
let order = store.get("manimo-order", []);
if (!Array.isArray(order)) order = [];
const save = () => store.set("manimo-order", order);
const total = () => order.reduce((a, o) => a + o.price * o.qty, 0);
const count = () => order.reduce((a, o) => a + o.qty, 0);

function addCurrent() {
  const { s } = cur();
  const key = `${st.product}|${st.variant}|${s.size}`;
  const found = order.find(o => o.key === key);
  if (found) found.qty = Math.min(99, found.qty + st.qty);
  else order.push({ key, name: fullName(st.product, st.variant), size: s.size, price: s.price, img: s.img, qty: st.qty });
  save(); renderOrder();
  const b = $("#badge"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
}

function renderOrder() {
  const n = count();
  $("#badge").textContent = n;
  $("#badge").classList.toggle("show", n > 0);
  $("#barCount").textContent = n + (n === 1 ? " item" : " items");
  $("#barTotal").textContent = peso(total());
  $("#total").textContent = peso(total());
  const sheetOpen = $("#sheet").classList.contains("open");
  $("#bar").classList.toggle("show", n > 0 && !sheetOpen);
  $("#fab").classList.toggle("hide", n > 0 || sheetOpen);
  $("#form").style.display = n ? "" : "none";
  $("#sheetFoot").style.display = n ? "" : "none";
  $("#items").innerHTML = n
    ? order.map((o, i) => `
      <div class="item">
        <img src="${o.img}" alt="">
        <div class="item-info"><b>${o.name}</b><small>${o.size} · ${peso(o.price)}</small></div>
        <div class="item-right">
          <div class="qty"><button data-d="-1" data-i="${i}" aria-label="Less">−</button><span>${o.qty}</span><button data-d="1" data-i="${i}" aria-label="More">+</button></div>
          <button class="rm" data-rm="${i}">Remove</button>
        </div>
      </div>`).join("")
    : `<div class="empty"><h4>Your order is empty</h4><p>Pick a jar or two. Naimas!</p><br><button class="btn btn-dark" id="goShop">Shop now</button></div>`;
}

$("#items").addEventListener("click", e => {
  const d = e.target.closest("[data-d]"), rm = e.target.closest("[data-rm]");
  if (d) { const o = order[+d.dataset.i]; o.qty += +d.dataset.d; if (o.qty < 1) order.splice(+d.dataset.i, 1); }
  else if (rm) order.splice(+rm.dataset.rm, 1);
  else if (e.target.id === "goShop") { closeSheet(); location.hash = "#shop"; return; }
  else return;
  save(); renderOrder();
});

function openSheet() { $("#sheet").classList.add("open"); $("#overlay").classList.add("open"); document.body.classList.add("locked"); renderOrder(); }
function closeSheet() { $("#sheet").classList.remove("open"); $("#overlay").classList.remove("open"); document.body.classList.remove("locked"); renderOrder(); }
$("#openOrder").onclick = openSheet;
$("#barOpen").onclick = openSheet;
$("#closeOrder").onclick = closeSheet;
$("#overlay").onclick = closeSheet;

$("#addBtn").onclick = () => { addCurrent(); toast(`Added ${st.qty} × ${fullName(st.product, st.variant)} ${cur().s.size}`); st.qty = 1; $("#qVal").textContent = 1; };
$("#buyNow").onclick = () => { addCurrent(); st.qty = 1; $("#qVal").textContent = 1; openSheet(); };

// remember name for next time
const nameEl = $("#fName");
nameEl.value = store.get("manimo-name", "");
nameEl.addEventListener("input", () => store.set("manimo-name", nameEl.value));

/* ---------- send to Messenger ---------- */
let lastMsg = "";
function buildMessage() {
  const lines = ["Hi ManiMo! I'd like to order:", ""];
  order.forEach(o => lines.push(`• ${o.qty} × ${o.name} (${o.size}) — ${peso(o.price * o.qty)}`));
  lines.push("", `Total: ${peso(total())}`);
  const name = nameEl.value.trim(), note = $("#fNote").value.trim();
  if (name) lines.push(`Name: ${name}`);
  if (note) lines.push(`Notes: ${note}`);
  return lines.join("\n");
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; }
  catch (_) {
    const ta = document.createElement("textarea");
    ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch (_) {}
    ta.remove(); return ok;
  }
}
const orderLink = () => msgBase() + "?text=" + encodeURIComponent(lastMsg);

$("#send").onclick = () => {
  if (!order.length) return;
  if (!nameEl.value.trim()) { nameEl.focus(); toast("Please add your name"); return; }
  lastMsg = buildMessage();
  copyText(lastMsg);
  $("#reopen").href = orderLink();
  try { window.open(orderLink(), "_blank", "noopener"); } catch (_) {}
  $("#thanks").classList.add("open");
};
$("#recopy").onclick = async () => toast((await copyText(lastMsg)) ? "Order copied!" : "Couldn't copy, please try again");
$("#done").onclick = () => { $("#thanks").classList.remove("open"); closeSheet(); };

document.querySelectorAll(".js-msg").forEach(a => {
  if (a.id === "reopen") return;
  a.href = msgBase(); a.target = "_blank"; a.rel = "noopener";
});
$("#reopen").target = "_blank"; $("#reopen").rel = "noopener";

/* ---------- gallery ---------- */
const rail = $("#rail"), dots = $("#dots");
rail.innerHTML = GALLERY.map((g, i) => `<button class="slide" data-g="${i}" aria-label="View photo ${i + 1}"><img src="${g.src}" alt="${g.alt}" loading="lazy"></button>`).join("");
dots.innerHTML = GALLERY.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("");
rail.addEventListener("scroll", () => {
  const w = rail.children[0].offsetWidth + 12;
  const i = Math.min(Math.round(rail.scrollLeft / w), GALLERY.length - 1);
  [...dots.children].forEach((d, j) => d.classList.toggle("on", j === i));
}, { passive: true });

let lb = 0;
function showLb(i) {
  lb = (i + GALLERY.length) % GALLERY.length;
  $("#lbImg").src = GALLERY[lb].src; $("#lbImg").alt = GALLERY[lb].alt;
  $("#lbCount").textContent = `${lb + 1} / ${GALLERY.length}`;
  $("#lightbox").classList.add("open"); document.body.classList.add("locked");
}
const closeLb = () => { $("#lightbox").classList.remove("open"); document.body.classList.remove("locked"); };
rail.addEventListener("click", e => { const b = e.target.closest("[data-g]"); if (b) showLb(+b.dataset.g); });
$("#lbPrev").onclick = () => showLb(lb - 1);
$("#lbNext").onclick = () => showLb(lb + 1);
$("#lbClose").onclick = closeLb;
$("#lightbox").addEventListener("click", e => { if (e.target.id === "lightbox") closeLb(); });
let tx = 0;
$("#lightbox").addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, { passive: true });
$("#lightbox").addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) showLb(lb + (dx < 0 ? 1 : -1)); });
document.addEventListener("keydown", e => {
  if ($("#lightbox").classList.contains("open")) {
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showLb(lb - 1);
    if (e.key === "ArrowRight") showLb(lb + 1);
  } else if (e.key === "Escape") { closeSheet(); $("#menu").classList.remove("open"); }
});

/* ---------- FAQ ---------- */
$("#faqList").innerHTML = FAQS.map(([q, a]) => `<div class="faq-item"><button class="faq-q">${q}<i>+</i></button><div class="faq-a"><div>${a}</div></div></div>`).join("");
$("#faqList").addEventListener("click", e => {
  const q = e.target.closest(".faq-q"); if (!q) return;
  const it = q.parentElement, was = it.classList.contains("open");
  document.querySelectorAll(".faq-item.open").forEach(x => x.classList.remove("open"));
  if (!was) it.classList.add("open");
});

/* ---------- menu, header, toast, reveal ---------- */
$("#openMenu").onclick = () => $("#menu").classList.add("open");
$("#closeMenu").onclick = () => $("#menu").classList.remove("open");
$("#menu").addEventListener("click", e => { if (e.target.tagName === "A") $("#menu").classList.remove("open"); });
addEventListener("scroll", () => $("#top").classList.toggle("scrolled", scrollY > 10), { passive: true });

let tt;
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("show"), 2400); }

const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .1 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

$("#year").textContent = new Date().getFullYear();
renderProduct();
renderOrder();
