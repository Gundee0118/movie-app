"use client";
export type RankProps = {
  voteAverage?: number;
  size?: "sm" | "md" | "lg";
  isWhite?: boolean;
};
export const Rank = ({ voteAverage, size = "md", isWhite = false }: RankProps) => {
  const sizeClasses = {
    sm: "text-xs",
    md: "text-sm md:text-base",
    lg: "text-lg md:text-xl",
  };

  return (
    <p
      className={`${sizeClasses[size]} font-medium ${
        isWhite ? "text-white" : "text-gray-900 dark:text-white"
      } flex items-center gap-1`}
    >
      <span>⭐️</span>
      <span>{(voteAverage ?? 0).toFixed(1)}/10</span>
    </p>
  );
};
