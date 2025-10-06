"use client";
import Image from "next/image";
import { Rank } from "./Rank";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction } from "react";

export type SearchMovieType = {
  id: number;
  vote_average: number;
  title: string;
  original_title: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  runtime?: number;
  overview: string;
};

export const SearchCard = ({
  search,
  searchData,
  handleClick,
}: {
  searchData: SearchMovieType[];
  search: string;
  handleClick: Dispatch<SetStateAction<string>>;
}) => {
  const router = useRouter();
  const routerHandler = (path: string) => {
    handleClick("");
    router.push(path);
  };

  if (!searchData || searchData.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl p-6 md:p-8">
        <div className="flex flex-col items-center justify-center gap-2 text-center">
          <p className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">
            No results found
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Try searching for a different movie
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-2xl overflow-hidden">
      {searchData?.slice(0, 5).map((el, index) => {
        // Format release date
        const releaseYear = el.release_date
          ? new Date(el.release_date).getFullYear()
          : "N/A";

        return (
          <div
            className="flex gap-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 p-3 cursor-pointer transition-all border-b border-gray-100 dark:border-gray-800 last:border-b-0 active:bg-gray-100 dark:active:bg-gray-700 group min-h-[115px]"
            key={el.id || index}
            onClick={() => routerHandler(`/details/${el.id}`)}
          >
            {/* Movie Poster */}
            <div className="flex-shrink-0 w-[70px]">
              <Image
                src={
                  el.poster_path
                    ? `https://image.tmdb.org/t/p/w200${el.poster_path}`
                    : "/movie.jpg"
                }
                width={70}
                height={105}
                className="rounded-md object-cover w-full h-auto shadow-md"
                alt={el.original_title || "Movie poster"}
              />
            </div>

            {/* Movie Info - Horizontal Layout */}
            <div className="flex flex-col justify-between flex-1 min-w-0 py-0.5">
              {/* Left: Title + Rating (flex column) */}
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {el.original_title || el.title}
                </h3>
                <div className="flex items-center">
                  <Rank voteAverage={el.vote_average} size="sm" />
                </div>
              </div>

              {/* Right: Year + See more (flex column) */}
              <div className="flex flex-row justify-between items-center w-full">
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                  {releaseYear}
                </span>
                <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <span className="font-medium whitespace-nowrap">
                    See more
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Show more results indicator */}
      <div
        onClick={(e) => {
          e.stopPropagation();
          window.location.href = `/search?q=${encodeURIComponent(search)}`;
        }}
        className="p-3 text-center border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"
      >
        <p className="text-xs font-medium text-gray-700 dark:text-gray-300">
          {searchData.length > 5 ? (
            <>
              <span className="text-blue-600 dark:text-blue-400">
                See all results for &quot;{search}&quot;
              </span>
            </>
          ) : (
            <>
              Showing {searchData.length}{" "}
              {searchData.length === 1 ? "result" : "results"} for &quot;
              {search}&quot;
            </>
          )}
        </p>
      </div>
    </div>
  );
};
