import { useState } from "react";
import { Box, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NavigationHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 glassmorphism">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
              <Box className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              CybeRooms
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#spaces" className="hover:text-cyan-400 transition-colors">SOC Centers</a>
            <a href="#ai-features" className="hover:text-cyan-400 transition-colors">Security Features</a>
            <a href="#analytics" className="hover:text-cyan-400 transition-colors">Threat Analytics</a>
            <a href="#services" className="hover:text-cyan-400 transition-colors">Services</a>
            <a href="#enterprise" className="hover:text-cyan-400 transition-colors">Enterprise</a>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" className="hidden md:block hover:text-cyan-400">
              Sign In
            </Button>
            <Button className="cyber-button">
              Get Started
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-600 pt-4 pb-6">
            <div className="flex flex-col space-y-4">
              <a href="#spaces" className="hover:text-cyan-400 transition-colors">SOC Centers</a>
              <a href="#ai-features" className="hover:text-cyan-400 transition-colors">Security Features</a>
              <a href="#services" className="hover:text-cyan-400 transition-colors">Services</a>
              <a href="#analytics" className="hover:text-cyan-400 transition-colors">Threat Analytics</a>
              <a href="#enterprise" className="hover:text-cyan-400 transition-colors">Enterprise</a>
              <Button variant="ghost" className="justify-start hover:text-cyan-400">
                Sign In
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
