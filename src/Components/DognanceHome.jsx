import React, { useState, useEffect } from "react";
import { FaGlobe, FaMoon, FaSearch, FaDownload } from "react-icons/fa";

const navigationItems = [
  { label: "Buy Dogs" },
  { label: "Markets" },
  { label: "Trade", highlight: true },
  { label: "Futures" },
  { label: "Earn" },
  { label: "Square" },
  { label: "More" },
];

const BinanceHome = () => {
  const [breeds, setBreeds] = useState([]);
  const [showAllBreeds, setShowAllBreeds] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadBreeds = async () => {
    try {
      const response = await fetch("https://dog.ceo/api/breeds/list/all");
      const result = await response.json();

      if (result.status === "success") {
        const formattedBreeds = Object.entries(result.message).map(
          ([breedName, subBreeds]) => ({
            code: breedName.toUpperCase().slice(0, 3),
            name: breedName.charAt(0).toUpperCase() + breedName.slice(1),
            subBreeds: subBreeds,
            subBreedCount: subBreeds.length,
          })
        );
        setBreeds(formattedBreeds);
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Failed to fetch breeds:", error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadBreeds();
  }, []);

  const visibleBreeds = showAllBreeds ? breeds : breeds.slice(0, 5);

  return (
    <div className="bg-[#0B0E11] min-h-screen text-white font-sans">
      <nav className="bg-[#0B0E11] border-b border-[#1E2329] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between px-6 py-3">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center justify-center w-7 h-7 bg-[#FCD535] rounded-sm">
                <span className="block w-3.5 h-3.5 bg-black rotate-45" />
              </span>
              <span className="font-bold text-lg tracking-wide">Dogance</span>
            </div>

            <ul className="hidden lg:flex items-center text-sm">
              {navigationItems.map((item) => (
                <React.Fragment key={item.label}>
                  <li className="text-[#A7B1BC] hover:text-white cursor-pointer px-3">
                    {item.label}
                  </li>
                  {item.highlight && (
                    <span
                      aria-hidden
                      className="mx-1 inline-block w-2 h-2 rounded-full bg-[#FCD535] align-middle"
                    />
                  )}
                </React.Fragment>
              ))}
            </ul>
          </div>

          <div className="flex items-center space-x-4">
            <FaSearch className=" sm:hidden text-[#A7B1BC] cursor-pointer" />
            <button className="hidden md:inline-block text-sm text-white bg-[#1E2329] border border-[#2B3139] rounded px-3 py-1.5 hover:border-[#3A4048]">
              Log In
            </button>
            <button className="px-4 py-2 bg-[#FCD535] text-black font-semibold rounded hover:brightness-95 text-sm whitespace-nowrap">
              Sign Up
            </button>
            <FaGlobe className="text-[#A7B1BC] cursor-pointer" />
            <FaDownload className="text-[#A7B1BC] cursor-pointer" />
            <FaMoon className="text-[#A7B1BC] cursor-pointer" />
          </div>
        </div>
      </nav>

      <section className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_520px] gap-10 px-6 pt-8 pb-14">
        <div className="flex flex-col justify-center">
          <h1 className="font-extrabold leading-[1.05] text-[40px] sm:text-[56px] md:text-[68px] tracking-[0.2px]">
            A New Era of
            <br className="hidden md:block" />
            <span className="text-[#FCD535]">Dog Finance</span>
            <br className="hidden md:block" />
            Starts Here
          </h1>

          <div className="mt-10 flex items-center gap-3">
            <input
              type="text"
              placeholder="Email/Phone number"
              className="h-[56px] w-full sm:w-[420px] px-5 rounded-md bg-[#0B0E11] border border-[#2B3139] text-[15px] placeholder:text-[#7A828A] focus:outline-none focus:border-[#FCD535]"
            />
            <button className="h-[56px] px-6 bg-[#FCD535] text-black font-semibold rounded-md hover:brightness-95 text-[15px] whitespace-nowrap">
              Get Started
            </button>
          </div>

          <p className="text-[#A7B1BC] text-[15px] mt-6 max-w-[720px]">
            Dogance now offers a Sharia-compliant way to stake your dogs. You
            can now explore our{" "}
            <span className="text-[#FCD535]">Sharia Earn</span> option, designed
            to align with Islamic principles.
          </p>
        </div>

        <aside className="w-full space-y-6">
          <div className="bg-[#111418] border border-[#1E2329] rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-8 text-sm font-semibold">
                <button className="relative text-white">
                  Dog Breeds
                  <span className="absolute -bottom-2 left-0 w-10 h-[3px] bg-[#FCD535] rounded" />
                </button>
                <button className="text-[#A7B1BC] hover:text-white">
                  Sub-breeds
                </button>
              </div>
              <button
                className="text-xs text-[#A7B1BC] hover:text-white"
                onClick={() => setShowAllBreeds(!showAllBreeds)}
              >
                {showAllBreeds
                  ? "Show Less"
                  : `View All ${breeds.length}+ Breeds ›`}
              </button>
            </div>

            <div className="mt-6 divide-y divide-[#1E2329]">
              {isLoading ? (
                <div className="py-8 text-center text-[#A7B1BC]">
                  Loading breeds...
                </div>
              ) : (
                visibleBreeds.map((breed) => (
                  <div key={breed.name} className="py-4 flex items-center">
                    <div className="flex-1 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#2B3139] inline-flex items-center justify-center text-[12px] font-bold">
                        {breed.code[0]}
                      </div>
                      <div className="flex items-baseline gap-2">
                        <div className="font-semibold">{breed.code}</div>
                        <div className="text-[#A7B1BC] text-sm">
                          {breed.name}
                        </div>
                      </div>
                    </div>
                    <div className="w-40 text-right text-[15px] font-medium">
                      {breed.subBreedCount} sub-breeds
                    </div>
                    <div className="w-20 text-right text-sm font-medium text-[#A7B1BC]">
                      {breed.subBreedCount > 0 ? "Available" : "No breed"}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-[#111418] border border-[#1E2329] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="font-semibold">Breed Info</div>
              <button className="text-xs text-[#A7B1BC] hover:text-white">
                View All Info ›
              </button>
            </div>
            <ul className="space-y-3 text-sm text-[#D1D5DB]">
              <li className="hover:text-[#FCD535] cursor-pointer">
                Total breeds available: {breeds.length}
              </li>
              <li className="hover:text-[#FCD535] cursor-pointer">
                Breeds with sub-breeds:{" "}
                {breeds.filter((b) => b.subBreedCount > 0).length}
              </li>
              <li className="hover:text-[#FCD535] cursor-pointer">
                Data loaded from Dog API
              </li>
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
};

export default BinanceHome;
