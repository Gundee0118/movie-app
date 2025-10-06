import axios from "axios";

const API_TOKEN = process.env.NEXT_PUBLIC_TMDB_API_TOKEN;

export const getCrewApi = async (id: string) => {
  try {
    const result = await axios.get(
      `https://api.themoviedb.org/3/movie/${id}/credits?language=en-US`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return result?.data;
  } catch (error) {
    console.error("GetCrewApi Error:", error);
    return null;
  }
};
