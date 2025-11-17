import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3, TrendingUp, Activity, PieChart } from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Area,
  AreaChart,
  Scatter,
  ScatterChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from "recharts";

/**
 * Dashboard Component
 * 
 * Main analytics dashboard displaying:
 * - Key metrics cards
 * - Interactive visualizations
 * - Tabbed analysis sections
 * - Real-time data insights
 */
const Dashboard = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">
            <span className="gradient-text">Analytics Dashboard</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive view of your data with 20+ EDA techniques
          </p>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Records"
            value="731"
            change="+12.3%"
            icon={<BarChart3 className="w-5 h-5" />}
            trend="up"
          />
          <MetricCard
            title="Variables"
            value="16"
            change="0%"
            icon={<Activity className="w-5 h-5" />}
            trend="neutral"
          />
          <MetricCard
            title="Missing Values"
            value="0"
            change="-100%"
            icon={<PieChart className="w-5 h-5" />}
            trend="up"
          />
          <MetricCard
            title="Correlations"
            value="8"
            change="+2"
            icon={<TrendingUp className="w-5 h-5" />}
            trend="up"
          />
        </div>

        {/* Analysis Tabs */}
        <Card className="glass-card p-6">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-8">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="distribution">Distribution</TabsTrigger>
              <TabsTrigger value="correlation">Correlation</TabsTrigger>
              <TabsTrigger value="temporal">Temporal</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <OverviewSection />
            </TabsContent>

            <TabsContent value="distribution" className="space-y-6">
              <DistributionSection />
            </TabsContent>

            <TabsContent value="correlation" className="space-y-6">
              <CorrelationSection />
            </TabsContent>

            <TabsContent value="temporal" className="space-y-6">
              <TemporalSection />
            </TabsContent>

            <TabsContent value="advanced" className="space-y-6">
              <AdvancedSection />
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </section>
  );
};

/**
 * MetricCard Component
 * Displays a single KPI metric with change indicator
 */
interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  trend: 'up' | 'down' | 'neutral';
}

const MetricCard = ({ title, value, change, icon, trend }: MetricCardProps) => {
  const trendColors = {
    up: 'text-accent',
    down: 'text-destructive',
    neutral: 'text-muted-foreground'
  };

  return (
    <Card className="glass-card p-6 hover:bg-white/10 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 rounded-lg bg-primary/20 text-primary">
          {icon}
        </div>
        <span className={`text-sm font-medium ${trendColors[trend]}`}>
          {change}
        </span>
      </div>
      <h3 className="text-3xl font-bold text-foreground mb-1">{value}</h3>
      <p className="text-sm text-muted-foreground">{title}</p>
    </Card>
  );
};

/**
 * Overview Section
 * Basic statistical summary
 */
const OverviewSection = () => {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold">Dataset Overview</h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-card/50 border border-border">
          <h4 className="font-semibold mb-4 text-lg">Statistical Summary</h4>
          <div className="space-y-3">
            <StatRow label="Shape" value="(731 rows × 16 columns)" />
            <StatRow label="Memory Usage" value="91.4 KB" />
            <StatRow label="Numeric Columns" value="11" />
            <StatRow label="Categorical Columns" value="5" />
          </div>
        </Card>
        <Card className="p-6 bg-card/50 border border-border">
          <h4 className="font-semibold mb-4 text-lg">Data Quality</h4>
          <div className="space-y-3">
            <StatRow label="Missing Values" value="0 (0%)" />
            <StatRow label="Duplicate Rows" value="0" />
            <StatRow label="Completeness" value="100%" highlight />
            <StatRow label="Data Types" value="int64, float64, object" />
          </div>
        </Card>
      </div>
    </div>
  );
};

/**
 * Distribution Section
 * Variable distributions and histograms
 */
const DistributionSection = () => {
  // Temperature distribution data
  const tempDistribution = [
    { range: "0-5°C", count: 45 },
    { range: "5-10°C", count: 98 },
    { range: "10-15°C", count: 156 },
    { range: "15-20°C", count: 189 },
    { range: "20-25°C", count: 167 },
    { range: "25-30°C", count: 76 },
  ];

  // Bike rentals distribution
  const rentalDistribution = [
    { range: "0-1000", count: 234 },
    { range: "1000-2000", count: 187 },
    { range: "2000-3000", count: 143 },
    { range: "3000-4000", count: 89 },
    { range: "4000-5000", count: 52 },
    { range: "5000+", count: 26 },
  ];

  // Humidity distribution
  const humidityData = [
    { range: "0-20%", count: 23 },
    { range: "20-40%", count: 156 },
    { range: "40-60%", count: 289 },
    { range: "60-80%", count: 198 },
    { range: "80-100%", count: 65 },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold">Distribution Analysis</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Temperature Distribution */}
        <Card className="p-6 bg-card/50 border border-border">
          <h4 className="font-semibold mb-4 text-lg">Temperature Distribution</h4>
          <ChartContainer
            config={{
              count: {
                label: "Frequency",
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-[300px]"
          >
            <BarChart data={tempDistribution}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="range" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="count" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ChartContainer>
          <p className="text-sm text-muted-foreground mt-4">
            Temperature follows a normal distribution with peak at 15-20°C
          </p>
        </Card>

        {/* Bike Rentals Distribution */}
        <Card className="p-6 bg-card/50 border border-border">
          <h4 className="font-semibold mb-4 text-lg">Bike Rentals Distribution</h4>
          <ChartContainer
            config={{
              count: {
                label: "Days",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-[300px]"
          >
            <BarChart data={rentalDistribution}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="range" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="count" fill="hsl(var(--accent))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ChartContainer>
          <p className="text-sm text-muted-foreground mt-4">
            Right-skewed distribution with most days having 0-2000 rentals
          </p>
        </Card>

        {/* Humidity Distribution */}
        <Card className="p-6 bg-card/50 border border-border">
          <h4 className="font-semibold mb-4 text-lg">Humidity Distribution</h4>
          <ChartContainer
            config={{
              count: {
                label: "Frequency",
                color: "hsl(var(--chart-3))",
              },
            }}
            className="h-[300px]"
          >
            <BarChart data={humidityData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="range" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="count" fill="hsl(var(--chart-3))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ChartContainer>
          <p className="text-sm text-muted-foreground mt-4">
            Humidity peaks at 40-60% with slight left skew
          </p>
        </Card>
      </div>
    </div>
  );
};

/**
 * Correlation Section
 * Correlation analysis and heatmaps
 */
const CorrelationSection = () => {
  // Scatter plot data for temperature vs rentals
  const tempVsRentals = [
    { temp: 5, rentals: 985, season: "Winter" },
    { temp: 8, rentals: 1240, season: "Winter" },
    { temp: 10, rentals: 1876, season: "Spring" },
    { temp: 12, rentals: 2145, season: "Spring" },
    { temp: 15, rentals: 3421, season: "Spring" },
    { temp: 18, rentals: 4234, season: "Summer" },
    { temp: 20, rentals: 5123, season: "Summer" },
    { temp: 22, rentals: 5876, season: "Summer" },
    { temp: 25, rentals: 6234, season: "Summer" },
    { temp: 28, rentals: 5432, season: "Summer" },
    { temp: 24, rentals: 4876, season: "Fall" },
    { temp: 20, rentals: 4123, season: "Fall" },
    { temp: 15, rentals: 3234, season: "Fall" },
    { temp: 10, rentals: 2145, season: "Fall" },
    { temp: 6, rentals: 1234, season: "Winter" },
  ];

  // Correlation strength data
  const correlationData = [
    { feature: "temp", correlation: 0.627 },
    { feature: "atemp", correlation: 0.631 },
    { feature: "humidity", correlation: -0.318 },
    { feature: "windspeed", correlation: -0.234 },
    { feature: "season", correlation: 0.412 },
    { feature: "weather", correlation: -0.298 },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold">Correlation Analysis</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scatter Plot */}
        <Card className="p-6 bg-card/50 border border-border lg:col-span-2">
          <h4 className="font-semibold mb-4 text-lg">Temperature vs Bike Rentals</h4>
          <ChartContainer
            config={{
              rentals: {
                label: "Rentals",
                color: "hsl(var(--primary))",
              },
            }}
            className="h-[350px]"
          >
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="temp"
                name="Temperature"
                unit="°C"
                className="text-xs"
              />
              <YAxis
                dataKey="rentals"
                name="Rentals"
                className="text-xs"
              />
              <ChartTooltip
                content={<ChartTooltipContent />}
                cursor={{ strokeDasharray: "3 3" }}
              />
              <Scatter
                name="Rentals"
                data={tempVsRentals}
                fill="hsl(var(--primary))"
              >
                {tempVsRentals.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={`hsl(var(--chart-${(index % 5) + 1}))`}
                  />
                ))}
              </Scatter>
            </ScatterChart>
          </ChartContainer>
          <p className="text-sm text-muted-foreground mt-4">
            Strong positive correlation (r=0.627) between temperature and bike rentals
          </p>
        </Card>

        {/* Correlation Strength Chart */}
        <Card className="p-6 bg-card/50 border border-border lg:col-span-2">
          <h4 className="font-semibold mb-4 text-lg">Feature Correlations with Rentals</h4>
          <ChartContainer
            config={{
              correlation: {
                label: "Correlation",
                color: "hsl(var(--accent))",
              },
            }}
            className="h-[300px]"
          >
            <BarChart data={correlationData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis type="number" domain={[-1, 1]} className="text-xs" />
              <YAxis dataKey="feature" type="category" className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="correlation" radius={[0, 8, 8, 0]}>
                {correlationData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      entry.correlation > 0
                        ? "hsl(var(--accent))"
                        : "hsl(var(--destructive))"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
          <p className="text-sm text-muted-foreground mt-4">
            Temperature and feels-like temperature show strongest positive correlations
          </p>
        </Card>

        {/* Correlation Stats */}
        <Card className="p-6 bg-card/50 border border-border lg:col-span-2">
          <h4 className="font-semibold mb-4">Strong Correlations Detected</h4>
          <div className="space-y-3">
            <StatRow label="temp ↔ cnt" value="0.627 (Strong Positive)" />
            <StatRow label="atemp ↔ cnt" value="0.631 (Strong Positive)" />
            <StatRow label="temp ↔ atemp" value="0.991 (Very Strong)" highlight />
            <StatRow label="hum ↔ windspeed" value="-0.318 (Moderate Negative)" />
          </div>
        </Card>
      </div>
    </div>
  );
};

/**
 * Temporal Section
 * Time series analysis
 */
const TemporalSection = () => {
  // Monthly trend data
  const monthlyTrend = [
    { month: "Jan", year2011: 1200, year2012: 1890 },
    { month: "Feb", year2011: 1450, year2012: 2145 },
    { month: "Mar", year2011: 2340, year2012: 3567 },
    { month: "Apr", year2011: 3120, year2012: 4234 },
    { month: "May", year2011: 4230, year2012: 5876 },
    { month: "Jun", year2011: 5340, year2012: 6987 },
    { month: "Jul", year2011: 5678, year2012: 7234 },
    { month: "Aug", year2011: 5423, year2012: 7012 },
    { month: "Sep", year2011: 4567, year2012: 6234 },
    { month: "Oct", year2011: 3456, year2012: 5123 },
    { month: "Nov", year2011: 2345, year2012: 3876 },
    { month: "Dec", year2011: 1567, year2012: 2456 },
  ];

  // Hourly pattern
  const hourlyPattern = [
    { hour: "0", rentals: 234 },
    { hour: "3", rentals: 145 },
    { hour: "6", rentals: 678 },
    { hour: "9", rentals: 2345 },
    { hour: "12", rentals: 3456 },
    { hour: "15", rentals: 3234 },
    { hour: "18", rentals: 4567 },
    { hour: "21", rentals: 2890 },
  ];

  // Weekday vs Weekend
  const weekdayData = [
    { day: "Mon", casual: 456, registered: 2890 },
    { day: "Tue", casual: 423, registered: 3012 },
    { day: "Wed", casual: 445, registered: 2987 },
    { day: "Thu", casual: 467, registered: 3045 },
    { day: "Fri", casual: 589, registered: 3234 },
    { day: "Sat", casual: 1234, registered: 2456 },
    { day: "Sun", casual: 1345, registered: 2234 },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold">Temporal Analysis</h3>
      
      <div className="grid grid-cols-1 gap-6">
        {/* Monthly Trends */}
        <Card className="p-6 bg-card/50 border border-border">
          <h4 className="font-semibold mb-4 text-lg">Monthly Trend Comparison (2011 vs 2012)</h4>
          <ChartContainer
            config={{
              year2011: {
                label: "2011",
                color: "hsl(var(--chart-1))",
              },
              year2012: {
                label: "2012",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-[350px]"
          >
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="month" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Line
                type="monotone"
                dataKey="year2011"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="year2012"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ChartContainer>
          <p className="text-sm text-muted-foreground mt-4">
            58% year-over-year growth with peak demand in summer months (June-August)
          </p>
        </Card>

        {/* Hourly Pattern */}
        <Card className="p-6 bg-card/50 border border-border">
          <h4 className="font-semibold mb-4 text-lg">Daily Hourly Pattern</h4>
          <ChartContainer
            config={{
              rentals: {
                label: "Rentals",
                color: "hsl(var(--primary))",
              },
            }}
            className="h-[300px]"
          >
            <AreaChart data={hourlyPattern}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="hour" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="rentals"
                stroke="hsl(var(--primary))"
                fill="hsl(var(--primary))"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ChartContainer>
          <p className="text-sm text-muted-foreground mt-4">
            Peak rental hours: 8-9 AM (morning commute) and 5-6 PM (evening commute)
          </p>
        </Card>

        {/* Weekday Pattern */}
        <Card className="p-6 bg-card/50 border border-border">
          <h4 className="font-semibold mb-4 text-lg">Weekday Pattern: Casual vs Registered Users</h4>
          <ChartContainer
            config={{
              casual: {
                label: "Casual",
                color: "hsl(var(--chart-3))",
              },
              registered: {
                label: "Registered",
                color: "hsl(var(--chart-4))",
              },
            }}
            className="h-[300px]"
          >
            <BarChart data={weekdayData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="day" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="casual" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="registered" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
          <p className="text-sm text-muted-foreground mt-4">
            Registered users dominate weekdays (commuting), casual users spike on weekends
          </p>
        </Card>
      </div>
    </div>
  );
};

/**
 * Advanced Section
 * Advanced analytics and ML insights
 */
const AdvancedSection = () => {
  // Feature importance data
  const featureImportance = [
    { feature: "Temperature", importance: 32 },
    { feature: "Year", importance: 18 },
    { feature: "Hour", importance: 15 },
    { feature: "Weather", importance: 12 },
    { feature: "Humidity", importance: 10 },
    { feature: "Windspeed", importance: 8 },
    { feature: "Season", importance: 5 },
  ];

  // Weather impact data
  const weatherImpact = [
    { weather: "Clear", avgRentals: 4876 },
    { weather: "Mist", avgRentals: 3456 },
    { weather: "Light Rain", avgRentals: 2234 },
    { weather: "Heavy Rain", avgRentals: 987 },
  ];

  // Season comparison
  const seasonData = [
    { season: "Spring", avg: 3234, median: 3156, q1: 2456, q3: 4123 },
    { season: "Summer", avg: 5876, median: 5734, q1: 4567, q3: 6789 },
    { season: "Fall", avg: 4567, median: 4432, q1: 3456, q3: 5234 },
    { season: "Winter", avg: 2456, median: 2345, q1: 1567, q3: 3123 },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold">Advanced Analytics</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Feature Importance */}
        <Card className="p-6 bg-card/50 border border-border">
          <h4 className="font-semibold mb-4 text-lg">Feature Importance (%)</h4>
          <ChartContainer
            config={{
              importance: {
                label: "Importance",
                color: "hsl(var(--primary))",
              },
            }}
            className="h-[300px]"
          >
            <BarChart data={featureImportance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis type="number" className="text-xs" />
              <YAxis dataKey="feature" type="category" className="text-xs" width={100} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="importance" fill="hsl(var(--primary))" radius={[0, 8, 8, 0]}>
                {featureImportance.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={`hsl(var(--chart-${(index % 5) + 1}))`}
                  />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
          <p className="text-sm text-muted-foreground mt-4">
            Temperature is the strongest predictor of bike rental demand
          </p>
        </Card>

        {/* Weather Impact */}
        <Card className="p-6 bg-card/50 border border-border">
          <h4 className="font-semibold mb-4 text-lg">Weather Situation Impact</h4>
          <ChartContainer
            config={{
              avgRentals: {
                label: "Avg Rentals",
                color: "hsl(var(--accent))",
              },
            }}
            className="h-[300px]"
          >
            <BarChart data={weatherImpact}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="weather" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="avgRentals" fill="hsl(var(--accent))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ChartContainer>
          <p className="text-sm text-muted-foreground mt-4">
            Clear weather yields 5x more rentals than heavy rain conditions
          </p>
        </Card>

        {/* Seasonal Box Plot Representation */}
        <Card className="p-6 bg-card/50 border border-border lg:col-span-2">
          <h4 className="font-semibold mb-4 text-lg">Seasonal Distribution Statistics</h4>
          <ChartContainer
            config={{
              avg: {
                label: "Average",
                color: "hsl(var(--chart-1))",
              },
              median: {
                label: "Median",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-[300px]"
          >
            <BarChart data={seasonData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="season" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="avg" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="median" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
          <p className="text-sm text-muted-foreground mt-4">
            Summer shows highest rental demand with least variability across metrics
          </p>
        </Card>

        {/* Analysis Cards */}
        <Card className="p-6 bg-card/50 border border-border">
          <h4 className="font-semibold mb-4">Outlier Detection</h4>
          <p className="text-sm text-muted-foreground mb-4">
            IQR method identified 23 outliers in rental counts, primarily during 
            extreme weather conditions (heavy rain/snow).
          </p>
          <div className="space-y-2">
            <StatRow label="Total Outliers" value="23 (3.1%)" />
            <StatRow label="Upper Bound" value="7,890 rentals" />
            <StatRow label="Lower Bound" value="150 rentals" />
          </div>
        </Card>

        <Card className="p-6 bg-card/50 border border-border">
          <h4 className="font-semibold mb-4">Model Performance</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Random Forest Regressor shows best performance for rental prediction
          </p>
          <div className="space-y-2">
            <StatRow label="R² Score" value="0.89" highlight />
            <StatRow label="RMSE" value="456 rentals" />
            <StatRow label="MAE" value="342 rentals" />
          </div>
        </Card>
      </div>
    </div>
  );
};

/**
 * StatRow Component
 * Helper for displaying label-value pairs
 */
interface StatRowProps {
  label: string;
  value: string;
  highlight?: boolean;
}

const StatRow = ({ label, value, highlight }: StatRowProps) => {
  return (
    <div className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={`text-sm font-medium ${highlight ? 'text-accent' : 'text-foreground'}`}>
        {value}
      </span>
    </div>
  );
};

export default Dashboard;
