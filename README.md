# 🎬 FlixMeow - Movie Discovery App

**FlixMeow** adalah aplikasi pencarian film modern yang dibangun menggunakan **React** dan **Tailwind CSS**. Aplikasi ini mengkonsumsi data secara real-time dari **TMDB (The Movie Database) API** untuk menampilkan film populer dan fitur pencarian yang akurat.

![Project Screenshot](./Screenshot.png)

## ✨ Fitur Utama

- **Real-time Data Fetching:** Mengambil data film terbaru langsung dari server TMDB.
- **Search Functionality:** Fitur pencarian responsif untuk menemukan film berdasarkan judul.
- **Dynamic UI:** Menampilkan rating, tanggal rilis, dan poster film.
- **Error Handling:** Menangani gambar poster yang rusak/null dengan gambar placeholder yang rapi.
- **Responsive Design:** Tampilan grid yang menyesuaikan layar (Mobile, Tablet, Desktop) menggunakan Tailwind CSS.

## 🛠️ Tech Stack

- **Framework:** React JS (Vite)
- **Styling:** Tailwind CSS (v3)
- **Data Fetching:** Axios
- **API Provider:** TMDB API
- **Security:** Environment Variables (.env) untuk proteksi API Key

## 🚀 Cara Menjalankan Project (Installation)

Karena proyek ini menggunakan API Key yang disembunyikan, Anda perlu mengikuti langkah konfigurasi di bawah ini:

1.  **Clone repository ini**

    ```bash
    git clone [https://github.com/Ryonandha/react-movie-discovery-flixmeow.git](https://github.com/Ryonandha/react-movie-discovery-flixmeow.git)
    ```

2.  **Masuk ke folder project**

    ```bash
    cd react-movie-discovery-flixmeow
    ```

3.  **Install dependencies**

    ```bash
    npm install
    ```

4.  **Konfigurasi API Key (PENTING ⚠️)**
    Buat file baru bernama `.env` di folder root project, lalu isi dengan konfigurasi berikut:

    ```env
    VITE_APIKEY=masukkan_api_key_tmdb_anda_disini
    VITE_BASEURL=[https://api.themoviedb.org/3](https://api.themoviedb.org/3)
    ```

    _(Anda bisa mendapatkan API Key gratis dengan mendaftar di [themoviedb.org](https://www.themoviedb.org/))_

5.  **Jalankan server**

    ```bash
    npm run dev
    ```

6.  Buka browser di `http://localhost:5173`

## 🧠 Pelajaran yang Didapat (Learning Outcomes)

Dalam proyek ini, saya fokus memperdalam skill Frontend Development, khususnya:

- **Consuming 3rd Party API:** Menggunakan `Axios` dan `useEffect` untuk mengambil data eksternal.
- **Secure Coding:** Mengamankan kredensial sensitif (API Key) menggunakan `.env` agar tidak terekspos di public repository.
- **Utility-First CSS:** Menggunakan Tailwind CSS untuk mempercepat proses styling dan responsivitas.
- **Conditional Rendering:** Menangani kondisi data kosong atau loading state.

## 🤝 Credits

Data film disediakan oleh [The Movie Database (TMDB)](https://www.themoviedb.org/).

---

Created by **Ryonandha**
