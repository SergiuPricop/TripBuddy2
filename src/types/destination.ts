export interface Accommodation {
  type: "Hotel" | "Hostel" | "Airbnb";
  name: string;
  pricePerNight: number;
}

export interface FlightSegment {
  carrier: string;
  carrierName: string;
  flightNumber: string;
  departure: {
    airport: string;
    time: string;
  };
  arrival: {
    airport: string;
    time: string;
  };
}

export interface Flight {
  outbound: FlightSegment;
  return: FlightSegment;
  price: string;
  currency: string;
}

export interface HotelOption {
  name: string;
  pricePerNight: string;
  currency: string;
  roomType: string;
  imageUrl?: string;
  amenities?: string[];
  stars?: number;
  description?: string;
  guestRating?: number;
  location?: string;
  distanceFromCenter?: string;
  checkIn?: string;
  checkOut?: string;
  breakfastIncluded?: boolean;
  cancellationPolicy?: string;
}

export interface WeatherData {
  temp: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
}

export interface Destination {
  name: string;
  country: string;
  image: string;
  description: string;
  accommodations: Accommodation[];
  estimatedCost: number;
  realFlights?: Flight[];
  realHotels?: HotelOption[];
  isLoadingReal?: boolean;
  weather?: WeatherData;
}
