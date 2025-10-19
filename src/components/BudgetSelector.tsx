import { Slider } from "@/components/ui/slider";
import { Card } from "@/components/ui/card";

interface BudgetSelectorProps {
  budget: number;
  onBudgetChange: (value: number) => void;
}

const budgetLabels = [
  { value: 500, label: "Economy", desc: "Budget-friendly options" },
  { value: 1500, label: "Moderate", desc: "Comfortable travel" },
  { value: 3000, label: "Premium", desc: "Quality experiences" },
  { value: 5000, label: "Luxury", desc: "High-end destinations" },
];

const BudgetSelector = ({ budget, onBudgetChange }: BudgetSelectorProps) => {
  const getBudgetLabel = (value: number) => {
    if (value <= 1000) return budgetLabels[0];
    if (value <= 2000) return budgetLabels[1];
    if (value <= 4000) return budgetLabels[2];
    return budgetLabels[3];
  };

  const currentLabel = getBudgetLabel(budget);

  return (
    <Card className="p-6 shadow-card hover:shadow-elevated transition-all duration-300">
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-1">Your Budget</h3>
          <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            £{budget.toLocaleString()}
          </div>
          <p className="text-sm text-muted-foreground mt-2">{currentLabel.desc}</p>
        </div>

        <div className="space-y-2">
          <Slider
            value={[budget]}
            onValueChange={(values) => onBudgetChange(values[0])}
            min={500}
            max={5000}
            step={100}
            className="cursor-pointer"
          />
          <div className="flex justify-between text-xs text-muted-foreground px-1">
            <span>£500</span>
            <span className="font-medium text-primary">{currentLabel.label}</span>
            <span>£5,000</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default BudgetSelector;
