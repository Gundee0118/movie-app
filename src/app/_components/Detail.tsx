"use client";

import { Button } from "@/components/ui/button";
import { Rank } from "./Rank";
import { Play } from "lucide-react";
import Image from "next/image";
import { getDetailsApi } from "@/hooks/GetDetailsApi";
import { useEffect, useState } from "react";
import { CrewData } from "./Crew";
import { useRouter } from "next/navigation";
import { Similar } from "./Similar";
import { Trailer } from "./Trailer";
import { getTrailerApi } from "@/hooks/GetTrailerApi";
import { DetailMDsize } from "./DetailMDsize";

export type DetailsType = {
  id: number;
  vote_average: number;
  vote_count?: number;
  title?: string;
  original_title: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  runtime: number;
  overview: string;
  genres: {
    id: number;
    name: string;
  }[];
};
type TrailerType = {
  key: number;
};
export const Detail = ({ movieId }: { movieId: string }) => {
  const router = useRouter();
  const routerHandler = (path: string) => {
    router.push(path);
  };
  const [detail, setDetail] = useState<DetailsType>();
  const [trailer, setTrailer] = useState<TrailerType[]>([]);
  const [trailerIsClicked, setTrailerIsClicked] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const nowPlaying = async () => {
      try {
        setLoading(true);
        const response = await getDetailsApi(movieId);
        const responseTrailer = await getTrailerApi({
          params: { movieId: movieId },
        });
        setDetail(response);
        setTrailer(responseTrailer?.results || []);
      } catch (error) {
        console.error("Detail fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    nowPlaying();
  }, [movieId]);

  const handleClick = () => {
    setTrailerIsClicked((prev) => !prev);
  };

  // Format runtime: 148 → "2h 28m"
  const formatRuntime = (minutes: number | undefined) => {
    if (!minutes) return "N/A";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  // Format vote count: 37000 → "37k"
  const formatVoteCount = (count: number | undefined) => {
    if (!count) return "0";
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 dark:border-gray-100"></div>
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="flex items-center justify-center min-h-[400px] text-gray-500">
        <p>Movie details not available</p>
      </div>
    );
  }

  return (
    <div className="border-1 gap-4 grid grid-cols-1 py-4 px-4 ">
      {/* <div className="absolute z-10 translate-x-100"></div> */}
      <DetailMDsize
        detail={detail}
        handleClick={handleClick}
        trailer={trailer}
        trailerIsOpen={trailerIsClicked}
        onTrailerClose={() => setTrailerIsClicked(false)}
      />
      <div className="md:hidden">
        <div className="flex gap-2 justify-between items-center">
          <div>
            <h1 className="text-[26px] text-[#09090B]">
              {detail?.original_title}
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {detail?.release_date} · PG · {formatRuntime(detail?.runtime)}
            </p>
          </div>
          <div className="flex flex-col items-center gap-1">
            <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
              Rating
            </p>
            <Rank voteAverage={detail?.vote_average} size="lg" />
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {formatVoteCount(detail?.vote_count)}
            </p>
          </div>
        </div>
        <div className="h-[211px] object-cover relative  border-1">
          <Image
            src={`https://image.tmdb.org/t/p/original/${detail?.backdrop_path}`}
            alt="backpic"
            width={375}
            height={216}
          />
          <Trailer
            trailerId={trailer?.[0]?.key}
            isOpen={trailerIsClicked}
            onClose={() => setTrailerIsClicked(false)}
          />
          <div className=" flex gap-2 justify-center items-center absolute top-40">
            <Button
              className="bg-white w-[40px] h-[40px] rounded-full disabled:opacity-50"
              variant={"outline"}
              onClick={handleClick}
              disabled={!trailer || trailer.length === 0}
            >
              <Play />
            </Button>
            <p className="text-white text-sm">Play trailer</p>
            <p className="text-white text-sm">
              {formatRuntime(detail?.runtime)}
            </p>
          </div>
        </div>
        <div className="flex gap-6 py-4 px-4">
          <div>
            <Image
              src={`https://image.tmdb.org/t/p/original/${detail?.poster_path}`}
              alt="movie1"
              width={100}
              height={148}
              className=""
            />
          </div>
          <div>
            <div className="flex flex-wrap gap-2 py-4 px-4">
              {detail?.genres.map((el) => {
                return (
                  <div key={el.id}>
                    <Button
                      className="bg-white w-cover h-[30px] rounded-md"
                      variant={"outline"}
                    >
                      {el.name}
                    </Button>
                  </div>
                );
              })}
            </div>
            <div>{detail?.overview}</div>
          </div>
        </div>
      </div>
      <CrewData movieId={movieId} />
      <Similar routerHandler={routerHandler} similarMovieId={movieId} />
    </div>
  );
};
