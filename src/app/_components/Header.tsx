"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SearchCard } from "./SearchCard";
import { ChevronDown, Moon, Search, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import { Genres } from "./Genres";
import { useEffect, useState, useRef } from "react";
import { getSearchApi } from "@/hooks/GetSearchApi";
export type SearchType = {
  id: number;
  vote_average: number;
  title: string;
  original_title: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  runtime: number;
  overview: string;
};
export const Header = () => {
  const { setTheme, resolvedTheme } = useTheme();
  const isDarkThemActive = resolvedTheme === "dark";
  const toggleTheme = () => setTheme(isDarkThemActive ? "light" : "dark");
  const [clicked, setClicked] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const genreRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const genreHandler = () => {
    setClicked(!clicked);
  };
  const [search, setSearch] = useState<string>("");
  const [searchResult, setSearchResult] = useState<SearchType[]>([]);

  useEffect(() => {
    const SearchDataList = async () => {
      if (!search.trim()) {
        setSearchResult([]);
        setIsSearching(false);
        return;
      }

      setIsSearching(true);
      try {
        const responseSearch = await getSearchApi(search, 1);
        setSearchResult(responseSearch?.results || []);
      } catch (error) {
        console.error("Search error:", error);
        setSearchResult([]);
      } finally {
        setIsSearching(false);
      }
    };

    const timeoutId = setTimeout(() => {
      SearchDataList();
    }, 300); // Debounce 300ms

    return () => clearTimeout(timeoutId);
  }, [search]);

  const handleInputValue = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(search)}`;
    }
  };

  // Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        genreRef.current &&
        !genreRef.current.contains(event.target as Node)
      ) {
        setClicked(false);
      }
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        // Don't close search while typing
        const target = event.target as HTMLElement;
        if (!target.closest("input")) {
          setSearch("");
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="flex w-full items-center justify-between gap-2 md:gap-6 py-3 md:py-4 px-3 md:px-6 border-b">
      {/* Left side - Logo and Genre button */}
      <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
        <Image
          src="/logo.png"
          width={80}
          height={32}
          alt="Movie Z"
          className="w-auto h-7 md:h-10"
        />
        <div ref={genreRef} className="relative">
          <Button
            variant={"outline"}
            onClick={genreHandler}
            className="hidden md:flex items-center gap-1 bg-white dark:bg-gray-800 text-[#18181B] dark:text-white px-4 h-9"
          >
            <ChevronDown className="w-4 h-4" />
            <span>Genre</span>
          </Button>
          {clicked && <Genres onClose={() => setClicked(false)} />}
        </div>
      </div>

      {/* Right side - Search and Theme toggle */}
      <div className="flex items-center gap-2 md:gap-3 flex-1 md:flex-initial justify-end min-w-0">
        {/* Mobile: Search icon button (показать когда search скрыт) */}
        {!showMobileSearch && (
          <Button
            variant={"outline"}
            size="icon"
            className="md:hidden bg-white dark:bg-gray-800 flex-shrink-0"
            onClick={() => setShowMobileSearch(true)}
          >
            <Search className="w-4 h-4" />
          </Button>
        )}

        {/* Search bar - показать на desktop всегда, на mobile только когда showMobileSearch = true */}
        <div
          ref={searchRef}
          className={`relative w-full max-w-[240px] sm:max-w-[260px] md:max-w-[280px] ${
            showMobileSearch ? "block" : "hidden md:block"
          }`}
        >
          <form onSubmit={handleSearchSubmit}>
            <div className="flex items-center gap-1.5 md:gap-2 border rounded-md px-2 md:px-3 py-1.5 md:py-2 bg-white dark:bg-gray-800">
              <Search className="w-4 h-4 text-[#71717A] flex-shrink-0" />
              <Input
                onChange={handleInputValue}
                className="border-none bg-transparent p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0 text-sm w-full"
                placeholder="Search..."
                value={search}
                autoFocus={showMobileSearch}
              />
              {isSearching && (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 dark:border-gray-100 flex-shrink-0"></div>
              )}
              {/* Close button for mobile */}
              {showMobileSearch && (
                <button
                  onClick={() => {
                    setShowMobileSearch(false);
                    setSearch("");
                  }}
                  className="md:hidden flex-shrink-0 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                  type="button"
                  aria-label="Close search"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              )}
            </div>
          </form>
          {search && !isSearching && (
            <div className="absolute left-1/2 -translate-x-1/2 md:left-auto md:right-0 md:translate-x-0 top-full mt-2 w-[calc(100vw-2rem)] sm:w-[400px] md:w-[500px] lg:w-[600px] max-w-[calc(100vw-2rem)] z-50">
              <SearchCard
                searchData={searchResult}
                search={search}
                handleClick={setSearch}
              />
            </div>
          )}
        </div>

        {/* Theme toggle button */}
        <Button
          onClick={toggleTheme}
          size="icon"
          variant={"outline"}
          className="bg-white dark:bg-gray-800 flex-shrink-0"
        >
          {isDarkThemActive ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
        </Button>
      </div>
    </div>
  );
};
