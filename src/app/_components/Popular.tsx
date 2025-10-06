"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MovieCard } from "./MovieCard";
import { HeaderMovie } from "./HeaderMovie";
import { getPopularApi } from "@/hooks/GetPopularApi";

export type popularDataType = {
  vote_average: number;
  original_title: string;
  poster_path: string;
  id: number;
};
export const Popular = () => {
  const router = useRouter();
  const routerHandler = (path: string) => {
    router.push(path);
  };
  const [popular, setPopular] = useState<popularDataType[]>([]);

  useEffect(() => {
    const popularData = async () => {
      try {
        const data = await getPopularApi();
        if (data && data.results) {
          const firstTen = data.results.slice(0, 10);
          setPopular(firstTen);
        }
      } catch (error) {
        console.error("Popular Error:", error);
      }
    };
    popularData();
  }, []);

  if (!popular || popular.length === 0) {
    return null;
  }

  return (
    <div className="w-full">
      <HeaderMovie title="Popular" seeMoreLink="/popular" />
      <div className="py-4 px-6 md:px-12 grid mx-auto grid-cols-2 md:grid-cols-5 gap-2 md:gap-3 max-w-[1400px]">
        {popular.map((data, index) => (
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
