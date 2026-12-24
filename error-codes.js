// PUROnG AirPro & Service — Manifest สำหรับโหลดโค้ดเสียแยกตามยี่ห้อ (Lazy Load)
const ERROR_BRANDS = [
  "Daikin",
  "Mitsubishi Electric",
  "Mitsubishi Heavy Duty",
  "Carrier",
  "LG",
  "Samsung",
  "Panasonic",
  "Haier",
  "Gree",
  "TCL",
  "Midea",
  "Hisense",
  "Hitachi",
  "Toshiba",
  "York",
  "Saijo Denki",
  "Fujiaire",
  "Central Air",
  "Aminex",
  "Beko",
  "Sharp",
  "Eminent"
];

const ERROR_BRAND_FILES = {
  "Daikin": "codes/daikin.js",
  "Mitsubishi Electric": "codes/mitsubishi-electric.js",
  "Mitsubishi Heavy Duty": "codes/mitsubishi-heavy-duty.js",
  "Carrier": "codes/carrier.js",
  "LG": "codes/lg.js",
  "Samsung": "codes/samsung.js",
  "Panasonic": "codes/panasonic.js",
  "Haier": "codes/haier.js",
  "Gree": "codes/gree.js",
  "TCL": "codes/tcl.js",
  "Midea": "codes/midea.js",
  "Hisense": "codes/hisense.js",
  "Hitachi": "codes/hitachi.js",
  "Toshiba": "codes/toshiba.js",
  "York": "codes/york.js",
  "Saijo Denki": "codes/saijo-denki.js",
  "Fujiaire": "codes/fujiaire.js",
  "Central Air": "codes/central-air.js",
  "Aminex": "codes/aminex.js",
  "Beko": "codes/beko.js",
  "Sharp": "codes/sharp.js",
  "Eminent": "codes/eminent.js"
};

window.ERROR_CODES_BY_BRAND = window.ERROR_CODES_BY_BRAND || {};
const ERROR_CODES = [];

function loadBrandErrorCodes(brand) {
  if (!brand) return Promise.resolve();
  if (window.ERROR_CODES_BY_BRAND[brand]) return Promise.resolve(window.ERROR_CODES_BY_BRAND[brand]);
  const file = ERROR_BRAND_FILES[brand];
  if (!file) return Promise.resolve([]);
  return new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = './' + file;
    s.onload = () => {
      const list = window.ERROR_CODES_BY_BRAND[brand] || [];
      list.forEach(item => ERROR_CODES.push(item));
      resolve(list);
    };
    s.onerror = () => resolve([]);
    document.head.appendChild(s);
  });
}

function loadAllBrandErrorCodes() {
  return Promise.all(ERROR_BRANDS.map(b => loadBrandErrorCodes(b)));
}
