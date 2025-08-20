import { Dog } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { FaGlobe, FaMoon, FaSearch } from "react-icons/fa";

const DogDashboard = () => {
  const [dogs, setDogs] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetch("https://dog.ceo/api/breeds/list/all")
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          // Convert object to array of { breed, count }
          const breeds = Object.entries(data.message).map(
            ([breed, subBreeds]) => ({
              breed,
              subBreeds,
              count: subBreeds.length || 0, // number of sub-breeds
            })
          );
          setDogs(breeds);
        }
      })
      .catch((err) => console.error("Error fetching dogs:", err));
  }, []);

  const filteredDogs = useMemo(() => {
    if (!searchText.trim()) return dogs;
    const q = searchText.toLowerCase();
    return dogs.filter(
      (d) =>
        d.breed.toLowerCase().includes(q) ||
        (d.subBreeds || []).some((s) => s.toLowerCase().includes(q))
    );
  }, [dogs, searchText]);

  return (
    <div className="bg-[#0B0E11] min-h-screen text-white font-sans">
      {/* Navbar */}
      <nav className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between px-8 py-4">
          {/* Left Logo + Menu */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-yellow-400 text-2xl font-bold">
              <Dog size={24} />
              <span>DOGPEDIA</span>
            </div>
            <ul className="hidden md:flex space-x-6 text-sm">
              <li className="cursor-pointer hover:text-yellow-400">Breeds</li>
              <li className="cursor-pointer hover:text-yellow-400">
                Sub‑breeds
              </li>
              <li className="cursor-pointer hover:text-yellow-400">Gallery</li>
              <li className="cursor-pointer hover:text-yellow-400">
                Favorites
              </li>
              <li className="cursor-pointer hover:text-yellow-400">About</li>
            </ul>
          </div>

          {/* Right Buttons */}
          <div className="flex items-center space-x-4">
            <FaSearch className="text-gray-400 cursor-pointer" />
            <button className="px-4 py-1 border border-gray-700 rounded hover:bg-gray-800">
              Docs
            </button>
            <button className="px-4 py-1 bg-yellow-400 text-black font-semibold rounded hover:bg-yellow-500">
              Explore
            </button>
            <FaGlobe className="cursor-pointer" />
            <FaMoon className="cursor-pointer" />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row px-8 py-12 gap-10">
        {/* Left Content */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Discover <span className="text-yellow-400">Dog Breeds</span> from
            Around the World
          </h1>
          <div className="mt-8 flex">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search breeds or sub-breeds"
              className="px-4 py-3 w-72 rounded-l-md bg-gray-900 border border-gray-700 text-sm focus:outline-none"
            />
            <button className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-r-md hover:bg-yellow-500">
              Search
            </button>
          </div>
          <p className="mt-4 text-sm text-gray-400 max-w-xl">
            Data sourced from the public Dog API. Explore breeds, learn about
            sub-breeds, and build your favorites list.
          </p>
        </div>

        {/* Right Dog Categories */}
        <div className="w-full md:w-[520px] space-y-4">
          {/* Dog Categories */}
          <div className="bg-[#111418] p-4 rounded-lg shadow-lg">
            <div className="flex justify-between mb-4">
              <div className="flex space-x-4 text-sm font-semibold">
                <span className="text-yellow-400 border-b-2 border-yellow-400 pb-1">
                  Dog Categories
                </span>
              </div>
              <span className="text-xs text-gray-400 cursor-pointer">
                Total Breeds: {filteredDogs.length}
              </span>
            </div>

            {/* Table Header */}
            <div className="flex justify-between text-xs text-gray-400 px-2 pb-2 border-b border-gray-700">
              <span className="w-1/3">Breed</span>
              <span className="w-1/3 text-center">Sub-breeds</span>
              <span className="w-1/3 text-right">Variants</span>
            </div>

            {/* Dog List */}
            {dogs.length === 0 ? (
              <p className="text-gray-400 text-sm">Loading breeds...</p>
            ) : (
              filteredDogs.slice(0, 12).map((dog, i) => {
                const hasSubBreeds = (dog.subBreeds || []).length > 0;
                const variants = hasSubBreeds
                  ? (dog.subBreeds || []).slice(0, 3).join(", ") +
                    ((dog.subBreeds || []).length > 3 ? "…" : "")
                  : "-";

                return (
                  <div
                    key={i}
                    className="flex justify-between items-center py-3 text-sm hover:bg-gray-800 rounded px-2"
                  >
                    {/* Breed Name */}
                    <span className="w-1/3 font-semibold capitalize">
                      {dog.breed}
                    </span>

                    {/* Sub-breed count */}
                    <span className="w-1/3 text-center text-gray-300">
                      {dog.count}
                    </span>

                    {/* Variants */}
                    <span
                      className={`w-1/3 text-right font-semibold ${
                        hasSubBreeds ? "text-green-400" : "text-gray-400"
                      }`}
                    >
                      {variants}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          {/* News Section */}
          <div className="bg-[#111418] p-6 rounded-xl">
            <div className="flex justify-between mb-4">
              <span className="font-semibold">Dog News</span>
              <span className="text-xs text-gray-400 cursor-pointer">
                View All News
              </span>
            </div>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="hover:text-yellow-400 cursor-pointer">
                Kennel Club releases updated breed popularity rankings
              </li>
              <li className="hover:text-yellow-400 cursor-pointer">
                New research explores genetics behind coat patterns
              </li>
              <li className="hover:text-yellow-400 cursor-pointer">
                Tips for first‑time dog owners: choosing the right breed
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DogDashboard;
