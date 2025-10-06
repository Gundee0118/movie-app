import axios from "axios";

const API_TOKEN = process.env.NEXT_PUBLIC_TMDB_API_TOKEN;

type ParamsType = {
  params: {
    movieId: string;
  };
};

export const getTrailerApi = async ({ params }: ParamsType) => {
  const { movieId } = params;
  const result = await axios.get(
    `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_TOKEN}`,
      },
    }
  );
  return result?.data;
};