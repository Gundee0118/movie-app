import axios from "axios";

const API_TOKEN = process.env.NEXT_PUBLIC_TMDB_API_TOKEN;

export const getGenresMovieApi = async (genreIds: string, page: number) => {
  try {
    const result = await axios.get(
      `https://api.themoviedb.org/3/discover/movie?language=en&with_genres=${genreIds}&page=${page}`,
      {
        headers: {
          Authorization: `Bearer ${API_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );
    return result?.data;
  } catch (error) {
    console.error("GetGenresMovieApi Error:", error);
    return null;
  }
};