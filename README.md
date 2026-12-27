# Score808 – GitHub Pages (idn28.score808.eu.org)

Versi GitHub Pages dari template livescore Candil Pro Studio, target keyword **score808**,
bahasa Inggris (global), jam kick-off otomatis mengikuti zona waktu pengunjung.

## Isi paket
- `index.html` – beranda Score808 (semua pertandingan + klasemen + FAQ)
- `live-scores/`, `fixtures/`, `results/`, `standings/` – halaman SEO terpisah, tab otomatis sesuai halaman
- `about/`, `privacy-policy/`, `terms/`, `dmca/` – halaman legal (aman takedown)
- `assets/app.css`, `assets/app.js` – tampilan + aplikasi livescore (API yang biasa dipakai, lang=1 Inggris)
- `sitemap.xml`, `robots.txt`, `CNAME`, `.nojekyll`, `manifest.webmanifest`, `404.html`

## Cara pasang di GitHub Pages
1. Buat repo baru (public), misalnya `score808-idn28`.
2. Upload **isi folder ini** ke root repo (index.html harus di root, bukan di dalam subfolder).
3. Repo → Settings → Pages → Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Di DNS domain score808.eu.org, buat record **CNAME**: host `idn28` → `candil07.github.io`
   (ganti candil07 bila repo memakai akun lain).
5. Settings → Pages → Custom domain: `idn28.score808.eu.org` (file CNAME sudah ada di paket),
   tunggu DNS check hijau, lalu aktifkan **Enforce HTTPS**.
6. Google Search Console: tambah properti `https://idn28.score808.eu.org/`, submit sitemap
   `https://idn28.score808.eu.org/sitemap.xml`.

## Catatan aman takedown / Google
- Tidak ada tombol/link streaming, video, replay, atau highlights. Isi situs hanya skor & data pertandingan.
- Tidak ada kata janji siaran (watch live stream, free streaming, dsb.) di halaman mana pun.
- Ada disclaimer tidak berafiliasi dengan liga/klub/federasi, halaman DMCA, Privacy, Terms.
- Email di halaman legal: `contact@score808.eu.org` dan `dmca@score808.eu.org` —
  aktifkan/forward kedua alamat itu, atau ganti dengan email aktif Anda sebelum publish.
- Logo tim/kompetisi dimuat dari CDN data dengan badge inisial sebagai fallback bila gagal.
- `ads.txt` masih contoh berkomentar. Isi baris AdSense asli hanya bila domain ini
  benar-benar dipasang iklan; jangan pasang iklan menempel tombol/tracker.

## SEO
- Title, meta description, canonical, Open Graph, Twitter Card, JSON-LD (Organization, WebSite,
  WebPage, Breadcrumb, FAQ di beranda) sudah terpasang per halaman, semua menunjuk domain
  https://idn28.score808.eu.org.
- Keyword utama "score808" di title/H1/isi secara wajar, tanpa stuffing.
- Jangan submit URL versi github.io ke Search Console; cukup domain custom-nya supaya sinyal tidak pecah.

## Layout v2 (27 Des 2026)
- Tanpa popup: setiap pertandingan punya URL sendiri `/match/?id=<matchId>&<home>-vs-<away>`.
- Halaman liga: `/league/premier-league/`, `la-liga`, `serie-a`, `bundesliga`, `ligue-1`, `indonesia-liga-1`, `champions-league`.
- Tema biru navy Score808, layout dua kolom (pertandingan + sidebar klasemen).

## Monetag
- Meta verifikasi Monetag lama sudah dipasang di `<head>` semua halaman. Bila dashboard Monetag memberi meta baru untuk idn28, ganti nilai `content` meta `monetag` itu.
- Iklan belum aktif sampai kode zone diisi: dashboard Monetag → Sites → tambah/verifikasi `idn28.score808.eu.org` → Add Zone (disarankan In-Page Push atau Vignette; MultiTag berisi popunder yang bisa mengganggu pengunjung dan SEO) → Get tag → salin `src` dan `data-zone` ke `assets/monetag-config.js`, lalu push file itu.
- Format Push/MultiTag juga butuh file `sw.js` dari dashboard di root situs; kirim file itu untuk dipasang apa adanya.
- Slot berlabel Advertisement sudah disiapkan dan hanya tampil setelah zone aktif.
