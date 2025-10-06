import Image from "next/image";
import { DetailsType } from "./Detail";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import { Rank } from "./Rank";
import { Trailer } from "./Trailer";

interface Props {
  detail: DetailsType | undefined;
  handleClick?: () => void;
  trailer?: { key: string | number }[];
  trailerIsOpen: boolean;
  onTrailerClose: () => void;
}

export const DetailMDsize = ({
  handleClick,
  detail,
  trailer,
  trailerIsOpen,
  onTrailerClose,
}: Props) => {
  const formatRuntime = (minutes: number | undefined) => {
    if (!minutes) return "N/A";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <div className="hidden md:grid grid-cols-1 py-4 px-4 gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
            {detail?.original_title}
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {detail?.release_date} · PG · {formatRuntime(detail?.runtime)}
          </p>
        </div>
        <div className="flex flex-col items-center gap-1">
          <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
            Rating
          </p>
          <Rank voteAverage={detail?.vote_average} size="lg" />
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {detail?.vote_count
              ? `${(detail.vote_count / 1000).toFixed(1)}k`
              : "0"}
          </p>
        </div>
      </div>
      <div className="flex gap-8">
        <div>
          <Image
            src={`https://image.tmdb.org/t/p/original/${detail?.poster_path}`}
            alt="postpic"
            width={290}
            height={428}
          />
        </div>
        <div className=" object-cover relative  border-1">
          <div>
            <Image
              src={`https://image.tmdb.org/t/p/original/${detail?.backdrop_path}`}
              alt="movie1"
              width={760}
              height={428}
            />
          </div>
          <Trailer
            trailerId={trailer?.[0]?.key}
            isOpen={trailerIsOpen}
            onClose={onTrailerClose}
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
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap">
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
  );
};
