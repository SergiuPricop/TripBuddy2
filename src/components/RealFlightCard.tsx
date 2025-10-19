import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plane, Clock, Building2 } from "lucide-react";
import { Flight } from "@/types/destination";

interface RealFlightCardProps {
  flight: Flight;
  onSelect?: (flight: Flight) => void;
  isSelected?: boolean;
}

const RealFlightCard = ({ flight, onSelect, isSelected }: RealFlightCardProps) => {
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
      day: 'numeric' 
    });
  };

  return (
    <Card className={`p-4 hover:shadow-md transition-all ${isSelected ? 'ring-2 ring-primary' : ''}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Plane className="h-5 w-5 text-primary" />
          <span className="font-semibold text-sm">Round Trip</span>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-primary">
            £{parseFloat(flight.price).toFixed(0)}
          </div>
          <div className="text-xs text-muted-foreground">total</div>
        </div>
      </div>

      {/* Outbound Flight */}
      <div className="space-y-2 mb-4 pb-4 border-b">
        <div className="text-xs font-semibold text-muted-foreground mb-2">OUTBOUND</div>
        <div className="flex items-center gap-2 mb-2">
          <Building2 className="h-4 w-4 text-primary" />
          <div>
            <span className="text-sm font-semibold">{flight.outbound.carrierName}</span>
            <span className="text-xs text-muted-foreground ml-2">{flight.outbound.carrier} {flight.outbound.flightNumber}</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div>
            <div className="font-medium">{flight.outbound.departure.airport}</div>
            <div className="text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatTime(flight.outbound.departure.time)}
            </div>
            <div className="text-xs text-muted-foreground">
              {formatDate(flight.outbound.departure.time)}
            </div>
          </div>

          <div className="flex-1 mx-4 border-t-2 border-dashed border-muted-foreground/30 relative">
            <Plane className="h-4 w-4 text-muted-foreground absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background" />
          </div>

          <div className="text-right">
            <div className="font-medium">{flight.outbound.arrival.airport}</div>
            <div className="text-muted-foreground flex items-center gap-1 justify-end">
              <Clock className="h-3 w-3" />
              {formatTime(flight.outbound.arrival.time)}
            </div>
            <div className="text-xs text-muted-foreground">
              {formatDate(flight.outbound.arrival.time)}
            </div>
          </div>
        </div>
      </div>

      {/* Return Flight */}
      <div className="space-y-2">
        <div className="text-xs font-semibold text-muted-foreground mb-2">RETURN</div>
        <div className="flex items-center gap-2 mb-2">
          <Building2 className="h-4 w-4 text-primary" />
          <div>
            <span className="text-sm font-semibold">{flight.return.carrierName}</span>
            <span className="text-xs text-muted-foreground ml-2">{flight.return.carrier} {flight.return.flightNumber}</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div>
            <div className="font-medium">{flight.return.departure.airport}</div>
            <div className="text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatTime(flight.return.departure.time)}
            </div>
            <div className="text-xs text-muted-foreground">
              {formatDate(flight.return.departure.time)}
            </div>
          </div>

          <div className="flex-1 mx-4 border-t-2 border-dashed border-muted-foreground/30 relative">
            <Plane className="h-4 w-4 text-muted-foreground absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background rotate-180" />
          </div>

          <div className="text-right">
            <div className="font-medium">{flight.return.arrival.airport}</div>
            <div className="text-muted-foreground flex items-center gap-1 justify-end">
              <Clock className="h-3 w-3" />
              {formatTime(flight.return.arrival.time)}
            </div>
            <div className="text-xs text-muted-foreground">
              {formatDate(flight.return.arrival.time)}
            </div>
          </div>
        </div>
      </div>

      {onSelect && (
        <Button 
          variant={isSelected ? "default" : "outline"}
          size="sm" 
          className="w-full mt-3"
          onClick={() => onSelect(flight)}
        >
          {isSelected ? "Selected ✓" : "Select Flight"}
        </Button>
      )}
    </Card>
  );
};

export default RealFlightCard;
