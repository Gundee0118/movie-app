"use client";
import { Button } from "@/components/ui/button";
import { getGenresApi } from "@/hooks/GetGenresApi";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
export type GenresType = {
  id: number;
  name: string;
};

interface GenresProps {
  onClose?: () => void;
}

export const Genres = ({ onClose }: GenresProps) => {
  const [genre, setGenre] = useState<GenresType[]>([]);

  useEffect(() => {
    const nowPlaying = async () => {
      const responseGenres = await getGenresApi();
      setGenre(responseGenres?.genres);
    };
    nowPlaying();
  }, []);

  return (
    <div className="absolute left-0 top-12 z-50 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg py-6 px-6 w-[335px] md:w-[577px] max-h-[500px] overflow-y-auto">
      <div className="flex flex-col gap-3 mb-4">
        <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
          Genres
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          See lists of movies by genre
        </p>
        <div className="border-t border-gray-200 dark:border-gray-700"></div>
      </div>
      <div className="flex flex-wrap gap-2">
        {genre?.map((el) => {
          return (
            <Link key={el.id} href={`/genres/${el.id}`} onClick={onClose}>
              <Button
                className="bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 h-9 text-sm"
                variant={"outline"}
              >
                {el.name} <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
