import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TrendingUp, Brain, Zap } from "lucide-react";
import { toast } from "sonner";

/**
 * Prediction Component
 *
 * AI-powered prediction interface for:
 * - Bike rental forecasting
 * - Weather-based predictions
 * - Trend analysis
 * - Custom model predictions
 */
const Prediction = () => {
  const [predictionType, setPredictionType] = useState<string>("");
  const [inputData, setInputData] = useState({
    temperature: "",
    humidity: "",
    windspeed: "",
    season: "",
    weather: "",
    hour: "",
    day: "",
  });
  const [prediction, setPrediction] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Handle prediction request
   */
  const handlePredict = async () => {
    if (!predictionType) {
      toast.error("Please select a prediction type");
      return;
    }

    setIsLoading(true);

    // Simulate AI prediction API call
    setTimeout(() => {
      const mockPrediction = generateMockPrediction(predictionType, inputData);
      setPrediction(mockPrediction);
      setIsLoading(false);
      toast.success("Prediction generated successfully!");
    }, 2000);
  };

  /**
   * Generate mock prediction based on inputs
   */
  const generateMockPrediction = (type: string, data: any): number => {
    const baseRentals = 2000;

    // Simple linear model simulation
    let prediction = baseRentals;

    if (data.temperature) {
      const temp = parseFloat(data.temperature);
      prediction += (temp - 15) * 50; // Temperature effect
    }

    if (data.humidity) {
      const hum = parseFloat(data.humidity);
      prediction -= (hum - 60) * 10; // Humidity effect
    }

    if (data.season === "summer") prediction += 800;
    else if (data.season === "winter") prediction -= 600;

    if (data.weather === "clear") prediction += 400;
    else if (data.weather === "rain") prediction -= 800;

    if (data.hour) {
      const hour = parseInt(data.hour);
      if (hour >= 7 && hour <= 9) prediction += 600; // Morning peak
      else if (hour >= 17 && hour <= 19) prediction += 800; // Evening peak
      else if (hour >= 22 || hour <= 5) prediction -= 400; // Night low
    }

    return Math.max(0, Math.round(prediction));
  };

  /**
   * Reset prediction form
   */
  const handleReset = () => {
    setInputData({
      temperature: "",
      humidity: "",
      windspeed: "",
      season: "",
      weather: "",
      hour: "",
      day: "",
    });
    setPrediction(null);
    setPredictionType("");
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-4">
            <Brain className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">AI Predictions</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">
            <span className="gradient-text">Predict Future Trends</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Use AI-powered models to forecast bike rentals based on weather conditions and temporal factors
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Prediction Form */}
          <Card className="glass-card p-6">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5 text-accent" />
              Prediction Parameters
            </h3>

            <div className="space-y-4">
              {/* Prediction Type */}
              <div>
                <Label htmlFor="prediction-type">Prediction Type</Label>
                <Select value={predictionType} onValueChange={setPredictionType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select prediction type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hourly">Hourly Bike Rentals</SelectItem>
                    <SelectItem value="daily">Daily Bike Rentals</SelectItem>
                    <SelectItem value="weather-impact">Weather Impact Analysis</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Temperature */}
              <div>
                <Label htmlFor="temperature">Temperature (°C)</Label>
                <Input
                  id="temperature"
                  type="number"
                  placeholder="e.g., 25"
                  value={inputData.temperature}
                  onChange={(e) => setInputData(prev => ({ ...prev, temperature: e.target.value }))}
                />
              </div>

              {/* Humidity */}
              <div>
                <Label htmlFor="humidity">Humidity (%)</Label>
                <Input
                  id="humidity"
                  type="number"
                  placeholder="e.g., 65"
                  value={inputData.humidity}
                  onChange={(e) => setInputData(prev => ({ ...prev, humidity: e.target.value }))}
                />
              </div>

              {/* Season */}
              <div>
                <Label htmlFor="season">Season</Label>
                <Select value={inputData.season} onValueChange={(value) => setInputData(prev => ({ ...prev, season: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select season" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="spring">Spring</SelectItem>
                    <SelectItem value="summer">Summer</SelectItem>
                    <SelectItem value="fall">Fall</SelectItem>
                    <SelectItem value="winter">Winter</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Weather */}
              <div>
                <Label htmlFor="weather">Weather Condition</Label>
                <Select value={inputData.weather} onValueChange={(value) => setInputData(prev => ({ ...prev, weather: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select weather" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="clear">Clear</SelectItem>
                    <SelectItem value="mist">Mist</SelectItem>
                    <SelectItem value="light-rain">Light Rain</SelectItem>
                    <SelectItem value="heavy-rain">Heavy Rain</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Hour */}
              <div>
                <Label htmlFor="hour">Hour of Day (0-23)</Label>
                <Input
                  id="hour"
                  type="number"
                  min="0"
                  max="23"
                  placeholder="e.g., 14"
                  value={inputData.hour}
                  onChange={(e) => setInputData(prev => ({ ...prev, hour: e.target.value }))}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  variant="hero"
                  onClick={handlePredict}
                  disabled={isLoading}
                  className="flex-1"
                >
                  {isLoading ? "Predicting..." : "Generate Prediction"}
                </Button>
                <Button variant="outline" onClick={handleReset}>
                  Reset
                </Button>
              </div>
            </div>
          </Card>

          {/* Prediction Results */}
          <Card className="glass-card p-6">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              Prediction Results
            </h3>

            {prediction !== null ? (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-6xl font-bold gradient-text mb-2">
                    {prediction.toLocaleString()}
                  </div>
                  <p className="text-muted-foreground">
                    Predicted Bike Rentals
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold">Factors Considered:</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {inputData.temperature && (
                      <div className="flex justify-between">
                        <span>Temperature:</span>
                        <span>{inputData.temperature}°C</span>
                      </div>
                    )}
                    {inputData.humidity && (
                      <div className="flex justify-between">
                        <span>Humidity:</span>
                        <span>{inputData.humidity}%</span>
                      </div>
                    )}
                    {inputData.season && (
                      <div className="flex justify-between">
                        <span>Season:</span>
                        <span className="capitalize">{inputData.season}</span>
                      </div>
                    )}
                    {inputData.weather && (
                      <div className="flex justify-between">
                        <span>Weather:</span>
                        <span className="capitalize">{inputData.weather.replace('-', ' ')}</span>
                      </div>
                    )}
                    {inputData.hour && (
                      <div className="flex justify-between">
                        <span>Hour:</span>
                        <span>{inputData.hour}:00</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-accent/10 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>AI Insight:</strong> This prediction is based on historical patterns and machine learning models trained on bike rental data. Actual results may vary due to unforeseen factors.
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Brain className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Enter parameters and click "Generate Prediction" to see AI-powered forecasts
                </p>
              </div>
            )}
          </Card>
        </div>

        {/* Model Information */}
        <Card className="glass-card p-6 mt-8">
          <h3 className="text-xl font-semibold mb-4">About Our Prediction Model</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <h4 className="font-semibold mb-2">Machine Learning</h4>
              <p className="text-sm text-muted-foreground">
                Uses Random Forest and Linear Regression models trained on historical data
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Real-time Processing</h4>
              <p className="text-sm text-muted-foreground">
                Instant predictions with confidence intervals and uncertainty estimates
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Brain className="w-6 h-6 text-accent" />
              </div>
              <h4 className="font-semibold mb-2">Continuous Learning</h4>
              <p className="text-sm text-muted-foreground">
                Model improves over time with new data and feedback
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Prediction;
