"use client";
import * as React from "react";
import Image from "next/image";
import { Rank } from "./Rank";
export type Props = {
  posterPath: string;
  voteAverage: number;
  title: string;
};

export function MovieCard({ posterPath, voteAverage, title }: Props) {
  return (
    <div className="w-full hover:bg-gray-200 dark:hover:bg-gray-700 rounded-md bg-gray-100 dark:bg-gray-800 transition-colors overflow-hidden">
      <div className="relative w-full aspect-[2/3]">
        <Image
          src={`https://image.tmdb.org/t/p/w500${posterPath}`}
          alt={title || "movie"}
          fill
          className="rounded-t-md object-cover"
          sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
        />
      </div>
      <div className="p-2">
        <Rank voteAverage={voteAverage} size="sm" />
        <p className="text-xs md:text-sm text-gray-900 dark:text-white mt-1 line-clamp-2 font-medium">
          {title}
        </p>
      </div>
    </div>
  );
}
