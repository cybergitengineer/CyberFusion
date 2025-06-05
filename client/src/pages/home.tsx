import NavigationHeader from "@/components/navigation-header";
import HeroSection from "@/components/hero-section";
import AIFeaturesSection from "@/components/ai-features-section";
import FeaturedSpacesSection from "@/components/featured-spaces-section";
import ServicesSection from "@/components/services-section";
import AnalyticsDashboard from "@/components/analytics-dashboard";
import AIAssistantChat from "@/components/ai-assistant-chat";
import CTASection from "@/components/cta-section";
import Footer from "@/components/footer";
import { Bot } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [showChat, setShowChat] = useState(false);

  return (
    <div className="min-h-screen bg-dark-navy text-white overflow-x-hidden">
      <NavigationHeader />
      <HeroSection />
      <AIFeaturesSection />
      <FeaturedSpacesSection />
      <ServicesSection />
      <AnalyticsDashboard />
      <AIAssistantChat />
      <CTASection />
      <Footer />
      
      {/* Floating AI Assistant Button */}
      <button 
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full shadow-2xl shadow-cyan-400/25 flex items-center justify-center hover:shadow-cyan-400/40 transition-all duration-300 cyber-glow"
      >
        <Bot className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
