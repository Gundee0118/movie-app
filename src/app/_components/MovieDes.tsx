import { Button } from "@/components/ui/button";
import { Rank } from "./Rank";
import { Play } from "lucide-react";
import { UpcomingMovies } from "./CarouselCard";

type MovieDesType = {
  upcoming: UpcomingMovies[];
  index: number;
};

export const MovieDescription = ({ upcoming, index }: MovieDesType) => {
  return (
    <>
      {/* Mobile: Description below image */}
      <div className="md:hidden bg-white dark:bg-gray-900 p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <p className="text-[10px] text-gray-600 dark:text-gray-400 mb-1">
              Now Playing:
            </p>
            <h2 className="text-base font-bold text-gray-900 dark:text-white line-clamp-1">
              {upcoming[index].title}
            </h2>
          </div>
          <Rank voteAverage={upcoming[index].vote_average} size="sm" />
        </div>
        <p className="text-[10px] text-gray-700 dark:text-gray-300 line-clamp-3 leading-relaxed mb-3">
          {upcoming[index].overview}
        </p>
        <Button
          className="bg-gray-900 hover:bg-gray-800 text-white border-0 w-auto flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold"
          variant={"outline"}
        >
          <Play className="w-3 h-3" /> Watch Trailer
        </Button>
      </div>

      {/* Desktop: Overlay on image */}
      <div className="hidden md:block absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
        <div className="absolute bottom-12 left-12 flex flex-col items-start gap-4 text-white max-w-[500px]">
          <div>
            <p className="text-sm font-medium opacity-80">Now Playing:</p>
            <h2 className="text-4xl lg:text-5xl font-bold mt-2 line-clamp-2">
              {upcoming[index].title}
            </h2>
          </div>
          <Rank
            voteAverage={upcoming[index].vote_average}
            size="md"
            isWhite={true}
          />
          <p className="text-sm lg:text-base line-clamp-3 opacity-80">
            {upcoming[index].overview}
          </p>
          <Button
            className="bg-white/95 hover:bg-white text-gray-900 border-0 w-auto flex items-center gap-2 px-6 py-3 rounded-md text-base font-semibold shadow-md"
            variant={"outline"}
          >
            <Play className="w-4 h-4" /> Watch Trailer
          </Button>
        </div>
      </div>
    </>
  );
};
