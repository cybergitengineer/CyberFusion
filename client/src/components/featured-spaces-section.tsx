import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Star, ArrowRight } from "lucide-react";

export default function FeaturedSpacesSection() {
  const { data: spaces, isLoading } = useQuery({
    queryKey: ['/api/spaces']
  });

  if (isLoading) {
    return (
      <section id="spaces" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-64">
            <div className="text-cyan-400">Loading spaces...</div>
          </div>
        </div>
      </section>
    );
  }

  const featuredSpaces = spaces?.slice(0, 3) || [];

  const getAIMatchColor = (score: number) => {
    if (score >= 95) return "text-cyan-400 bg-cyan-400/20";
    if (score >= 90) return "text-purple-400 bg-purple-400/20";
    return "text-orange-400 bg-orange-400/20";
  };

  const getBookButtonColor = (index: number) => {
    const colors = [
      "from-cyan-400 to-purple-500",
      "from-purple-500 to-purple-700",
      "from-red-400 to-red-600"
    ];
    return colors[index % colors.length];
  };

  return (
    <section id="spaces" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-4">AI-Selected Spaces</h2>
            <p className="text-gray-300">Curated by our intelligent recommendation engine</p>
          </div>
          <Button className="cyber-button-secondary">
            View All Spaces
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredSpaces.map((space: any, index: number) => {
            const aiScore = parseFloat(space.aiScore) || 95 - (index * 3);
            
            return (
              <div 
                key={space.id}
                className="cyber-card hover:shadow-2xl hover:shadow-cyan-400/10 transition-all duration-300 group overflow-hidden p-0"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={space.imageUrl} 
                    alt={space.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getAIMatchColor(aiScore)}`}>
                      AI Match: {aiScore}%
                    </span>
                    <div className="flex items-center text-yellow-400">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="ml-1 text-sm">{space.rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{space.name}</h3>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">{space.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-cyan-400">
                      ${space.hourlyRate}
                      <span className="text-sm text-gray-400">/hour</span>
                    </div>
                    <Button className={`cyber-button bg-gradient-to-r ${getBookButtonColor(index)}`}>
                      Book Now
                    </Button>
                  </div>
                  
                  {/* Amenities */}
                  <div className="mt-4 flex flex-wrap gap-1">
                    {space.amenities?.slice(0, 3).map((amenity: string, idx: number) => (
                      <span 
                        key={idx}
                        className="px-2 py-1 bg-gray-700/50 rounded text-xs text-gray-300"
                      >
                        {amenity.replace('-', ' ')}
                      </span>
                    ))}
                    {space.amenities?.length > 3 && (
                      <span className="px-2 py-1 bg-gray-700/50 rounded text-xs text-gray-300">
                        +{space.amenities.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
