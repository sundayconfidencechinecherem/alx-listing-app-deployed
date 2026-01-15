import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import PropertyDetail from "@/components/property/PropertyDetail";
import axios from "axios";
import { PROPERTYLISTINGSAMPLE } from "@/constants/index"; // Keep for fallback

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;
  
  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch property from API when id is available
  useEffect(() => {
    const fetchProperty = async () => {
      // Wait for router to be ready and id to be available
      if (!router.isReady || !id) return;
      
      try {
        setLoading(true);
        setError(null);
        
        // Make API call to fetch property by ID
       
        const response = await axios.get(
  `${process.env.NEXT_PUBLIC_API_BASE_URL || ''}/api/properties/${id}`
);
        setProperty(response.data);
      } catch (error: any) {
        console.error("Error fetching property details:", error);
        setError("Failed to load property details. Please try again.");
        
        // Fallback: Try to find property in local data
        const fallbackProperty = PROPERTYLISTINGSAMPLE.find((item) => item.name === id);
        if (fallbackProperty) {
          setProperty(fallbackProperty);
          setError(null); // Clear error since we found fallback
        } else {
          setError("Property not found.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id, router.isReady]); // Depend on id and router.isReady

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#008489] mb-4"></div>
          <p className="text-gray-600 text-lg">Loading property details...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">!</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Unable to Load Property</h2>
          <p className="text-gray-600 mb-6">{error || "Property not found"}</p>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-3 bg-[#008489] text-white rounded-lg hover:bg-[#006a6d] transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PropertyDetail property={property} />
    </div>
  );
}