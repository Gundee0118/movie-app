import { CarouselCard } from "../app/_components/CarouselCard";
import { Popular } from "./_components/Popular";
import { TopRated } from "./_components/TopRated";
import { Upcoming } from "./_components/Upcoming";

export default function Home() {
  return (
    <div className="w-full">
      <CarouselCard />
      <Upcoming />
      <TopRated />
      <Popular />
    </div>
  );
}
