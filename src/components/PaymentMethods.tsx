import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CreditCard, Smartphone, Building2 } from "lucide-react";

interface PaymentMethodsProps {
  totalAmount: number;
  onPaymentComplete: () => void;
  onBack: () => void;
}

const PaymentMethods = ({ totalAmount, onPaymentComplete, onBack }: PaymentMethodsProps) => {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [processing, setProcessing] = useState(false);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      onPaymentComplete();
    }, 2000);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card className="shadow-elegant">
        <CardHeader>
          <CardTitle>Payment Details</CardTitle>
          <CardDescription>
            Total Amount: ${totalAmount.toFixed(2)}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
            <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer">
              <RadioGroupItem value="card" id="card" />
              <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                <CreditCard className="w-5 h-5" />
                <span>Credit/Debit Card</span>
              </Label>
            </div>
            
            <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer">
              <RadioGroupItem value="mobile" id="mobile" />
              <Label htmlFor="mobile" className="flex items-center gap-2 cursor-pointer flex-1">
                <Smartphone className="w-5 h-5" />
                <span>Mobile Payment</span>
              </Label>
            </div>
            
            <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer">
              <RadioGroupItem value="bank" id="bank" />
              <Label htmlFor="bank" className="flex items-center gap-2 cursor-pointer flex-1">
                <Building2 className="w-5 h-5" />
                <span>Bank Transfer</span>
              </Label>
            </div>
          </RadioGroup>

          {paymentMethod === "card" && (
            <form onSubmit={handlePayment} className="space-y-4 animate-in fade-in-50 duration-300">
              <div className="space-y-2">
                <Label htmlFor="cardName">Cardholder Name</Label>
                <Input
                  id="cardName"
                  placeholder="John Doe"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="cardNumber">Card Number</Label>
                <Input
                  id="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input
                    id="expiry"
                    placeholder="MM/YY"
                    maxLength={5}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    placeholder="123"
                    maxLength={3}
                    required
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="button" variant="outline" onClick={onBack} className="flex-1">
                  Back
                </Button>
                <Button type="submit" disabled={processing} className="flex-1">
                  {processing ? "Processing..." : `Pay $${totalAmount.toFixed(2)}`}
                </Button>
              </div>
            </form>
          )}

          {paymentMethod === "mobile" && (
            <div className="space-y-4 animate-in fade-in-50 duration-300">
              <p className="text-sm text-muted-foreground">
                Mobile payment integration would be connected here (Apple Pay, Google Pay, etc.)
              </p>
              <div className="flex gap-3">
                <Button type="button" variant="outline" onClick={onBack} className="flex-1">
                  Back
                </Button>
                <Button onClick={handlePayment} disabled={processing} className="flex-1">
                  {processing ? "Processing..." : "Complete Payment"}
                </Button>
              </div>
            </div>
          )}

          {paymentMethod === "bank" && (
            <div className="space-y-4 animate-in fade-in-50 duration-300">
              <p className="text-sm text-muted-foreground">
                Bank transfer details would be displayed here with account information.
              </p>
              <div className="flex gap-3">
                <Button type="button" variant="outline" onClick={onBack} className="flex-1">
                  Back
                </Button>
                <Button onClick={handlePayment} disabled={processing} className="flex-1">
                  {processing ? "Processing..." : "Confirm Payment"}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentMethods;
