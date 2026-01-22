import { useEffect, useState } from "react";
import { getMovieList, searchMovie } from "./api";

const App = () => {
  const [popularMovies, setPopularMovies] = useState([]);

  useEffect(() => {
    // Panggil fungsi ini saat website pertama kali dibuka
    getMovieList().then((result) => {
      setPopularMovies(result);
    });
  }, []);

  // Komponen Kecil untuk Daftar Film (agar rapi)
  // Komponen Kecil untuk Daftar Film (Versi Aman)
  const MovieList = () => {
    // 1. Cek apakah popularMovies itu ada datanya?
    if (!popularMovies || popularMovies.length === 0) {
      return <div className="text-white text-xl font-bold text-center col-span-full mt-10">Loading...</div>;
    }

    // 2. Kalau ada, baru di-map
    return popularMovies.map((movie, i) => {
      return (
        <div key={i} className="bg-gray-800 p-4 rounded-lg hover:scale-105 transition duration-300">
          <img
            className="w-full rounded-md mb-2 h-[300px] object-cover" // Tambah h-[300px] dan object-cover biar tinggi gambar seragam
            src={movie.poster_path ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}` : "https://via.placeholder.com/500x750?text=No+Image"} // Gambar pengganti jika null
            alt={movie.title}
          />
          <div className="text-white font-bold text-lg mb-1">{movie.title}</div>
          <div className="text-yellow-400 font-semibold text-sm">⭐ {movie.vote_average}</div>
          <div className="text-gray-400 text-xs mt-1">Rilis: {movie.release_date}</div>
        </div>
      );
    });
  };

  // Fungsi Pencarian
  const search = async (q) => {
    if (q.length > 3) {
      const query = await searchMovie(q);
      setPopularMovies(query);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen">
      {/* Header / Navbar */}
      <header className="bg-gray-800 p-6 flex flex-col md:flex-row justify-between items-center shadow-lg sticky top-0 z-50">
        <h1 className="text-4xl font-bold text-red-600 mb-4 md:mb-0 cursor-pointer" onClick={() => window.location.reload()}>
          Flixmeow 🎬
        </h1>
        <input placeholder="Cari film kesukaan..." className="bg-gray-700 text-white p-3 rounded-full w-full md:w-96 focus:outline-none focus:ring-2 focus:ring-red-500 transition" onChange={({ target }) => search(target.value)} />
      </header>

      {/* Grid Container Film */}
      <div className="container mx-auto p-6">
        <h2 className="text-white text-2xl font-bold mb-6 border-l-4 border-red-600 pl-3">Popular Movies</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <MovieList />
        </div>
      </div>
    </div>
  );
};

export default App;
