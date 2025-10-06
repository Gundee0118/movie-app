"use client";

import { getTopRatedApi } from "@/hooks/GetTopRatedApi";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MovieCard } from "./MovieCard";
import { HeaderMovie } from "./HeaderMovie";

export type topRatedType = {
  vote_average: number;
  original_title: string;
  poster_path: string;
  id: number;
};
export const TopRated = () => {
  const router = useRouter();
  const routerHandler = (path: string) => {
    router.push(path);
  };
  const [topRated, setTopRated] = useState<topRatedType[]>([]);

  useEffect(() => {
    const fetchTopRated = async () => {
      try {
        const data = await getTopRatedApi();
        if (data && data.results) {
          const firstTen = data.results.slice(0, 10);
          setTopRated(firstTen);
        }
      } catch (error) {
        console.error("TopRated Error:", error);
      }
    };
    fetchTopRated();
  }, []);

  if (!topRated || topRated.length === 0) {
    return null;
  }

  return (
    <div className="w-full">
      <HeaderMovie title="Top Rated" seeMoreLink="/top-rated" />
      <div className="py-4 px-6 md:px-12 grid mx-auto grid-cols-2 md:grid-cols-5 gap-2 md:gap-3 max-w-[1400px]">
        {topRated.map((data, index) => (
          <div
            key={index}
            onClick={() => routerHandler(`/details/${data.id}`)}
            className="cursor-pointer"
          >
            <MovieCard
              voteAverage={data.vote_average}
              posterPath={data.poster_path}
              title={data.original_title}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
