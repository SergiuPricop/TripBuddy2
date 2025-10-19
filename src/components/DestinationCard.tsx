import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Hotel, Home, Building2, Loader2, Cloud, Droplets, Wind } from "lucide-react";
import { Destination, Flight, HotelOption } from "@/types/destination";
import RealFlightCard from "./RealFlightCard";
import RealHotelCard from "./RealHotelCard";

interface DestinationCardProps {
  destination: Destination;
  onSelectFlight?: (flight: Flight) => void;
  onSelectHotel?: (hotel: HotelOption) => void;
  selectedFlight?: Flight;
  selectedHotel?: HotelOption;
}

const DestinationCard = ({ destination, onSelectFlight, onSelectHotel, selectedFlight, selectedHotel }: DestinationCardProps) => {
  const getAccommodationIcon = (type: string) => {
    switch (type) {
      case "Hotel":
        return <Hotel className="h-4 w-4" />;
      case "Hostel":
        return <Building2 className="h-4 w-4" />;
      case "Airbnb":
        return <Home className="h-4 w-4" />;
      default:
        return <Hotel className="h-4 w-4" />;
    }
  };

  return (
    <Card className="overflow-hidden shadow-elevated hover:shadow-glow transition-all duration-500 animate-in fade-in-50 slide-in-from-bottom-4">
      <div className="relative h-64 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-2 text-white mb-2">
            <MapPin className="h-5 w-5" />
            <span className="font-semibold text-lg">{destination.name}</span>
          </div>
          <Badge variant="secondary" className="bg-white/90 text-foreground">
            {destination.country}
          </Badge>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <p className="text-muted-foreground leading-relaxed">{destination.description}</p>

        {/* Weather Section */}
        {destination.weather && (
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img 
                  src={`https://openweathermap.org/img/wn/${destination.weather.icon}@2x.png`}
                  alt={destination.weather.description}
                  className="w-12 h-12"
                />
                <div>
                  <div className="text-2xl font-bold">{destination.weather.temp}°C</div>
                  <div className="text-sm text-muted-foreground capitalize">{destination.weather.description}</div>
                </div>
              </div>
              <div className="flex flex-col gap-2 text-sm">
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-primary" />
                  <span>{destination.weather.humidity}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <Wind className="h-4 w-4 text-primary" />
                  <span>{destination.weather.windSpeed} km/h</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Real Flights Section */}
        {destination.isLoadingReal && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-muted-foreground">Loading real-time options...</span>
          </div>
        )}

        {destination.realFlights && destination.realFlights.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-semibold text-sm flex items-center gap-2">
              <Badge variant="secondary" className="bg-primary text-primary-foreground">Live</Badge>
              Available Flights
            </h4>
            {destination.realFlights.map((flight, index) => (
              <RealFlightCard 
                key={index} 
                flight={flight} 
                onSelect={onSelectFlight}
                isSelected={selectedFlight?.outbound.flightNumber === flight.outbound.flightNumber && selectedFlight?.return.flightNumber === flight.return.flightNumber}
              />
            ))}
          </div>
        )}

        {destination.realHotels && destination.realHotels.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-semibold text-sm flex items-center gap-2">
              <Badge variant="secondary" className="bg-secondary text-secondary-foreground">Live</Badge>
              Available Hotels
            </h4>
            {destination.realHotels.map((hotel, index) => (
              <RealHotelCard 
                key={index} 
                hotel={hotel} 
                onSelect={onSelectHotel}
                isSelected={selectedHotel?.name === hotel.name}
              />
            ))}
          </div>
        )}

        {/* Fallback to mock data if no real data available */}
        {!destination.isLoadingReal && (!destination.realFlights || destination.realFlights.length === 0) && (
          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Sample Accommodations</h4>
            {destination.accommodations.map((acc, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="flex items-center gap-3">
                  {getAccommodationIcon(acc.type)}
                  <div>
                    <div className="font-medium text-sm">{acc.name}</div>
                    <div className="text-xs text-muted-foreground">{acc.type}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-primary">£{acc.pricePerNight}</div>
                  <div className="text-xs text-muted-foreground">per night</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="pt-4 border-t">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">
              {destination.realFlights ? 'Actual pricing' : 'Estimated cost'}
            </span>
            <span className="text-xl font-bold bg-gradient-sunset bg-clip-text text-transparent">
              £{destination.estimatedCost.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default DestinationCard;
