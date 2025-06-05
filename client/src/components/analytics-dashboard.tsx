import { useQuery } from "@tanstack/react-query";
import { useWebSocket } from "@/hooks/use-websocket";
import { useEffect, useState } from "react";
import { TrendingUp, Users, DollarSign, Calendar } from "lucide-react";

interface OccupancyData {
  spaceType: string;
  current: number;
  capacity: number;
  percentage: number;
}

export default function AnalyticsDashboard() {
  const [occupancyData, setOccupancyData] = useState<OccupancyData[]>([]);

  const { data: analytics, isLoading } = useQuery({
    queryKey: ['/api/analytics/summary'],
    refetchInterval: 30000
  });

  const { lastMessage } = useWebSocket({
    onMessage: (message) => {
      if (message.type === 'occupancy_update') {
        setOccupancyData(message.data);
      }
    }
  });

  useEffect(() => {
    // Initial load of occupancy data
    fetch('/api/analytics/occupancy')
      .then(res => res.json())
      .then(data => setOccupancyData(data))
      .catch(console.error);
  }, []);

  if (isLoading) {
    return (
      <section className="py-20 bg-slate-dark/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-64">
            <div className="text-cyan-400">Loading analytics...</div>
          </div>
        </div>
      </section>
    );
  }

  const getOccupancyColor = (percentage: number) => {
    if (percentage >= 80) return "from-cyan-400 to-purple-500";
    if (percentage >= 60) return "from-purple-500 to-purple-700";
    return "from-red-400 to-red-600";
  };

  const formatSpaceType = (type: string) => {
    return type.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <section id="analytics" className="py-20 bg-slate-dark/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Real-Time Analytics
            </span>
          </h2>
          <p className="text-xl text-gray-300">AI-powered insights for smarter workspace management</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Live Occupancy Chart */}
          <div className="cyber-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Live Occupancy</h3>
              <div className="flex items-center text-green-400">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
                <span className="text-sm font-mono">LIVE</span>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-dark-blue/50 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-green-400">
                  {Math.round(occupancyData.reduce((acc, item) => acc + item.percentage, 0) / occupancyData.length) || 78}%
                </div>
                <div className="text-sm text-gray-400">Occupied</div>
              </div>
              <div className="bg-dark-blue/50 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-cyan-400">
                  {occupancyData.filter(item => item.percentage < 100).length || 12}
                </div>
                <div className="text-sm text-gray-400">Available</div>
              </div>
              <div className="bg-dark-blue/50 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-yellow-400">3</div>
                <div className="text-sm text-gray-400">Maintenance</div>
              </div>
            </div>
            
            <div className="space-y-3">
              {occupancyData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm">{formatSpaceType(item.spaceType)}</span>
                  <div className="flex-1 mx-4 bg-dark-blue/50 rounded-full h-2">
                    <div 
                      className={`bg-gradient-to-r ${getOccupancyColor(item.percentage)} h-2 rounded-full transition-all duration-300`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-cyan-400">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Predictions */}
          <div className="cyber-card">
            <h3 className="text-xl font-bold mb-6">AI Predictions</h3>
            <div className="space-y-6">
              <div className="bg-dark-blue/50 rounded-xl p-4">
                <div className="flex items-center mb-3">
                  <TrendingUp className="w-5 h-5 text-cyan-400 mr-3" />
                  <span className="font-medium">Peak Hours Forecast</span>
                </div>
                <p className="text-sm text-gray-300 mb-3">Based on historical data and current trends</p>
                <div className="text-cyan-400 font-mono text-sm">
                  {analytics?.aiPredictions?.nextPeakTime || "Next peak: 2:30 PM - 4:00 PM"} 
                  ({analytics?.aiPredictions?.confidence || 96}% confidence)
                </div>
              </div>

              <div className="bg-dark-blue/50 rounded-xl p-4">
                <div className="flex items-center mb-3">
                  <DollarSign className="w-5 h-5 text-purple-400 mr-3" />
                  <span className="font-medium">Optimization Suggestion</span>
                </div>
                <p className="text-sm text-gray-300 mb-3">AI recommends adjusting pricing</p>
                <div className="text-purple-400 font-mono text-sm">
                  Reduce Room-A pricing by 15% at 3 PM
                </div>
              </div>

              <div className="bg-dark-blue/50 rounded-xl p-4">
                <div className="flex items-center mb-3">
                  <Calendar className="w-5 h-5 text-red-400 mr-3" />
                  <span className="font-medium">Demand Forecast</span>
                </div>
                <p className="text-sm text-gray-300 mb-3">Tomorrow's expected utilization</p>
                <div className="text-red-400 font-mono text-sm">
                  {analytics?.aiPredictions?.expectedOccupancy || 92}% utilization expected (↑8%)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
