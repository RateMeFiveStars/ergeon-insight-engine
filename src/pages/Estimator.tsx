import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Calculator, 
  Ruler, 
  Home, 
  PlusCircle, 
  User, 
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  Star,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import logo from "@/assets/logo.png";

import privacyFenceImg from "@/assets/fences/privacy-fence.jpg";
import shadowboxFenceImg from "@/assets/fences/shadowbox-fence.jpg";
import picketFenceImg from "@/assets/fences/picket-fence.jpg";
import horizontalFenceImg from "@/assets/fences/horizontal-fence.jpg";

const fenceStyles = [
  {
    id: "board-on-board",
    title: "Board-on-Board",
    description: "Full privacy, overlapping boards both sides",
    image: privacyFenceImg,
    pricePerFt: 50,
    popular: true,
  },
  {
    id: "privacy",
    title: "Basic Privacy",
    description: "Solid boards on one side, full privacy",
    image: shadowboxFenceImg,
    pricePerFt: 55,
  },
  {
    id: "shadowbox",
    title: "Shadowbox",
    description: "Alternating boards, same look both sides",
    image: picketFenceImg,
    pricePerFt: 57,
  },
  {
    id: "horizontal",
    title: "Horizontal",
    description: "Modern design with horizontal slats",
    image: horizontalFenceImg,
    pricePerFt: 85,
    premium: true,
  },
];

const gateOptions = [
  { id: "none", title: "No Gate", price: 0 },
  { id: "single", title: "Single Gate (3-4 ft)", price: 350 },
  { id: "double", title: "Double Gate (6 ft)", price: 500 },
  { id: "driveway", title: "Driveway Gate (10-14 ft)", price: 900 },
];

const addOns = [
  { id: "staining", title: "Professional Staining", price: 8, perFt: true, description: "Per linear foot" },
  { id: "post-caps", title: "Decorative Post Caps", price: 150, perFt: false, description: "Full set" },
  { id: "removal", title: "Old Fence Removal", price: 5, perFt: true, description: "Per linear foot" },
];

const heights = [
  { id: "4", label: "4 ft", multiplier: 0.75 },
  { id: "5", label: "5 ft", multiplier: 0.9 },
  { id: "6", label: "6 ft (Standard)", multiplier: 1, popular: true },
  { id: "7", label: "7 ft", multiplier: 1.15 },
  { id: "8", label: "8 ft", multiplier: 1.3 },
];

const steps = [
  { id: 1, title: "Fence Style", icon: Home },
  { id: 2, title: "Measurements", icon: Ruler },
  { id: 3, title: "Add-Ons", icon: PlusCircle },
  { id: 4, title: "Your Info", icon: User },
];

interface EstimateData {
  fenceStyle: string;
  linearFeet: number;
  height: string;
  gate: string;
  addOns: string[];
  name: string;
  email: string;
  phone: string;
  address: string;
  notes: string;
}

const Estimator = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isComplete, setIsComplete] = useState(false);
  const [data, setData] = useState<EstimateData>({
    fenceStyle: "",
    linearFeet: 100,
    height: "6",
    gate: "none",
    addOns: [],
    name: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
  });

  const calculateEstimate = () => {
    const selectedStyle = fenceStyles.find(s => s.id === data.fenceStyle);
    const selectedHeight = heights.find(h => h.id === data.height);
    const selectedGate = gateOptions.find(g => g.id === data.gate);
    
    if (!selectedStyle || !selectedHeight) return { low: 0, high: 0 };

    const basePrice = selectedStyle.pricePerFt * data.linearFeet * selectedHeight.multiplier;
    const gatePrice = selectedGate?.price || 0;
    
    let addOnsPrice = 0;
    data.addOns.forEach(addonId => {
      const addon = addOns.find(a => a.id === addonId);
      if (addon) {
        addOnsPrice += addon.perFt ? addon.price * data.linearFeet : addon.price;
      }
    });

    const total = basePrice + gatePrice + addOnsPrice;
    return {
      low: Math.round(total * 0.9),
      high: Math.round(total * 1.1),
    };
  };

  const estimate = calculateEstimate();

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return data.fenceStyle !== "";
      case 2:
        return data.linearFeet >= 20 && data.height !== "";
      case 3:
        return true;
      case 4:
        return data.name !== "" && data.phone !== "" && data.email !== "";
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsComplete(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const toggleAddOn = (addonId: string) => {
    setData(prev => ({
      ...prev,
      addOns: prev.addOns.includes(addonId)
        ? prev.addOns.filter(id => id !== addonId)
        : [...prev.addOns, addonId],
    }));
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-lg w-full text-center">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4">
            Quote Request Received!
          </h1>
          <p className="text-muted-foreground mb-6">
            Thank you, {data.name}! We've received your estimate request. 
            Our team will review and send you a detailed quote within 24 hours.
          </p>
          
          <div className="bg-card rounded-2xl p-6 border border-border mb-8">
            <h3 className="font-semibold text-foreground mb-4">Your Estimate Summary</h3>
            <div className="space-y-3 text-left">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Fence Style:</span>
                <span className="font-medium text-foreground">
                  {fenceStyles.find(s => s.id === data.fenceStyle)?.title}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Length:</span>
                <span className="font-medium text-foreground">{data.linearFeet} linear feet</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Height:</span>
                <span className="font-medium text-foreground">{data.height} ft</span>
              </div>
              <div className="border-t border-border pt-3 mt-3">
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground">Estimated Range:</span>
                  <span className="font-bold text-primary text-lg">
                    ${estimate.low.toLocaleString()} - ${estimate.high.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/">
              <Button variant="outline" className="w-full sm:w-auto">
                Back to Home
              </Button>
            </Link>
            <a href="tel:+16474174805">
              <Button className="w-full sm:w-auto bg-green-500 hover:bg-green-600">
                <Phone className="w-4 h-4 mr-2" />
                Call Now: 647-417-4805
              </Button>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container-custom py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <ArrowLeft className="w-5 h-5 text-muted-foreground" />
            <img src={logo} alt="Standard Fencing" className="h-10" />
          </Link>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground hidden sm:inline">Takes about 2 minutes</span>
          </div>
        </div>
      </header>

      <div className="container-custom py-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center gap-2 ${
                    currentStep >= step.id ? "text-primary" : "text-muted-foreground"
                  }`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      currentStep > step.id 
                        ? "bg-primary text-primary-foreground" 
                        : currentStep === step.id 
                          ? "bg-primary/10 border-2 border-primary" 
                          : "bg-secondary"
                    }`}>
                      {currentStep > step.id ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <step.icon className="w-5 h-5" />
                      )}
                    </div>
                    <span className="font-medium hidden sm:inline">{step.title}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`h-0.5 w-8 sm:w-16 mx-2 ${
                      currentStep > step.id ? "bg-primary" : "bg-border"
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl border border-border p-6 md:p-8">
                {/* Step 1: Fence Style */}
                {currentStep === 1 && (
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      Choose Your Fence Style
                    </h2>
                    <p className="text-muted-foreground mb-6">
                      Select the style that best fits your needs
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {fenceStyles.map((style) => (
                        <button
                          key={style.id}
                          onClick={() => setData({ ...data, fenceStyle: style.id })}
                          className={`relative rounded-xl overflow-hidden border-2 transition-all text-left ${
                            data.fenceStyle === style.id
                              ? "border-primary ring-2 ring-primary/20"
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <div className="relative h-32">
                            <img
                              src={style.image}
                              alt={style.title}
                              className="w-full h-full object-cover"
                            />
                            {style.popular && (
                              <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium">
                                Most Popular
                              </span>
                            )}
                            {style.premium && (
                              <span className="absolute top-2 left-2 bg-wood-dark text-white text-xs px-2 py-1 rounded-full font-medium">
                                Premium
                              </span>
                            )}
                            {data.fenceStyle === style.id && (
                              <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                                <Check className="w-4 h-4 text-primary-foreground" />
                              </div>
                            )}
                          </div>
                          <div className="p-4">
                            <div className="flex items-center justify-between mb-1">
                              <h3 className="font-semibold text-foreground">{style.title}</h3>
                              <span className="text-primary font-bold">${style.pricePerFt}/ft</span>
                            </div>
                            <p className="text-sm text-muted-foreground">{style.description}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 2: Measurements */}
                {currentStep === 2 && (
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      Property Measurements
                    </h2>
                    <p className="text-muted-foreground mb-6">
                      Don't worry about exact numbers - estimates are fine!
                    </p>

                    <div className="space-y-6">
                      {/* Linear Feet */}
                      <div>
                        <Label className="text-base font-semibold mb-3 block">
                          Estimated Linear Feet
                        </Label>
                        <div className="flex items-center gap-4">
                          <input
                            type="range"
                            min="20"
                            max="500"
                            step="10"
                            value={data.linearFeet}
                            onChange={(e) => setData({ ...data, linearFeet: Number(e.target.value) })}
                            className="flex-1 accent-primary h-2"
                          />
                          <div className="w-24 text-center">
                            <Input
                              type="number"
                              value={data.linearFeet}
                              onChange={(e) => setData({ ...data, linearFeet: Number(e.target.value) })}
                              className="text-center font-bold text-lg"
                            />
                            <span className="text-xs text-muted-foreground">feet</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          💡 Typical backyard: 100-200 ft. Not sure? We'll measure during site visit.
                        </p>
                      </div>

                      {/* Height */}
                      <div>
                        <Label className="text-base font-semibold mb-3 block">
                          Fence Height
                        </Label>
                        <div className="grid grid-cols-5 gap-2">
                          {heights.map((height) => (
                            <button
                              key={height.id}
                              onClick={() => setData({ ...data, height: height.id })}
                              className={`py-3 px-2 rounded-lg border-2 text-center transition-all ${
                                data.height === height.id
                                  ? "border-primary bg-primary/5"
                                  : "border-border hover:border-primary/50"
                              }`}
                            >
                              <div className="font-bold text-foreground">{height.label}</div>
                              {height.popular && (
                                <span className="text-[10px] text-primary">Popular</span>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Gate */}
                      <div>
                        <Label className="text-base font-semibold mb-3 block">
                          Do you need a gate?
                        </Label>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {gateOptions.map((gate) => (
                            <button
                              key={gate.id}
                              onClick={() => setData({ ...data, gate: gate.id })}
                              className={`py-4 px-4 rounded-lg border-2 text-left transition-all flex items-center justify-between ${
                                data.gate === gate.id
                                  ? "border-primary bg-primary/5"
                                  : "border-border hover:border-primary/50"
                              }`}
                            >
                              <span className="font-medium text-foreground">{gate.title}</span>
                              <span className="text-primary font-bold">
                                {gate.price === 0 ? "—" : `+$${gate.price}`}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Add-Ons */}
                {currentStep === 3 && (
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      Optional Add-Ons
                    </h2>
                    <p className="text-muted-foreground mb-6">
                      Enhance your fence with these popular options
                    </p>

                    <div className="space-y-3">
                      {addOns.map((addon) => (
                        <button
                          key={addon.id}
                          onClick={() => toggleAddOn(addon.id)}
                          className={`w-full py-4 px-5 rounded-xl border-2 text-left transition-all flex items-center justify-between ${
                            data.addOns.includes(addon.id)
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center ${
                              data.addOns.includes(addon.id)
                                ? "bg-primary border-primary"
                                : "border-muted-foreground"
                            }`}>
                              {data.addOns.includes(addon.id) && (
                                <Check className="w-4 h-4 text-primary-foreground" />
                              )}
                            </div>
                            <div>
                              <div className="font-medium text-foreground">{addon.title}</div>
                              <div className="text-sm text-muted-foreground">{addon.description}</div>
                            </div>
                          </div>
                          <span className="text-primary font-bold">
                            +${addon.price}{addon.perFt ? "/ft" : ""}
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="mt-6 p-4 bg-secondary rounded-xl">
                      <p className="text-sm text-muted-foreground">
                        💡 <strong>Pro tip:</strong> We recommend waiting 4-6 weeks before staining a new fence to allow the wood to dry properly.
                      </p>
                    </div>
                  </div>
                )}

                {/* Step 4: Contact Info */}
                {currentStep === 4 && (
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      Almost Done! Your Contact Info
                    </h2>
                    <p className="text-muted-foreground mb-6">
                      We'll send your detailed quote to this email
                    </p>

                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          placeholder="John Smith"
                          value={data.name}
                          onChange={(e) => setData({ ...data, name: e.target.value })}
                          className="mt-1.5"
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="john@example.com"
                            value={data.email}
                            onChange={(e) => setData({ ...data, email: e.target.value })}
                            className="mt-1.5"
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="(647) 123-4567"
                            value={data.phone}
                            onChange={(e) => setData({ ...data, phone: e.target.value })}
                            className="mt-1.5"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="address">Property Address (Optional)</Label>
                        <Input
                          id="address"
                          placeholder="123 Main St, Toronto, ON"
                          value={data.address}
                          onChange={(e) => setData({ ...data, address: e.target.value })}
                          className="mt-1.5"
                        />
                      </div>
                      <div>
                        <Label htmlFor="notes">Additional Notes (Optional)</Label>
                        <textarea
                          id="notes"
                          placeholder="Any special requirements or questions?"
                          value={data.notes}
                          onChange={(e) => setData({ ...data, notes: e.target.value })}
                          className="mt-1.5 w-full min-h-[100px] px-3 py-2 rounded-lg border border-input bg-background text-foreground resize-none"
                        />
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800">
                      <div className="flex items-start gap-3">
                        <Shield className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm">
                          <p className="font-medium text-green-800 dark:text-green-400">Your info is safe with us</p>
                          <p className="text-green-700 dark:text-green-500">
                            We only use it to send your quote. No spam, ever.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
                  <Button
                    variant="ghost"
                    onClick={handleBack}
                    disabled={currentStep === 1}
                    className={currentStep === 1 ? "invisible" : ""}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  <Button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="bg-primary hover:bg-primary-dark text-primary-foreground px-8"
                  >
                    {currentStep === 4 ? (
                      <>
                        Get My Quote
                        <Check className="w-4 h-4 ml-2" />
                      </>
                    ) : (
                      <>
                        Continue
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>

            {/* Sidebar - Live Estimate */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-2xl border border-border p-6 sticky top-24">
                <div className="flex items-center gap-2 mb-4">
                  <Calculator className="w-5 h-5 text-primary" />
                  <h3 className="font-bold text-foreground">Live Estimate</h3>
                </div>

                {data.fenceStyle ? (
                  <>
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Style:</span>
                        <span className="font-medium text-foreground">
                          {fenceStyles.find(s => s.id === data.fenceStyle)?.title}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Length:</span>
                        <span className="font-medium text-foreground">{data.linearFeet} ft</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Height:</span>
                        <span className="font-medium text-foreground">{data.height} ft</span>
                      </div>
                      {data.gate !== "none" && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Gate:</span>
                          <span className="font-medium text-foreground">
                            {gateOptions.find(g => g.id === data.gate)?.title}
                          </span>
                        </div>
                      )}
                      {data.addOns.length > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Add-ons:</span>
                          <span className="font-medium text-foreground">{data.addOns.length} selected</span>
                        </div>
                      )}
                    </div>

                    <div className="bg-primary/5 rounded-xl p-4 border border-primary/20">
                      <div className="text-sm text-muted-foreground mb-1">Estimated Range</div>
                      <div className="text-2xl font-bold text-primary">
                        ${estimate.low.toLocaleString()} - ${estimate.high.toLocaleString()}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Final price confirmed after site visit
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Ruler className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Select a fence style to see your estimate</p>
                  </div>
                )}

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-border space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-muted-foreground">Free site visit included</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-muted-foreground">No obligation quote</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Star className="w-4 h-4 text-primary fill-primary" />
                    <span className="text-muted-foreground">4.8/5 from 100+ reviews</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Estimator;
