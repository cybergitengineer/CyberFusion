import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="py-20 gradient-mesh relative">
      <div className="absolute inset-0 bg-dark-navy/80"></div>
      <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Experience the{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Future of Workspaces?
          </span>
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Join thousands of companies already using AI-powered workspace solutions to optimize their productivity and reduce costs.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button className="cyber-button text-lg px-8 py-4">
            Start Free Trial
          </Button>
          <Button className="cyber-button-secondary text-lg px-8 py-4">
            Schedule Demo
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto text-center">
          <div>
            <div className="text-2xl font-bold text-cyan-400 mb-2">30-Day</div>
            <div className="text-sm text-gray-300">Free Trial</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-400 mb-2">24/7</div>
            <div className="text-sm text-gray-300">AI Support</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-red-400 mb-2">99.9%</div>
            <div className="text-sm text-gray-300">Uptime SLA</div>
          </div>
        </div>
      </div>
    </section>
  );
}
