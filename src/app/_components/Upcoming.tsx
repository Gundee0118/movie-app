"use client";
import { useEffect, useState } from "react";
import { MovieCard } from "./MovieCard";
import { getUpComingApi } from "@/hooks/GetUpComingApi";
import { useRouter } from "next/navigation";
import { HeaderMovie } from "./HeaderMovie";

export type realUpcomingMovies = {
  vote_average: number;
  original_title: string;
  poster_path: string;
  id: number;
};

export const Upcoming = () => {
  const router = useRouter();
  const routerHandler = (path: string) => {
    router.push(path);
  };
  const [realUpComing, setRealUpComing] = useState<realUpcomingMovies[]>([]);

  useEffect(() => {
    const nowPlaying = async () => {
      try {
        const response = await getUpComingApi();
        if (response && response.results) {
          const firstTen = response.results.slice(0, 10);
          setRealUpComing(firstTen);
        }
      } catch (error) {
        console.error("Upcoming Error:", error);
      }
    };
    nowPlaying();
  }, []);

  if (!realUpComing || realUpComing.length === 0) {
    return null;
  }

  return (
    <div className="w-full">
      <HeaderMovie title="Upcoming" seeMoreLink="/upcoming" />
      <div className="grid mx-auto grid-cols-2 md:grid-cols-5 gap-2 md:gap-3 py-4 px-6 md:px-12 max-w-[1400px]">
        {realUpComing.map((data, index) => (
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
