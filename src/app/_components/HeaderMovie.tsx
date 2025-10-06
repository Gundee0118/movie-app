"use client";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

type HeaderMovieProps = {
  title?: string;
  seeMoreLink?: string;
};

export const HeaderMovie = ({
  title = "Movies",
  seeMoreLink,
}: HeaderMovieProps) => {
  return (
    <div className="flex w-full justify-between items-center py-3 md:py-4 px-6 md:px-12 max-w-[1400px] mx-auto">
      <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
        {title}
      </h3>
      {seeMoreLink && (
        <Link href={seeMoreLink}>
          <button className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
            See more
            <ArrowRight className="w-4 h-4" />
          </button>
        </Link>
      )}
    </div>
  );
};
