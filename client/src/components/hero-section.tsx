import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Brain, Mic, Search } from "lucide-react";
import { aiClient } from "@/lib/ai-client";
import { useQuery } from "@tanstack/react-query";

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isListening, setIsListening] = useState(false);

  const handleVoiceSearch = () => {
    setIsListening(true);
    // Simulate voice recognition
    setTimeout(() => {
      setSearchQuery("Creative meeting room for 8 people");
      setIsListening(false);
    }, 2000);
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    try {
      const results = await aiClient.searchSpaces({
        query: searchQuery,
        teamSize: 8,
        duration: 2
      });
      console.log("Search results:", results);
    } catch (error) {
      console.error("Search failed:", error);
    }
  };

  // Get analytics for stats display
  const { data: analytics } = useQuery({
    queryKey: ['/api/analytics/summary'],
    refetchInterval: 30000
  });

  return (
    <section className="relative min-h-screen flex items-center justify-center gradient-mesh">
      <div className="absolute inset-0 bg-dark-navy/80"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="slide-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Cybersecurity
            </span><br />
            <span>Workspace Solutions</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Secure, intelligent workspace booking for SOC centers, penetration testing labs, 
            compliance suites, and cybersecurity training facilities.
          </p>

          {/* AI-Powered Search Bar */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="cyber-card">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Brain className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5" />
                  <Input
                    type="text"
                    placeholder="Tell AI what kind of space you need..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="cyber-input pl-12"
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={handleVoiceSearch}
                    className="cyber-button-secondary"
                    disabled={isListening}
                  >
                    <Mic className={`w-4 h-4 mr-2 ${isListening ? 'text-red-400' : 'text-cyan-400'}`} />
                    {isListening ? 'Listening...' : 'Voice'}
                  </Button>
                  <Button onClick={handleSearch} className="cyber-button">
                    <Search className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="text-sm text-gray-400">AI Suggestions:</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="px-3 py-1 bg-cyan-400/20 text-cyan-400 rounded-full text-sm hover:bg-cyan-400/30 transition-colors"
                  onClick={() => setSearchQuery("SOC command center for 12 analysts")}
                >
                  SOC command center for 12 analysts
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm hover:bg-purple-500/30 transition-colors"
                  onClick={() => setSearchQuery("Penetration testing lab with isolation")}
                >
                  Penetration testing lab with isolation
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm hover:bg-red-500/30 transition-colors"
                  onClick={() => setSearchQuery("Incident response war room")}
                >
                  Incident response war room
                </Button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <div className="cyber-card text-center">
              <div className="text-2xl font-bold text-cyan-400">
                {analytics?.totalSpaces ? `${analytics.totalSpaces}K+` : '50K+'}
              </div>
              <div className="text-sm text-gray-300">Spaces Available</div>
            </div>
            <div className="cyber-card text-center">
              <div className="text-2xl font-bold text-purple-400">99.9%</div>
              <div className="text-sm text-gray-300">AI Accuracy</div>
            </div>
            <div className="cyber-card text-center">
              <div className="text-2xl font-bold text-red-400">24/7</div>
              <div className="text-sm text-gray-300">Smart Support</div>
            </div>
            <div className="cyber-card text-center">
              <div className="text-2xl font-bold text-green-400">30s</div>
              <div className="text-sm text-gray-300">Avg. Booking</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 floating-element">
        <div className="w-16 h-16 cyber-card flex items-center justify-center">
          <Brain className="w-8 h-8 text-cyan-400" />
        </div>
      </div>
      <div className="absolute bottom-40 right-10 floating-element" style={{ animationDelay: '-2s' }}>
        <div className="w-20 h-20 cyber-card flex items-center justify-center">
          <Brain className="w-10 h-10 text-purple-500" />
        </div>
      </div>
    </section>
  );
}
