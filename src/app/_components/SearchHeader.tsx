import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronDown, Search } from "lucide-react";

export const SearchHeader = () => {
  return (
    <div className="flex gap-4 w-screen p-5 md:none">
      <div className="w-[10%]">
        <Button
          variant={"outline"}
          className="bg-[#FFFFFF] text-[#18181B] w-[97px]"
        >
          <div className="flex items-center justify-center">
            <ChevronDown />
          </div>
        </Button>
      </div>
      <div className=" flex pl-4 items-center text-[#71717A] border rounded-md w-[90%]">
        <div className="flex w-[100%] items-center justify-center">
          <Search className="w-[3%]" />
          <Input
            className="w-[97%] relative border-none"
            placeholder="search.."
          />
        </div>
        <div>
          <Button
            variant={"outline"}
            className="bg-[#FFFFFF] absolute right-10 top-39 text-[#18181B] w-[18px] border-none"
          >
            X
          </Button>
        </div>
      </div>
    </div>
  );
};
