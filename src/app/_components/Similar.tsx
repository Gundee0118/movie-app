"use client";
import { useEffect, useState } from "react";
import { getSimilarApi } from "@/hooks/GetSimilarApi";
import { ArrowRight } from "lucide-react";
import { MovieCard } from "./MovieCard";
import Link from "next/link";

export type similarMovieType = {
  vote_average: number;
  original_title: string;
  poster_path: string;
  title: string;
  id: number;
};

export const Similar = ({
  routerHandler,
  similarMovieId,
}: {
  routerHandler: (_path: string) => void;
  similarMovieId: string;
}) => {
  const [similar, setSimilar] = useState<similarMovieType[]>([]);

  useEffect(() => {
    const fetchSimilar = async () => {
      try {
        const responseSimilar = await getSimilarApi(similarMovieId);
        setSimilar(responseSimilar?.results || []);
      } catch (error) {
        console.error("Similar movies error:", error);
      }
    };
    fetchSimilar();
  }, [similarMovieId]);

  if (!similar || similar.length === 0) {
    return null;
  }

  return (
    <div className="w-full px-6 md:px-12 py-6 max-w-[1400px] mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
          More like this
        </h3>
        <Link href={`/similar/${similarMovieId}`}>
          <button className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
            See more
            <ArrowRight className="w-4 h-4" />
          </button>
        </Link>
      </div>

      {/* Desktop: 5 columns */}
      <div className="hidden md:grid grid-cols-5 gap-2 md:gap-3">
        {similar.slice(0, 5).map((el) => (
          <div
            key={el.id}
            onClick={() => routerHandler(`/details/${el.id}`)}
            className="cursor-pointer"
          >
            <MovieCard
              posterPath={el.poster_path}
              voteAverage={el.vote_average}
              title={el.title || el.original_title}
            />
          </div>
        ))}
      </div>

      {/* Mobile: 2 columns */}
      <div className="grid grid-cols-2 gap-2 md:hidden">
        {similar.slice(0, 2).map((el) => (
          <div
            key={el.id}
            onClick={() => routerHandler(`/details/${el.id}`)}
            className="cursor-pointer"
          >
            <MovieCard
              posterPath={el.poster_path}
              voteAverage={el.vote_average}
              title={el.title || el.original_title}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
