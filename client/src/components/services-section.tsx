import { 
  Shield, 
  Lock, 
  AlertTriangle, 
  Users, 
  Monitor, 
  BookOpen,
  FileCheck,
  Search,
  Target,
  Database,
  Network,
  Eye,
  Zap,
  Cloud,
  Server,
  Cpu
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Shield,
    title: "Security Operations Center (SOC)",
    description: "24/7 managed security operations with advanced threat monitoring, incident detection, and response coordination.",
    features: ["Real-time Threat Monitoring", "Incident Response", "Security Analytics", "Compliance Reporting"],
    color: "from-cyan-400 to-blue-500",
    price: "$5,000/month"
  },
  {
    icon: Target,
    title: "Penetration Testing",
    description: "Comprehensive security assessments including network, web application, and infrastructure penetration testing.",
    features: ["Network Penetration Testing", "Web App Security Testing", "Social Engineering", "Vulnerability Assessment"],
    color: "from-red-400 to-red-600",
    price: "$3,500/engagement"
  },
  {
    icon: AlertTriangle,
    title: "Incident Response",
    description: "Rapid response services for cybersecurity incidents with forensic analysis and recovery planning.",
    features: ["24/7 Emergency Response", "Digital Forensics", "Malware Analysis", "Recovery Planning"],
    color: "from-orange-400 to-orange-600",
    price: "$2,500/incident"
  },
  {
    icon: Eye,
    title: "Threat Intelligence",
    description: "Advanced threat intelligence services providing actionable insights on emerging cyber threats.",
    features: ["Threat Hunting", "Dark Web Monitoring", "IOC Analysis", "Attribution Intelligence"],
    color: "from-purple-500 to-purple-700",
    price: "$1,800/month"
  },
  {
    icon: FileCheck,
    title: "Compliance & Audit",
    description: "Comprehensive compliance assessments for GDPR, SOX, PCI-DSS, HIPAA, and other regulatory frameworks.",
    features: ["Compliance Gap Analysis", "Audit Preparation", "Policy Development", "Training Programs"],
    color: "from-green-400 to-green-600",
    price: "$4,200/assessment"
  },
  {
    icon: BookOpen,
    title: "Cybersecurity Training",
    description: "Professional cybersecurity training and certification programs for individuals and organizations.",
    features: ["CISSP Preparation", "Ethical Hacking", "Security Awareness", "Custom Training"],
    color: "from-indigo-400 to-indigo-600",
    price: "$850/person"
  },
  {
    icon: Network,
    title: "Network Security",
    description: "Comprehensive network security solutions including firewall management, VPN setup, and network monitoring.",
    features: ["Firewall Configuration", "VPN Implementation", "Network Monitoring", "Intrusion Detection"],
    color: "from-teal-400 to-teal-600",
    price: "$2,200/month"
  },
  {
    icon: Cloud,
    title: "Cloud Security",
    description: "Cloud security assessments and implementations for AWS, Azure, and Google Cloud platforms.",
    features: ["Cloud Security Assessment", "IAM Configuration", "Data Encryption", "Compliance Monitoring"],
    color: "from-blue-400 to-blue-600",
    price: "$3,800/project"
  },
  {
    icon: Database,
    title: "Data Protection",
    description: "Comprehensive data protection services including encryption, backup strategies, and privacy compliance.",
    features: ["Data Classification", "Encryption Implementation", "Backup & Recovery", "Privacy Impact Assessment"],
    color: "from-pink-400 to-pink-600",
    price: "$2,900/month"
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Cybersecurity Services
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive cybersecurity solutions designed to protect your business from evolving cyber threats
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            
            return (
              <div 
                key={index}
                className="cyber-card hover:shadow-2xl hover:shadow-cyan-400/10 transition-all duration-300 group"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:cyber-glow`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-300 mb-4 text-sm">{service.description}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-2 text-cyan-400">Key Features:</h4>
                  <ul className="space-y-1">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-gray-300 flex items-center">
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold text-cyan-400">
                    {service.price}
                  </div>
                  <Button className={`cyber-button bg-gradient-to-r ${service.color}`}>
                    Learn More
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="cyber-card max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Need a Custom Security Solution?</h3>
            <p className="text-gray-300 mb-6">
              Our cybersecurity experts can design a tailored security strategy that meets your specific business requirements and compliance needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="cyber-button">
                Schedule Consultation
              </Button>
              <Button className="cyber-button-secondary">
                Download Security Assessment
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}