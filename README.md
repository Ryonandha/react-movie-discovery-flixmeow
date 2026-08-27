# FlixMeow — Movie Discovery App

Aplikasi pencarian film yang mengonsumsi TMDB API real-time. Fitur lengkap: cari film, lihat detail (overview, rating, tanggal rilis, genre), desain responsif.

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwindcss&logoColor=white)

**Live:** https://react-movie-discovery-flixmeow.vercel.app

## Fitur

- Pencarian film dengan debounce (mengurangi request ke API)
- Grid film populer / hasil pencarian dengan poster, rating, rilis
- Halaman detail film: overview, genre, rating, tanggal rilis, poster HD
- Dark mode default, tailwind responsive breakpoints

## Menjalankan lokal

```bash
git clone https://github.com/Ryonandha/react-movie-discovery-flixmeow.git
cd react-movie-discovery-flixmeow
npm install
# isi VITE_TMDB_API_KEY di .env (ambil dari https://www.themoviedb.org/settings/api)
npm run dev
```

## Screenshot

![Movie grid](screenshots/home.png)

---

Dibuat oleh [Ryonandha](https://github.com/Ryonandha) · 2026