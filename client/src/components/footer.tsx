import { Box } from "lucide-react";
import { SiTwitter, SiLinkedin, SiGithub } from "react-icons/si";

export default function Footer() {
  const aiFeatures = [
    "Smart Recommendations",
    "Predictive Analytics", 
    "Voice Commands",
    "Virtual Tours",
    "AI Assistant"
  ];

  const enterpriseFeatures = [
    "Custom Solutions",
    "API Integration",
    "White Label",
    "24/7 Support",
    "SLA Options"
  ];

  return (
    <footer className="bg-slate-dark border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
                <Box className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                CybeRooms
              </span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Revolutionizing workspace booking with AI-powered recommendations, predictive analytics, and seamless automation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 cyber-card flex items-center justify-center hover:bg-cyan-400/20 transition-colors">
                <SiTwitter className="w-5 h-5 text-cyan-400" />
              </a>
              <a href="#" className="w-10 h-10 cyber-card flex items-center justify-center hover:bg-cyan-400/20 transition-colors">
                <SiLinkedin className="w-5 h-5 text-cyan-400" />
              </a>
              <a href="#" className="w-10 h-10 cyber-card flex items-center justify-center hover:bg-cyan-400/20 transition-colors">
                <SiGithub className="w-5 h-5 text-cyan-400" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">AI Features</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {aiFeatures.map((feature, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    {feature}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Enterprise</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {enterpriseFeatures.map((feature, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    {feature}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center">
          <div className="text-sm text-gray-400">
            © 2024 CybeRooms. All rights reserved. Powered by AI.
          </div>
          <div className="flex space-x-6 text-sm text-gray-400 mt-4 sm:mt-0">
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">AI Ethics</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
