import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Plane, Hotel, MapPin, Calendar, CreditCard, Download, Home } from "lucide-react";
import { Flight, HotelOption, Destination } from "@/types/destination";

interface ConfirmationScreenProps {
  destination: Destination;
  selectedFlight: Flight;
  selectedHotel: HotelOption;
  bookingReference: string;
  onBackHome: () => void;
}

const ConfirmationScreen = ({ 
  destination, 
  selectedFlight, 
  selectedHotel, 
  bookingReference,
  onBackHome 
}: ConfirmationScreenProps) => {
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

  const totalCost = parseFloat(selectedFlight.price) + (parseFloat(selectedHotel.pricePerNight) * 7);

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Success Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/10 mb-4">
            <CheckCircle className="h-12 w-12 text-green-500" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold">Booking Confirmed!</h1>
          <p className="text-muted-foreground">Your adventure awaits. Get ready to explore!</p>
        </div>

        {/* Booking Reference */}
        <Card className="bg-gradient-primary text-primary-foreground">
          <CardContent className="p-6 text-center">
            <p className="text-sm opacity-90 mb-2">Booking Reference</p>
            <p className="text-3xl font-bold tracking-wider">{bookingReference}</p>
            <p className="text-sm opacity-90 mt-2">Please save this reference for your records</p>
          </CardContent>
        </Card>

        {/* Destination Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Your Destination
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

        {/* Flight Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plane className="h-5 w-5 text-primary" />
              Flight Booking
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between mb-4">
              <div>
                <p className="font-semibold">Round Trip Flight</p>
                <p className="text-sm text-muted-foreground">Economy Class</p>
              </div>
              <p className="font-bold">£{parseFloat(selectedFlight.price).toFixed(2)}</p>
            </div>
            
            {/* Outbound */}
            <div className="bg-muted/30 p-3 rounded-lg mb-3">
              <p className="text-xs font-semibold text-muted-foreground mb-2">OUTBOUND</p>
              <p className="font-semibold text-sm mb-1">{selectedFlight.outbound.carrierName}</p>
              <p className="text-xs text-muted-foreground mb-2">{selectedFlight.outbound.carrier} {selectedFlight.outbound.flightNumber}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Departure</p>
                  <p className="font-semibold">{selectedFlight.outbound.departure.airport}</p>
                  <p>{formatTime(selectedFlight.outbound.departure.time)}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(selectedFlight.outbound.departure.time)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Arrival</p>
                  <p className="font-semibold">{selectedFlight.outbound.arrival.airport}</p>
                  <p>{formatTime(selectedFlight.outbound.arrival.time)}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(selectedFlight.outbound.arrival.time)}</p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Return */}
            <div className="bg-muted/30 p-3 rounded-lg">
              <p className="text-xs font-semibold text-muted-foreground mb-2">RETURN</p>
              <p className="font-semibold text-sm mb-1">{selectedFlight.return.carrierName}</p>
              <p className="text-xs text-muted-foreground mb-2">{selectedFlight.return.carrier} {selectedFlight.return.flightNumber}</p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">Departure</p>
                  <p className="font-semibold">{selectedFlight.return.departure.airport}</p>
                  <p>{formatTime(selectedFlight.return.departure.time)}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(selectedFlight.return.departure.time)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Arrival</p>
                  <p className="font-semibold">{selectedFlight.return.arrival.airport}</p>
                  <p>{formatTime(selectedFlight.return.arrival.time)}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(selectedFlight.return.arrival.time)}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Hotel Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Hotel className="h-5 w-5 text-primary" />
              Hotel Booking
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <div>
                <p className="font-semibold">{selectedHotel.name}</p>
                <p className="text-sm text-muted-foreground">{selectedHotel.roomType}</p>
                <p className="text-sm text-muted-foreground">7 nights</p>
              </div>
              <div className="text-right">
                <p className="font-bold">£{(parseFloat(selectedHotel.pricePerNight) * 7).toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">£{parseFloat(selectedHotel.pricePerNight).toFixed(2)}/night</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Total Paid */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CreditCard className="h-6 w-6 text-primary" />
                <span className="text-xl font-semibold">Total Paid</span>
              </div>
              <span className="text-3xl font-bold text-primary">£{totalCost.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Button 
            variant="outline" 
            size="lg" 
            className="flex-1"
            onClick={() => window.print()}
          >
            <Download className="h-4 w-4" />
            Print Confirmation
          </Button>
          <Button 
            variant="hero" 
            size="lg" 
            className="flex-1"
            onClick={onBackHome}
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Button>
        </div>

        {/* Next Steps */}
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="text-lg">Next Steps</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>✓ A confirmation email has been sent to your registered email address</p>
            <p>✓ Check-in opens 24 hours before your flight departure</p>
            <p>✓ Remember to bring a valid passport and travel documents</p>
            <p>✓ Hotel check-in is typically from 2:00 PM onwards</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ConfirmationScreen;
