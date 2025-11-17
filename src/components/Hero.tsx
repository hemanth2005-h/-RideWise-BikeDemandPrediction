import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, BarChart3, Brain } from "lucide-react";

/**
 * Hero Component
 * 
 * Main landing section with:
 * - Gradient animated background
 * - Call-to-action buttons
 * - Feature highlights with icons
 * - Floating animation effects
 */
const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/10" />
      
      {/* Floating orbs for visual interest */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      
      <div className="container relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card animate-pulse-glow">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-foreground">AI-Powered Data Analysis</span>
          </div>
          
          {/* Main heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
            <span className="gradient-text">Explore Your Data</span>
            <br />
            <span className="text-foreground">Like Never Before</span>
          </h1>
          
          {/* Description */}
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Advanced exploratory data analysis platform with AI-powered insights, 
            real-time visualizations, and intelligent recommendations. 
            Transform raw data into actionable intelligence.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              variant="hero" 
              size="xl"
              className="group"
            >
              Start Analyzing
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="glass" 
              size="xl"
            >
              View Demo
            </Button>
          </div>
          
          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
            <FeatureCard
              icon={<BarChart3 className="w-6 h-6" />}
              title="20+ EDA Techniques"
              description="Comprehensive analysis methods from basic stats to advanced visualizations"
            />
            <FeatureCard
              icon={<Brain className="w-6 h-6" />}
              title="AI Insights"
              description="Get intelligent recommendations and automated pattern detection"
            />
            <FeatureCard
              icon={<Sparkles className="w-6 h-6" />}
              title="Interactive Viz"
              description="Beautiful, responsive charts that adapt to your data"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * FeatureCard Component
 * 
 * Displays individual feature highlights with:
 * - Icon
 * - Title
 * - Description
 * - Glassmorphism effect
 */
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  return (
    <div className="glass-card p-6 hover:bg-white/10 transition-all duration-300 group cursor-pointer">
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="p-3 rounded-lg bg-primary/20 text-primary group-hover:bg-accent/20 group-hover:text-accent transition-colors">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default Hero;
