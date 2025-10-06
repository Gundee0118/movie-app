import axios from "axios";

const API_TOKEN = process.env.NEXT_PUBLIC_TMDB_API_TOKEN;

export const getHeroApi = async () => {
  try {
    const result = await axios.get(
      `https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1`,
      {
        headers: {
          Authorization: `Bearer ${API_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );
    return result?.data;
  } catch (error) {
    console.error("GetHeroApi Error:", error);
    return null;
  }
};