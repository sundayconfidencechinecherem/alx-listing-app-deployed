import React, { useState, useEffect } from "react";
import Card from "@/components/common/Card";
import Pill from "@/components/common/Pill";
import { PropertyProps } from "@/interfaces"; 
import { FILTERS } from "@/constants";
import axios from "axios";

interface HomeProps {
  searchResults?: PropertyProps[];
}

const Home: React.FC<HomeProps> = ({ searchResults }) => {
  const [activeFilter, setActiveFilter] = useState("");
  const [properties, setProperties] = useState<PropertyProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch properties from API when component mounts
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Make API call to fetch properties
        
        const response = await axios.get(
  `${process.env.NEXT_PUBLIC_API_BASE_URL || ''}/api/properties`
);
        
        // Set properties from API response
        setProperties(response.data);
      } catch (error) {
        console.error("Error fetching properties:", error);
        setError("Failed to load properties. Please try again later.");
        
        // Fallback to searchResults if API fails
        if (searchResults) {
          setProperties(searchResults);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [searchResults]); // Add searchResults as dependency

  // Compute displayList from fetched properties
  const displayList = activeFilter
    ? properties.filter((p) => p.category.includes(activeFilter))
    : properties;

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        {/* Keep the hero section while loading */}
        <section
          className="relative h-[380px] bg-cover bg-center text-white text-center flex flex-col justify-center items-center"
          style={{ backgroundImage: 'url("/assets/image20.png")' }}>
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="relative z-10">
            <h1 className="text-4xl sm:text-5xl font-extrabold">
              Find your favorite place here!
            </h1>
            <p className="mt-4 mx-6 rounded-lg bg-[#008489] text-white px-6 py-2 md:text-lg md:rounded-full">
              The best prices for over 2 million properties worldwide.
            </p>
          </div>
        </section>
        
        {/* Loading indicator */}
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#008489] mb-4"></div>
            <p className="text-gray-600">Loading properties...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section (unchanged) */}
      <section
        className="relative h-[380px] bg-cover bg-center text-white text-center flex flex-col justify-center items-center"
        style={{ backgroundImage: 'url("/assets/image20.png")' }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold">
            Find your favorite place here!
          </h1>
          <p className="mt-4 mx-6 rounded-lg bg-[#008489] text-white px-6 py-2 md:text-lg md:rounded-full">
            The best prices for over 2 million properties worldwide.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto py-6">
        {/* Error message */}
        {error && (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
            <p className="text-yellow-700">{error}</p>
            <p className="text-sm text-yellow-600 mt-1">
              Showing properties from backup data.
            </p>
          </div>
        )}

        {/* Pills (unchanged) */}
        <div className="flex flex-wrap gap-3 mb-4 justify-center">
          {FILTERS.map((filter) => (
            <Pill
              key={filter}
              label={filter}
              active={activeFilter === filter}
              onClick={() => setActiveFilter(activeFilter === filter ? "" : filter)}
            />
          ))}

          {/* Clear Filter Button */}
          {activeFilter && (
            <button
              className="px-3 py-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
              onClick={() => setActiveFilter("")}
            >
              Clear Filter
            </button>
          )}
        </div>

        {/* Property Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayList.length > 0 ? (
            displayList.map((property) => (
              <Card key={property.name} data={property} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">No properties found matching your criteria.</p>
              {activeFilter && (
                <button
                  className="mt-4 px-4 py-2 bg-[#008489] text-white rounded-lg hover:bg-[#006a6d] transition"
                  onClick={() => setActiveFilter("")}
                >
                  Clear Filter
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;