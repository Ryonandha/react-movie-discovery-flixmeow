import axios from "axios";

const apiKey = import.meta.env.VITE_APIKEY;
const baseUrl = import.meta.env.VITE_BASEURL;

export const getMovieList = async () => {
  try {
    const movie = await axios.get(`${baseUrl}/movie/popular?page=1&api_key=${apiKey}`);
    console.log("Data Film Masuk:", movie.data.results); // Cek di Console nanti
    return movie.data.results;
  } catch (error) {
    console.error("Gagal ambil data film:", error);
    return []; // Kembalikan array kosong biar gak error map
  }
};

export const searchMovie = async (q) => {
  try {
    const search = await axios.get(`${baseUrl}/search/movie?query=${q}&page=1&api_key=${apiKey}`);
    return search.data.results;
  } catch (error) {
    console.error("Gagal cari film:", error);
    return [];
  }
};
