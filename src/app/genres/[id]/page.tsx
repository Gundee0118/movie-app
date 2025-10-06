"use client";
import { GenresPage } from "@/app/_components/GenresPage";
import { useEffect, useState } from "react";
import { getGenresMovieApi } from "@/hooks/GetGenresMovieApi";
import { DetailsType } from "@/app/_components/Detail";
import { Loader2 } from "lucide-react";
import { use } from "react";

export interface GenresPageProps {
  params: Promise<{
    id: string;
  }>;
}

const Genres = ({ params }: GenresPageProps) => {
  const { id } = use(params);
  const [genreMovie, setGenreMovie] = useState<DetailsType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const GenreDetail = async () => {
      try {
        setLoading(true);
        const responseGenresDetail = await getGenresMovieApi(id, 1);
        setGenreMovie(responseGenresDetail?.results || []);
      } catch (error) {
        console.error("Genre Detail Error:", error);
      } finally {
        setLoading(false);
      }
    };

    GenreDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-gray-600 dark:text-gray-400" />
      </div>
    );
  }

  return (
    <div>
      <GenresPage genreMovie={genreMovie} genresId={id} />
    </div>
  );
};

export default Genres;
