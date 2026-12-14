const mehsulQiymeti = 125.00;
const mehsulAdi = "Fall Limited Edition Sneakers";
const sekilYollari = [
  "./images/image-product-1.jpg",
  "./images/image-product-2.jpg",
  "./images/image-product-3.jpg",
  "./images/image-product-4.jpg"
];

let miqdar = 0;
let sebetdekiSay = 0;
let aktivSekilIndeksi = 0;

// Miqdar seçici
const azaltBtn = document.getElementById("azalt-btn");
const artirBtn = document.getElementById("artir-btn");
const miqdarDeyeri = document.getElementById("miqdar-deyeri");

artirBtn.addEventListener("click", () => {
  miqdar++;
  miqdarDeyeri.textContent = miqdar;
});

azaltBtn.addEventListener("click", () => {
  if (miqdar > 0) {
    miqdar--;
    miqdarDeyeri.textContent = miqdar;
  }
});

// Səbət və açılan pəncərə
const sebetAcBtn = document.getElementById("sebet-ac-btn");
const sebetPenceresi = document.getElementById("sebet-penceresi");
const sebetSayiBadge = document.getElementById("sebet-sayi");
const sebetMezmun = document.getElementById("sebet-mezmun");
const sebetAtBtn = document.getElementById("sebet-at-btn");

function sebetiYenile() {
  if (sebetdekiSay > 0) {
    sebetSayiBadge.textContent = sebetdekiSay;
    sebetSayiBadge.classList.add("gorunen");

    const yekunMebleg = (mehsulQiymeti * sebetdekiSay).toFixed(2);
    sebetMezmun.innerHTML = `
      <div class="sebet-mehsul-setri">
        <img src="./images/image-product-1-thumbnail.jpg" alt="${mehsulAdi}" class="sebet-mehsul-sekli">
        <div class="sebet-mehsul-detal">
          <span class="sebet-mehsul-adi">${mehsulAdi}</span>
          <span>$${mehsulQiymeti.toFixed(2)} x ${sebetdekiSay}</span>
          <strong class="sebet-yekun-qiymet">$${yekunMebleg}</strong>
        </div>
        <button type="button" class="sil-duyme" id="sebeti-sil-btn" aria-label="Məhsulu səbətdən sil">
          <img src="./images/icon-delete.svg" alt="Sil">
        </button>
      </div>
      <button type="button" class="checkout-duyme" id="checkout-btn">Checkout</button>
    `;

    document.getElementById("sebeti-sil-btn").addEventListener("click", () => {
      sebetdekiSay = 0;
      sebetiYenile();
    });

    document.getElementById("checkout-btn").addEventListener("click", () => {
      alert(`Sifariş qəbul olundu! Cəmi məbləğ: $${yekunMebleg}`);
    });
  } else {
    sebetSayiBadge.textContent = "0";
    sebetSayiBadge.classList.remove("gorunen");
    sebetMezmun.innerHTML = `<p class="bos-sebet-metn">Your cart is empty.</p>`;
  }
}

sebetAcBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  sebetPenceresi.classList.toggle("aciq");
});

sebetPenceresi.addEventListener("click", (e) => {
  e.stopPropagation();
});

document.addEventListener("click", () => {
  sebetPenceresi.classList.remove("aciq");
});

sebetAtBtn.addEventListener("click", () => {
  if (miqdar === 0) {
    alert("Zəhmət olmasa əvvəlcə məhsul miqdarını seçin!");
    return;
  }
  sebetdekiSay += miqdar;
  miqdar = 0;
  miqdarDeyeri.textContent = "0";
  sebetiYenile();
  sebetPenceresi.classList.add("aciq");
});

// Qalereya və Lightbox
const esasSekilImg = document.getElementById("esas-sekil-img");
const esasThumbnails = document.querySelectorAll(".balaca-sekiller img");

const lightboxOrtuk = document.getElementById("lightbox-ortuk");
const lightboxSekil = document.getElementById("lightbox-sekil");
const lightboxBagla = document.getElementById("lightbox-bagla");
const evvelkiSekilBtn = document.getElementById("evvelki-sekil");
const novbetiSekilBtn = document.getElementById("novbeti-sekil");
const lightboxThumbnails = document.querySelectorAll("#lightbox-thumbs img");

function sekliSec(indeks) {
  aktivSekilIndeksi = (indeks + sekilYollari.length) % sekilYollari.length;
  const yeniYol = sekilYollari[aktivSekilIndeksi];

  esasSekilImg.src = yeniYol;
  lightboxSekil.src = yeniYol;

  esasThumbnails.forEach((thumb, i) => {
    thumb.classList.toggle("aktiv-thumb", i === aktivSekilIndeksi);
  });

  lightboxThumbnails.forEach((thumb, i) => {
    thumb.classList.toggle("aktiv-thumb", i === aktivSekilIndeksi);
  });
}

esasThumbnails.forEach((thumb, i) => {
  thumb.addEventListener("click", () => sekliSec(i));
});

lightboxThumbnails.forEach((thumb, i) => {
  thumb.addEventListener("click", () => sekliSec(i));
});

esasSekilImg.addEventListener("click", () => {
  lightboxOrtuk.classList.add("aciq");
  sekliSec(aktivSekilIndeksi);
});

lightboxBagla.addEventListener("click", () => {
  lightboxOrtuk.classList.remove("aciq");
});

lightboxOrtuk.addEventListener("click", (e) => {
  if (e.target === lightboxOrtuk) {
    lightboxOrtuk.classList.remove("aciq");
  }
});

evvelkiSekilBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  sekliSec(aktivSekilIndeksi - 1);
});

novbetiSekilBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  sekliSec(aktivSekilIndeksi + 1);
});