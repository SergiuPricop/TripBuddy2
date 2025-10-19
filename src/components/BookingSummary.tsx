import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Plane, Hotel, MapPin, Calendar, CreditCard } from "lucide-react";
import { Flight, HotelOption, Destination } from "@/types/destination";

interface BookingSummaryProps {
  destination: Destination;
  selectedFlight: Flight;
  selectedHotel: HotelOption;
  onBack: () => void;
  onConfirm: () => void;
}

const BookingSummary = ({ destination, selectedFlight, selectedHotel, onBack, onConfirm }: BookingSummaryProps) => {
  const formatTime = (dateTime: string) => {
    const date = new Date(dateTime);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (dateTime: string) => {
    const date = new Date(dateTime);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const totalCost = parseFloat(selectedFlight.price) + (parseFloat(selectedHotel.pricePerNight) * 7); // Assuming 7 nights

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold">Booking Summary</h1>
          <p className="text-muted-foreground">Review your trip details</p>
        </div>

        {/* Destination Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Destination
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <img 
                src={destination.image} 
                alt={destination.name}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div>
                <h3 className="font-semibold text-lg">{destination.name}</h3>
                <p className="text-sm text-muted-foreground">{destination.country}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Flight Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plane className="h-5 w-5 text-primary" />
              Flight Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="font-semibold">Round Trip Flight</p>
                <p className="text-sm text-muted-foreground">Economy Class</p>
              </div>
              <p className="font-bold text-lg">£{parseFloat(selectedFlight.price).toFixed(2)}</p>
            </div>
            
            {/* Outbound */}
            <div className="bg-muted/50 p-3 rounded-lg">
              <p className="text-xs font-semibold text-muted-foreground mb-2">OUTBOUND</p>
              <p className="font-semibold text-sm mb-1">{selectedFlight.outbound.carrierName}</p>
              <p className="text-xs text-muted-foreground mb-2">{selectedFlight.outbound.carrier} {selectedFlight.outbound.flightNumber}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground flex items-center gap-1 mb-1">
                    <Calendar className="h-3 w-3" />
                    Departure
                  </p>
                  <p className="font-semibold">{selectedFlight.outbound.departure.airport}</p>
                  <p className="text-sm">{formatTime(selectedFlight.outbound.departure.time)}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(selectedFlight.outbound.departure.time)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground flex items-center gap-1 mb-1">
                    <Calendar className="h-3 w-3" />
                    Arrival
                  </p>
                  <p className="font-semibold">{selectedFlight.outbound.arrival.airport}</p>
                  <p className="text-sm">{formatTime(selectedFlight.outbound.arrival.time)}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(selectedFlight.outbound.arrival.time)}</p>
                </div>
              </div>
            </div>

            {/* Return */}
            <div className="bg-muted/50 p-3 rounded-lg">
              <p className="text-xs font-semibold text-muted-foreground mb-2">RETURN</p>
              <p className="font-semibold text-sm mb-1">{selectedFlight.return.carrierName}</p>
              <p className="text-xs text-muted-foreground mb-2">{selectedFlight.return.carrier} {selectedFlight.return.flightNumber}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground flex items-center gap-1 mb-1">
                    <Calendar className="h-3 w-3" />
                    Departure
                  </p>
                  <p className="font-semibold">{selectedFlight.return.departure.airport}</p>
                  <p className="text-sm">{formatTime(selectedFlight.return.departure.time)}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(selectedFlight.return.departure.time)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground flex items-center gap-1 mb-1">
                    <Calendar className="h-3 w-3" />
                    Arrival
                  </p>
                  <p className="font-semibold">{selectedFlight.return.arrival.airport}</p>
                  <p className="text-sm">{formatTime(selectedFlight.return.arrival.time)}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(selectedFlight.return.arrival.time)}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Hotel Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Hotel className="h-5 w-5 text-primary" />
              Hotel Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <p className="font-semibold">{selectedHotel.name}</p>
                <p className="text-sm text-muted-foreground">{selectedHotel.roomType}</p>
                <p className="text-sm text-muted-foreground mt-1">7 nights stay</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">£{(parseFloat(selectedHotel.pricePerNight) * 7).toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">£{parseFloat(selectedHotel.pricePerNight).toFixed(2)} per night</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Total Cost */}
        <Card className="bg-gradient-primary text-primary-foreground">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CreditCard className="h-6 w-6" />
                <span className="text-xl font-semibold">Total Trip Cost</span>
              </div>
              <span className="text-3xl font-bold">£{totalCost.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Button 
            variant="outline" 
            size="lg" 
            className="flex-1"
            onClick={onBack}
          >
            Back to Selection
          </Button>
          <Button 
            variant="hero" 
            size="lg" 
            className="flex-1"
            onClick={onConfirm}
          >
            Confirm Booking
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;
