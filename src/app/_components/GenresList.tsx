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
export const GenresList = () => {
  const [genre, setGenre] = useState<GenresType[]>([]);

  useEffect(() => {
    const nowPlaying = async () => {
      try {
        const responseGenres = await getGenresApi();
        setGenre(responseGenres?.genres || []);
      } catch (error) {
        console.error("GenresList Error:", error);
      }
    };
    nowPlaying();
  }, []);

  return (
    <div className="flex flex-wrap gap-2">
      {genre?.map((el) => {
        return (
          <Link key={el.id} href={`/genres/${el.id}`}>
            <Button
              className="bg-white dark:bg-gray-800 h-8 text-xs hover:bg-gray-100 dark:hover:bg-gray-700"
              variant={"outline"}
            >
              {el.name} <ChevronRight className="w-3 h-3 ml-1" />
            </Button>
          </Link>
        );
      })}
    </div>
  );
};
