import { useState } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import DataUpload from "@/components/DataUpload";
import Dashboard from "@/components/Dashboard";
import AIChatbot from "@/components/AIChatbot";
import Prediction from "@/components/Prediction";
import Footer from "@/components/Footer";

/**
 * Index Page
 * 
 * Main landing page that orchestrates all components:
 * - Navigation bar
 * - Hero section with CTA
 * - Data upload interface
 * - Analytics dashboard
 * - AI chatbot for insights
 * - Footer
 * 
 * State Management:
 * - uploadedFile: Tracks currently uploaded dataset
 * - showDashboard: Controls dashboard visibility after upload
 */
const Index = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [showDashboard, setShowDashboard] = useState(false);

  /**
   * Handle file upload completion
   * @param file - The uploaded CSV file
   */
  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    setShowDashboard(true);
    
    // Smooth scroll to dashboard
    setTimeout(() => {
      document.getElementById('dashboard')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed navigation */}
      <Navigation />
      
      {/* Main content with top padding for fixed nav */}
      <main className="pt-16">
        {/* Hero Section */}
        <section id="home">
          <Hero />
        </section>

        {/* Features/Upload Section */}
        <section id="features">
          <DataUpload onFileUpload={handleFileUpload} />
        </section>

        {/* Dashboard Section - Only visible after upload */}
        {showDashboard && (
          <section id="dashboard">
            <Dashboard />
          </section>
        )}

        {/* Prediction Section */}
        <section id="prediction">
          <Prediction />
        </section>

        {/* AI Chatbot Section */}
        <section id="chat">
          <AIChatbot />
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
