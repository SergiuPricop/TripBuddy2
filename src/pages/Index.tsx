import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Plane, Sparkles, LogOut, User, CalendarIcon } from "lucide-react";
import type { User as SupabaseUser, Session } from "@supabase/supabase-js";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import BudgetSelector from "@/components/BudgetSelector";
import DestinationCard from "@/components/DestinationCard";
import BookingSummary from "@/components/BookingSummary";
import ConfirmationScreen from "@/components/ConfirmationScreen";
import PaymentMethods from "@/components/PaymentMethods";
import { destinations } from "@/data/destinations";
import { Destination, Flight, HotelOption } from "@/types/destination";
import heroImage from "@/assets/hero-travel.jpg";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
const Index = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [budget, setBudget] = useState(2000);
  const [departureDate, setDepartureDate] = useState<Date>(() => {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date;
  });
  const [returnDate, setReturnDate] = useState<Date>(() => {
    const date = new Date();
    date.setDate(date.getDate() + 14);
    return date;
  });
  const [currentDestination, setCurrentDestination] = useState<Destination | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const [selectedHotel, setSelectedHotel] = useState<HotelOption | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [bookingReference, setBookingReference] = useState("");
  useEffect(() => {
    const {
      data: {
        subscription
      }
    } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
    });
    supabase.auth.getSession().then(({
      data: {
        session
      }
    }) => {
      setSession(session);
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);
  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out successfully");
  };
  const handleSelectFlight = (flight: Flight) => {
    setSelectedFlight(flight);
    if (selectedHotel) {
      setShowSummary(true);
    }
  };
  const handleSelectHotel = (hotel: HotelOption) => {
    setSelectedHotel(hotel);
    if (selectedFlight) {
      setShowSummary(true);
    }
  };
  const handleBackToSelection = () => {
    setShowSummary(false);
  };
  const handleConfirmBooking = () => {
    if (!user) {
      navigate("/auth");
      toast.error("Please sign in to complete your booking");
      return;
    }
    setShowSummary(false);
    setShowPayment(true);
  };
  const handlePaymentComplete = () => {
    const reference = `WW${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).substring(2, 5).toUpperCase()}`;
    setBookingReference(reference);
    setShowPayment(false);
    setShowConfirmation(true);
    toast.success('Booking confirmed successfully!');
  };
  const handleBackToSummary = () => {
    setShowPayment(false);
    setShowSummary(true);
  };
  const handleBackHome = () => {
    setShowConfirmation(false);
    setShowPayment(false);
    setCurrentDestination(null);
    setSelectedFlight(null);
    setSelectedHotel(null);
    setShowSummary(false);
  };
  const getRandomDestination = async () => {
    setIsGenerating(true);
    setSelectedFlight(null);
    setSelectedHotel(null);
    setShowSummary(false);
    setShowConfirmation(false);

    // Filter destinations based on budget
    const affordableDestinations = destinations.filter(dest => dest.estimatedCost <= budget * 1.2);

    // If no destinations fit budget, use all destinations
    const availableDestinations = affordableDestinations.length > 0 ? affordableDestinations : destinations;

    // Get random destination
    const randomIndex = Math.floor(Math.random() * availableDestinations.length);
    const selectedDestination = availableDestinations[randomIndex];

    // Set destination with loading state
    setCurrentDestination({
      ...selectedDestination,
      isLoadingReal: true
    });
    setIsGenerating(false);

    // Fetch real flight and hotel data
    try {
      const departureDateStr = departureDate.toISOString().split('T')[0];
      const returnDateStr = returnDate.toISOString().split('T')[0];
      
      const {
        data,
        error
      } = await supabase.functions.invoke('get-travel-options', {
        body: {
          destination: selectedDestination.name,
          budget: budget,
          origin: 'LON', // All London airports
          departureDate: departureDateStr,
          returnDate: returnDateStr
        }
      });
      if (error) {
        console.error('Error fetching travel options:', error);
        toast.error('Could not fetch live travel data. Showing sample options.');
        setCurrentDestination({
          ...selectedDestination,
          isLoadingReal: false
        });
        return;
      }

      // Transform flight data - extract outbound and return segments
      const realFlights = (data.flights || []).map((flight: any) => {
        // Outbound: Origin -> Destination (first itinerary)
        const outboundSegment = flight.itineraries[0]?.segments[0];
        // Return: Destination -> Origin (second itinerary)
        const returnItinerary = flight.itineraries[1];
        const returnSegment = returnItinerary?.segments[returnItinerary.segments.length - 1]; // Last segment of return journey
        const returnFirstSegment = returnItinerary?.segments[0]; // First segment for departure info
        
        return {
          outbound: {
            carrier: outboundSegment?.carrierCode || 'Unknown',
            carrierName: flight.airlineNames?.outbound || outboundSegment?.carrierCode || 'Unknown',
            flightNumber: outboundSegment?.number || 'N/A',
            departure: {
              airport: outboundSegment?.departure?.iataCode || 'N/A',
              time: outboundSegment?.departure?.at || ''
            },
            arrival: {
              airport: outboundSegment?.arrival?.iataCode || 'N/A',
              time: outboundSegment?.arrival?.at || ''
            }
          },
          return: {
            carrier: returnFirstSegment?.carrierCode || 'Unknown',
            carrierName: flight.airlineNames?.return || returnFirstSegment?.carrierCode || 'Unknown',
            flightNumber: returnFirstSegment?.number || 'N/A',
            departure: {
              airport: returnFirstSegment?.departure?.iataCode || 'N/A',
              time: returnFirstSegment?.departure?.at || ''
            },
            arrival: {
              airport: returnSegment?.arrival?.iataCode || 'N/A',
              time: returnSegment?.arrival?.at || ''
            }
          },
          price: flight.price?.total || '0',
          currency: flight.price?.currency || 'GBP'
        };
      });

      // Transform hotel data
      const realHotels = (data.hotels || []).map((hotel: any) => ({
        name: hotel.hotel?.name || 'Hotel',
        pricePerNight: hotel.offers[0]?.price?.total || '0',
        currency: hotel.offers[0]?.price?.currency || 'USD',
        roomType: hotel.offers[0]?.room?.typeEstimated?.category || 'Standard Room',
        imageUrl: hotel.imageUrl
      }));
      setCurrentDestination({
        ...selectedDestination,
        realFlights: realFlights.length > 0 ? realFlights : undefined,
        realHotels: realHotels.length > 0 ? realHotels : undefined,
        weather: data.weather || undefined,
        isLoadingReal: false
      });
      if (realFlights.length > 0 || realHotels.length > 0) {
        toast.success('Live travel options loaded!');
      } else {
        toast.info('No live options found. Showing sample data.');
      }
    } catch (err) {
      console.error('Exception fetching travel options:', err);
      toast.error('Could not fetch live travel data.');
      setCurrentDestination({
        ...selectedDestination,
        isLoadingReal: false
      });
    }
  };

  // Show confirmation screen after booking
  if (showConfirmation && currentDestination && selectedFlight && selectedHotel) {
    return <ConfirmationScreen destination={currentDestination} selectedFlight={selectedFlight} selectedHotel={selectedHotel} bookingReference={bookingReference} onBackHome={handleBackHome} />;
  }

  // Show payment screen
  if (showPayment && currentDestination && selectedFlight && selectedHotel) {
    const totalAmount = parseFloat(selectedFlight.price) + parseFloat(selectedHotel.pricePerNight) * 5;
    return <div className="min-h-screen bg-background py-12 px-4">
        <PaymentMethods totalAmount={totalAmount} onPaymentComplete={handlePaymentComplete} onBack={handleBackToSummary} />
      </div>;
  }

  // Show summary if both flight and hotel are selected
  if (showSummary && currentDestination && selectedFlight && selectedHotel) {
    return <BookingSummary destination={currentDestination} selectedFlight={selectedFlight} selectedHotel={selectedHotel} onBack={handleBackToSelection} onConfirm={handleConfirmBooking} />;
  }
  return <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-20 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Plane className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold text-white">TripBuddy</span>
          </div>
          <div className="flex items-center gap-3">
            {user ? <>
                <div className="flex items-center gap-2 text-white">
                  <User className="w-4 h-4" />
                  <span className="text-sm">{user.email}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={handleSignOut} className="text-white hover:bg-white/10">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </> : <Button variant="secondary" size="sm" onClick={() => navigate("/auth")}>
                Sign In
              </Button>}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{
        backgroundImage: `url(${heroImage})`
      }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-background" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Plane className="h-12 w-12 text-white animate-pulse" />
            <h1 className="text-5xl md:text-7xl font-bold text-white">TripBuddy</h1>
          </div>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
            Let adventure find you. Discover your next destination based on your budget.
          </p>
          <Button variant="hero" size="xl" onClick={() => {
          document.getElementById('generator')?.scrollIntoView({
            behavior: 'smooth'
          });
        }}>
            <Sparkles className="h-5 w-5" />
            Start Your Journey
          </Button>
        </div>
      </section>

      {/* Generator Section */}
      <section id="generator" className="py-16 px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Where Should You Go?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Set your budget and let us surprise you with an amazing destination tailored to your travel style.
            </p>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {/* Date Selection Row */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-muted-foreground">Departure Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !departureDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {departureDate ? format(departureDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={departureDate}
                      onSelect={(date) => {
                        if (date) {
                          setDepartureDate(date);
                          // Auto-adjust return date if it's before new departure date
                          if (returnDate <= date) {
                            const newReturn = new Date(date);
                            newReturn.setDate(newReturn.getDate() + 7);
                            setReturnDate(newReturn);
                          }
                        }
                      }}
                      disabled={(date) => date < new Date()}
                      initialFocus
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-muted-foreground">Return Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !returnDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {returnDate ? format(returnDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={returnDate}
                      onSelect={(date) => date && setReturnDate(date)}
                      disabled={(date) => date <= departureDate}
                      initialFocus
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {/* Budget Selector */}
            <div className="max-w-md mx-auto">
              <BudgetSelector budget={budget} onBudgetChange={setBudget} />
            </div>

            {/* Surprise Me Button */}
            <div className="flex justify-center">
              <Button variant="adventure" size="xl" onClick={getRandomDestination} disabled={isGenerating} className="w-full max-w-md">
                {isGenerating ? <>
                    <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Finding Magic...
                  </> : <>
                    <Sparkles className="h-5 w-5" />
                    Surprise Me!
                  </>}
              </Button>
            </div>
          </div>

          {/* Destination Card */}
          {currentDestination && <div className="max-w-2xl mx-auto mt-12">
              <DestinationCard destination={currentDestination} onSelectFlight={handleSelectFlight} onSelectHotel={handleSelectHotel} selectedFlight={selectedFlight} selectedHotel={selectedHotel} />
            </div>}

          {/* Empty State */}
          {!currentDestination && !isGenerating && <div className="text-center py-16 space-y-4">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-primary/10 mb-4">
                <Plane className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold">Ready for Adventure?</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Click "Surprise Me!" to discover your next destination. Every journey begins with a single click.
              </p>
            </div>}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="max-w-6xl mx-auto px-4 text-center text-muted-foreground">
          <p>TripBuddy - Your gateway to spontaneous adventures</p>
        </div>
      </footer>
    </div>;
};
export default Index;