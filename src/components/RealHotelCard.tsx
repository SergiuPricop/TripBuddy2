import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Hotel, MapPin, Bed, Wifi, Utensils, Dumbbell, CarFront, Wind, Coffee, Star, Clock, Calendar, X } from "lucide-react";
import { HotelOption } from "@/types/destination";

const amenityIcons: Record<string, any> = {
  'Free WiFi': Wifi,
  'WiFi': Wifi,
  'Restaurant': Utensils,
  'Fitness Center': Dumbbell,
  'Gym': Dumbbell,
  'Parking': CarFront,
  'Room Service': Coffee,
  'Air Conditioning': Wind,
  'Mini Bar': Coffee,
};

interface RealHotelCardProps {
  hotel: HotelOption;
  onSelect?: (hotel: HotelOption) => void;
  isSelected?: boolean;
}

const RealHotelCard = ({ hotel, onSelect, isSelected }: RealHotelCardProps) => {
  const [showDetails, setShowDetails] = useState(false);
  const defaultImage = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop&q=80";

  return (
    <>
      <Card className={`overflow-hidden hover:shadow-md transition-all ${isSelected ? 'ring-2 ring-primary' : ''}`}>
        <div className="flex gap-4">
          <div className="relative w-32 h-24 flex-shrink-0">
            <img
              src={hotel.imageUrl || defaultImage}
              alt={hotel.name}
              className="w-full h-full object-cover rounded-l-lg"
              onError={(e) => {
                e.currentTarget.src = defaultImage;
              }}
            />
          </div>
          <div className="flex-1 py-2 pr-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Hotel className="h-4 w-4 text-primary" />
                  <h4 className="font-semibold text-sm">{hotel.name}</h4>
                </div>
                <div className="text-xs text-muted-foreground">
                  {hotel.roomType}
                </div>
              </div>
              <div className="text-right ml-4">
                <div className="text-lg font-bold text-secondary">
                  £{parseFloat(hotel.pricePerNight).toFixed(0)}
                </div>
                <div className="text-xs text-muted-foreground">per night</div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={() => setShowDetails(true)}
              >
                View Details
              </Button>
              {onSelect && (
                <Button 
                  variant={isSelected ? "default" : "secondary"}
                  size="sm" 
                  className="flex-1"
                  onClick={() => onSelect(hotel)}
                >
                  {isSelected ? "Selected ✓" : "Select"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>

      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Hotel className="h-5 w-5 text-primary" />
              {hotel.name}
            </DialogTitle>
            <DialogDescription>
              Complete hotel information and pricing details
            </DialogDescription>
          </DialogHeader>
          
            <div className="space-y-4">
            <div className="relative w-full h-64 rounded-lg overflow-hidden">
              <img
                src={hotel.imageUrl || defaultImage}
                alt={hotel.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = defaultImage;
                }}
              />
            </div>

            {hotel.description && (
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">{hotel.description}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              {hotel.stars && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Star className="h-4 w-4 text-primary" />
                    <span className="font-semibold">Rating:</span>
                  </div>
                  <div className="flex items-center gap-1 pl-6">
                    {[...Array(hotel.stars)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
              )}

              {hotel.guestRating && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Star className="h-4 w-4 text-primary" />
                    <span className="font-semibold">Guest Rating:</span>
                  </div>
                  <p className="text-sm text-muted-foreground pl-6">{hotel.guestRating}/5.0</p>
                </div>
              )}

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Bed className="h-4 w-4 text-primary" />
                  <span className="font-semibold">Room Type:</span>
                </div>
                <p className="text-sm text-muted-foreground pl-6">{hotel.roomType}</p>
              </div>

              {hotel.location && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="font-semibold">Location:</span>
                  </div>
                  <p className="text-sm text-muted-foreground pl-6">{hotel.location}</p>
                </div>
              )}

              {hotel.distanceFromCenter && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="font-semibold">Distance:</span>
                  </div>
                  <p className="text-sm text-muted-foreground pl-6">{hotel.distanceFromCenter}</p>
                </div>
              )}

              {hotel.checkIn && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="font-semibold">Check-in:</span>
                  </div>
                  <p className="text-sm text-muted-foreground pl-6">{hotel.checkIn}</p>
                </div>
              )}

              {hotel.checkOut && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="font-semibold">Check-out:</span>
                  </div>
                  <p className="text-sm text-muted-foreground pl-6">{hotel.checkOut}</p>
                </div>
              )}

              {hotel.breakfastIncluded !== undefined && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Utensils className="h-4 w-4 text-primary" />
                    <span className="font-semibold">Breakfast:</span>
                  </div>
                  <p className="text-sm text-muted-foreground pl-6">
                    {hotel.breakfastIncluded ? 'Included' : 'Not included'}
                  </p>
                </div>
              )}

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span className="font-semibold">Currency:</span>
                </div>
                <p className="text-sm text-muted-foreground pl-6">{hotel.currency}</p>
              </div>
            </div>

            {hotel.amenities && hotel.amenities.length > 0 && (
              <div className="border-t pt-4">
                <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                  <Hotel className="h-4 w-4 text-primary" />
                  Amenities
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {hotel.amenities.map((amenity, index) => {
                    const IconComponent = amenityIcons[amenity] || Hotel;
                    return (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <IconComponent className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{amenity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {hotel.cancellationPolicy && (
              <div className="border-t pt-4">
                <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                  <X className="h-4 w-4 text-primary" />
                  Cancellation Policy
                </h4>
                <p className="text-sm text-muted-foreground">{hotel.cancellationPolicy}</p>
              </div>
            )}

            <div className="border-t pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Price per night</p>
                  <p className="text-3xl font-bold text-secondary">
                    £{parseFloat(hotel.pricePerNight).toFixed(2)}
                  </p>
                </div>
                <Button size="lg">Book Now</Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default RealHotelCard;
