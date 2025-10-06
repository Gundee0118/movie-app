import axios from "axios";

const API_TOKEN = process.env.NEXT_PUBLIC_TMDB_API_TOKEN;

export const getTopRatedApi = async () => {
  try {
    const result = await axios.get(
      `https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return result?.data;
  } catch (error) {
    console.error("GetTopRatedApi Error:", error);
    return null;
  }
};