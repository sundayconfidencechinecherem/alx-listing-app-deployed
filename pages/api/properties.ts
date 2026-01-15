// pages/api/properties.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { PROPERTYLISTINGSAMPLE } from "@/constants";

type Property = {
  name: string;
  address: {
    state: string;
    city: string;
    country: string;
  };
  rating: number;
  category: string[];
  price: number;
  offers: {
    bed: string;
    shower: string;
    occupants: string;
  };
  image: string;
  discount: string;
  amenities: string[];
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Property | Property[] | { error: string }>
) {
  if (req.method === "GET") {
    const { id } = req.query;
    
    // If id parameter exists, return single property
    if (id && id !== "undefined") {
      // Decode the ID
      const decodedId = decodeURIComponent(id as string);
      
      // Find property by name
      const property = PROPERTYLISTINGSAMPLE.find(p => 
        p.name === decodedId || 
        p.name === id
      );
      
      if (property) {
        return res.status(200).json(property);
      } else {
        return res.status(404).json({ 
          error: "Property not found"
        });
      }
    }
    
    // If no id parameter, return all properties
    res.status(200).json(PROPERTYLISTINGSAMPLE);
  } else {
    res.setHeader("Allow", ["GET"]);
    res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }
}