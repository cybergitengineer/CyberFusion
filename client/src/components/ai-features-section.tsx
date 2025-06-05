import { 
  Shield, 
  Lock, 
  AlertTriangle, 
  Users, 
  Monitor, 
  TrendingUp,
  Code,
  Eye,
  Brain,
  Cpu,
  Zap,
  BarChart,
  FileCheck,
  Search,
  Target,
  Database
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Threat Intelligence Integration",
    description: "AI-powered workspace matching based on threat levels, security clearances, and operational requirements.",
    color: "from-cyan-400 to-cyan-600",
    textColor: "text-cyan-400",
    tech: "Threat ML Active",
    techIcon: Code
  },
  {
    icon: Lock,
    title: "Zero-Trust Access Control",
    description: "Biometric authentication, multi-factor verification, and continuous security validation for workspace access.",
    color: "from-purple-500 to-purple-700",
    textColor: "text-purple-400",
    tech: "ZTA Processing",
    techIcon: Eye
  },
  {
    icon: AlertTriangle,
    title: "Incident Response Coordination",
    description: "Automated crisis room allocation, team assembly, and resource provisioning during security incidents.",
    color: "from-red-400 to-red-600",
    textColor: "text-red-400",
    tech: "Response AI",
    techIcon: Brain
  },
  {
    icon: Users,
    title: "Security Operations Center",
    description: "24/7 SOC workspace management with threat monitoring integration and analyst coordination.",
    color: "from-green-400 to-green-600",
    textColor: "text-green-400",
    tech: "SOC Engine",
    techIcon: Cpu
  },
  {
    icon: Monitor,
    title: "Compliance Monitoring",
    description: "Real-time workspace compliance tracking for GDPR, SOX, PCI-DSS, and HIPAA requirements.",
    color: "from-yellow-400 to-orange-500",
    textColor: "text-yellow-400",
    tech: "Compliance AI",
    techIcon: FileCheck
  },
  {
    icon: TrendingUp,
    title: "Security Analytics",
    description: "Predictive threat modeling, vulnerability assessment scheduling, and security posture optimization.",
    color: "from-indigo-400 to-blue-600",
    textColor: "text-indigo-400",
    tech: "SecOps ML",
    techIcon: BarChart
  }
];

export default function AIFeaturesSection() {
  return (
    <section id="ai-features" className="py-20 bg-slate-dark/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Cybersecurity Features
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Advanced AI-powered security workspace management for threat detection, incident response, and compliance operations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            const TechIconComponent = feature.techIcon;
            
            return (
              <div 
                key={index}
                className="cyber-card hover:shadow-2xl hover:shadow-cyan-400/10 transition-all duration-300 group"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:cyber-glow`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-300 mb-6">{feature.description}</p>
                <div className={`${feature.textColor} font-mono text-sm flex items-center`}>
                  <TechIconComponent className="w-4 h-4 mr-2" />
                  {feature.tech}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
