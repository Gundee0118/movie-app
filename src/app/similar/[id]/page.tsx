"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSimilarApi } from "@/hooks/GetSimilarApi";
import { MovieCard } from "../../_components/MovieCard";
import { Loader2 } from "lucide-react";

type SimilarMovie = {
  id: number;
  vote_average: number;
  title: string;
  original_title: string;
  poster_path: string;
};

export default function SimilarPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { id } = use(params);
  const [movies, setMovies] = useState<SimilarMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const response = await getSimilarApi(id);
        if (response && response.results) {
          setMovies(response.results);
        }
      } catch (error) {
        console.error("Similar Page Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [id]);

  const totalPages = Math.ceil(movies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentMovies = movies.slice(startIndex, startIndex + itemsPerPage);

  const handleMovieClick = (movieId: number) => {
    router.push(`/details/${movieId}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-gray-600 dark:text-gray-400" />
      </div>
    );
  }

  return (
    <div className="w-full px-6 md:px-12 py-6 md:py-8">
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">
          More like this
        </h1>

        {movies.length === 0 ? (
          <div className="flex items-center justify-center min-h-[40vh]">
            <p className="text-gray-600 dark:text-gray-400">
              No similar movies found
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-3">
              {currentMovies.map((movie) => (
                <div
                  key={movie.id}
                  onClick={() => handleMovieClick(movie.id)}
                  className="cursor-pointer"
                >
                  <MovieCard
                    voteAverage={movie.vote_average}
                    posterPath={movie.poster_path}
                    title={movie.title || movie.original_title}
                  />
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-8">
                <button
                  onClick={() => {
                    setCurrentPage((prev) => Math.max(1, prev - 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  disabled={currentPage === 1}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {currentPage} / {totalPages}
                </span>
                <button
                  onClick={() => {
                    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
