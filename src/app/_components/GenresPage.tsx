"use client";
import { DetailsType } from "./Detail";
import { MovieCard } from "./MovieCard";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getGenresApi } from "@/hooks/GetGenresApi";
import { useRouter } from "next/navigation";

interface PropsType {
  genreMovie: DetailsType[];
  genresId: string;
}

type GenreType = {
  id: number;
  name: string;
};

export const GenresPage = ({ genreMovie, genresId }: PropsType) => {
  const router = useRouter();
  const [genres, setGenres] = useState<GenreType[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await getGenresApi();
        setGenres(response?.genres || []);
      } catch (error) {
        console.error("Genres fetch error:", error);
      }
    };
    fetchGenres();
  }, []);

  const selectedGenre = genres.find((g) => g.id.toString() === genresId);
  const totalPages = Math.ceil(genreMovie.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentMovies = genreMovie.slice(startIndex, startIndex + itemsPerPage);

  const handleMovieClick = (movieId: number) => {
    router.push(`/details/${movieId}`);
  };

  return (
    <div className="w-full px-4 py-6 md:py-8">
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-6 max-w-[1600px] mx-auto">
        {/* Left side - Genre Filter */}
        <div className="lg:w-[240px] flex-shrink-0">
          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">
            Genres
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
            See lists of movies by genre
          </p>
          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <Link key={genre.id} href={`/genres/${genre.id}`}>
                <Button
                  variant={
                    genre.id.toString() === genresId ? "default" : "outline"
                  }
                  className={`h-8 text-xs ${
                    genre.id.toString() === genresId
                      ? "bg-gray-900 text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900"
                      : "bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  {genre.name} <ChevronRight className="w-3 h-3 ml-1" />
                </Button>
              </Link>
            ))}
          </div>
        </div>

        {/* Right side - Movies Grid */}
        <div className="flex-1 min-w-0">
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {selectedGenre?.name || "Movies"}
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {genreMovie.length} titles in &quot;
              {selectedGenre?.name || "Genre"}&quot;
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 md:gap-3">
            {currentMovies.map((movie) => (
              <div
                key={movie.id}
                onClick={() => handleMovieClick(movie.id)}
                className="cursor-pointer"
              >
                <MovieCard
                  voteAverage={movie.vote_average}
                  posterPath={movie.poster_path}
                  title={movie.original_title}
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
                {currentPage}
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
        </div>
      </div>
    </div>
  );
};
