/* Monetag Score808 idn28.
   Isi ZONE_ID dan SCRIPT_SRC persis dari dashboard Monetag Anda
   (Sites > idn28.score808.eu.org > Add Zone > In-Page Push / Vignette / MultiTag > Get tag).
   Contoh bentuk kode dari dashboard:
   <script src="https://...../tag.min.js" data-zone="1234567" async data-cfasync="false"></script>
   Salin src ke SCRIPT_SRC dan data-zone ke ZONE_ID, lalu push ulang file ini saja.
   Selama kosong, tidak ada script iklan yang dimuat dan slot iklan tetap tersembunyi. */
window.SCORE808_MONETAG = {
  ZONE_ID: "",
  SCRIPT_SRC: ""
};
