import axios from "axios";

const API_TOKEN = process.env.NEXT_PUBLIC_TMDB_API_TOKEN;

export const getGenresApi = async () => {
  try {
    const result = await axios.get(
      `https://api.themoviedb.org/3/genre/movie/list?language=en`,
      {
        headers: {
          Authorization: `Bearer ${API_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );
    return result?.data;
  } catch (error) {
    console.error("GetGenresApi Error:", error);
    return null;
  }
};
