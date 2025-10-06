"use client";
import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import Autoplay from "embla-carousel-autoplay";
import { getHeroApi } from "@/hooks/GetHeroApi";
import { useState, useEffect } from "react";
import { Rank } from "./Rank";
import { getTrailerApi } from "@/hooks/GetTrailerApi";
import { Trailer } from "./Trailer";

export type UpcomingMovies = {
  adult: boolean;
  backdrop_path: string;
  id: number;
  title: string;
  overview: string;
  vote_average: number;
};

export const CarouselCard = () => {
  const [upcoming, setUpcoming] = useState<UpcomingMovies[]>([]);
  const [loading, setLoading] = useState(true);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [trailerKey, setTrailerKey] = useState<string>("");
  const [trailers, setTrailers] = useState<{ [key: number]: string }>({});

  useEffect(() => {
    const nowPlaying = async () => {
      try {
        setLoading(true);
        const response = await getHeroApi();
        if (response && response.results) {
          const firstFive = response.results.slice(0, 5);
          setUpcoming(firstFive);

          // Fetch trailers for each movie
          const trailerPromises = firstFive.map(
            async (movie: UpcomingMovies) => {
              const trailerResponse = await getTrailerApi({
                params: { movieId: movie.id.toString() },
              });
              return { id: movie.id, key: trailerResponse?.results?.[0]?.key };
            }
          );

          const trailerResults = await Promise.all(trailerPromises);
          const trailerMap: { [key: number]: string } = {};
          trailerResults.forEach((t) => {
            if (t.key) trailerMap[t.id] = t.key;
          });
          setTrailers(trailerMap);
        }
      } catch (error) {
        console.error("CarouselCard Error:", error);
      } finally {
        setLoading(false);
      }
    };
    nowPlaying();
  }, []);

  const handleWatchTrailer = (movieId: number) => {
    const key = trailers[movieId];
    if (key) {
      setTrailerKey(key);
      setTrailerOpen(true);
    }
  };

  if (loading) {
    return (
      <div className="w-screen h-[280px] sm:h-[400px] md:h-[600px] lg:h-[700px] flex items-center justify-center bg-gray-100 dark:bg-gray-800">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 dark:border-gray-100"></div>
      </div>
    );
  }

  if (!upcoming || upcoming.length === 0) {
    return null;
  }

  return (
    <div>
      <Carousel
        plugins={[
          Autoplay({
            delay: 3000,
          }),
        ]}
        className="w-screen"
      >
        <CarouselContent className="w-full">
          {upcoming.map((data, index) => (
            <CarouselItem key={index}>
              <div className="w-full relative">
                {/* Image */}
                <div className="w-full h-[280px] sm:h-[400px] md:h-[600px] lg:h-[700px] relative">
                  <Image
                    src={`https://image.tmdb.org/t/p/original/${data.backdrop_path}`}
                    alt={data.title || "Movie backdrop"}
                    fill
                    className="object-cover"
                    priority
                    sizes="100vw"
                  />
                  {/* Desktop: Overlay on image */}
                  <div className="hidden md:block absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-20">
                    <div className="absolute bottom-12 left-12 flex flex-col items-start gap-4 text-white max-w-[500px]">
                      <div>
                        <p className="text-sm font-medium opacity-80">
                          Now Playing:
                        </p>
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
                        onClick={() => handleWatchTrailer(data.id)}
                        className="bg-white/95 hover:bg-white text-gray-900 border-0 w-auto flex items-center gap-2 px-6 py-3 rounded-md text-base font-semibold shadow-md disabled:opacity-50"
                        variant={"outline"}
                        disabled={!trailers[data.id]}
                      >
                        <Play className="w-4 h-4" /> Watch Trailer
                      </Button>
                    </div>
                  </div>
                </div>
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
                    <Rank
                      voteAverage={upcoming[index].vote_average}
                      size="sm"
                    />
                  </div>
                  <p className="text-[10px] text-gray-700 dark:text-gray-300 line-clamp-3 leading-relaxed mb-3">
                    {upcoming[index].overview}
                  </p>
                  <Button
                    onClick={() => handleWatchTrailer(data.id)}
                    className="bg-gray-900 hover:bg-gray-800 text-white border-0 w-auto flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold disabled:opacity-50"
                    variant={"outline"}
                    disabled={!trailers[data.id]}
                  >
                    <Play className="w-3 h-3" /> Watch Trailer
                  </Button>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex absolute left-8 top-[40%] -translate-y-1/2 z-30 bg-white/90 hover:bg-white shadow-lg" />
        <CarouselNext className="hidden md:flex absolute right-8 top-[40%] -translate-y-1/2 z-30 bg-white/90 hover:bg-white shadow-lg" />
      </Carousel>
      <Trailer
        trailerId={trailerKey}
        isOpen={trailerOpen}
        onClose={() => setTrailerOpen(false)}
      />
    </div>
  );
};
