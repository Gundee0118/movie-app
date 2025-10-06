"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getSearchApi } from "@/hooks/GetSearchApi";
import { MovieCard } from "../_components/MovieCard";
import { GenresList } from "../_components/GenresList";
import { Loader2 } from "lucide-react";

export type SearchMovieType = {
  id: number;
  vote_average: number;
  title: string;
  original_title: string;
  poster_path: string;
};

function SearchPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q") || "";
  const [searchResults, setSearchResults] = useState<SearchMovieType[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!query) {
        setSearchResults([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await getSearchApi(query, 1);
        if (response && response.results) {
          setSearchResults(response.results);
        }
      } catch (error) {
        console.error("Search Page Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
    setCurrentPage(1); // Reset to page 1 when search query changes
  }, [query]);

  const handleMovieClick = (movieId: number) => {
    router.push(`/details/${movieId}`);
  };

  // Pagination logic
  const totalPages = Math.ceil(searchResults.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentMovies = searchResults.slice(startIndex, endIndex);

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-gray-600 dark:text-gray-400" />
      </div>
    );
  }

  return (
    <div className="w-full px-4 py-6 md:py-8">
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-6 max-w-[1600px] mx-auto">
        {/* Left side - Search Results */}
        <div className="flex-1">
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Search results
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {searchResults.length} results for &quot;{query}&quot;
            </p>
          </div>

          {searchResults.length === 0 ? (
            <>
              <div className="flex items-center justify-center min-h-[150px] md:min-h-[200px] border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
                  No results found.
                </p>
              </div>

              {/* Pagination - disabled state */}
              <div className="flex justify-center items-center gap-4 mt-8 opacity-50">
                <button
                  disabled
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  1
                </span>
                <button
                  disabled
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
                {currentMovies.map((movie) => (
                  <div
                    key={movie.id}
                    onClick={() => handleMovieClick(movie.id)}
                    className="cursor-pointer"
                  >
                    <MovieCard
                      voteAverage={movie.vote_average}
                      posterPath={movie.poster_path}
                      title={movie.original_title || movie.title}
                    />
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-8">
                  <button
                    onClick={handlePrevious}
                    disabled={currentPage === 1}
                    className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {currentPage} / {totalPages}
                  </span>
                  <button
                    onClick={handleNext}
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

        {/* Right side - Genre List */}
        <div className="lg:w-[240px] flex-shrink-0">
          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">
            Search by genre
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
            See lists of movies by genre
          </p>
          <GenresList />
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="w-8 h-8 animate-spin text-gray-600 dark:text-gray-400" />
        </div>
      }
    >
      <SearchPageContent />
    </Suspense>
  );
}
