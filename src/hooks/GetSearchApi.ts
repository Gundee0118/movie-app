import axios from "axios";

const API_TOKEN = process.env.NEXT_PUBLIC_TMDB_API_TOKEN;

export const getSearchApi = async (searchValue: string, pageNumber: number) => {
  try {
    const result = await axios.get(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
        searchValue
      )}&language=en-US&page=${pageNumber}`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
      }
    );
    return result?.data;
  } catch (error) {
    console.error("GetSearchApi Error:", error);
    return null;
  }
};