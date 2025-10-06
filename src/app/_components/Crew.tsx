"use client";
import { useEffect, useState } from "react";
import { getCrewApi } from "@/hooks/GetCrewApi";

export type crewDataType = {
  cast: {
    name: string;
  }[];
  crew: {
    job: string;
    name: string;
  }[];
};

export const CrewData = ({ movieId }: { movieId: string }) => {
  const [crewData, setCrewData] = useState<crewDataType>();

  useEffect(() => {
    const fetchCrew = async () => {
      try {
        const responseCrew = await getCrewApi(movieId);
        setCrewData(responseCrew);
      } catch (error) {
        console.error("Crew fetch error:", error);
      }
    };
    fetchCrew();
  }, [movieId]);

  // Get director
  const director = crewData?.crew?.find((member) => member.job === "Director");

  // Get writers (Screenplay, Writer, Story)
  const writers = crewData?.crew
    ?.filter(
      (member) =>
        member.job === "Screenplay" ||
        member.job === "Writer" ||
        member.job === "Story"
    )
    .slice(0, 3);

  // Get top cast (stars)
  const stars = crewData?.cast?.slice(0, 3);

  return (
    <div className="flex flex-col gap-3 py-4 px-4 max-w-[800px]">
      {/* Director */}
      <div className="flex gap-6 md:gap-12">
        <h6 className="text-sm font-semibold text-gray-900 dark:text-white min-w-[80px]">
          Director
        </h6>
        <p className="text-sm text-gray-700 dark:text-gray-300">
          {director?.name || "N/A"}
        </p>
      </div>
      <div className="border-t border-gray-200 dark:border-gray-700"></div>

      {/* Writers */}
      <div className="flex gap-6 md:gap-12">
        <h6 className="text-sm font-semibold text-gray-900 dark:text-white min-w-[80px]">
          Writers
        </h6>
        <p className="text-sm text-gray-700 dark:text-gray-300">
          {writers && writers.length > 0
            ? writers.map((w) => w.name).join(" · ")
            : "N/A"}
        </p>
      </div>
      <div className="border-t border-gray-200 dark:border-gray-700"></div>

      {/* Stars */}
      <div className="flex gap-6 md:gap-12">
        <h6 className="text-sm font-semibold text-gray-900 dark:text-white min-w-[80px]">
          Stars
        </h6>
        <p className="text-sm text-gray-700 dark:text-gray-300">
          {stars && stars.length > 0
            ? stars.map((s) => s.name).join(" · ")
            : "N/A"}
        </p>
      </div>
      <div className="border-t border-gray-200 dark:border-gray-700"></div>
    </div>
  );
};
