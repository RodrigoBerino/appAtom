import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-primary/10 via-accent/10 to-background">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div
          className="bg-card p-12 border border-border text-center"
          style={{ borderRadius: 'var(--radius)', boxShadow: 'var(--elevation-sm)' }}
        >
          <div className="space-y-6">
            <h2 className="text-foreground">
              Ready to get started?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join thousands of businesses already using our platform to streamline 
              their operations and accelerate growth.
            </p>

            {/* Email signup form */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto pt-4">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-input-background"
              />
              <Button className="group whitespace-nowrap">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>

            <p className="text-muted-foreground pt-4" style={{ 
              fontSize: 'var(--text-label)'
            }}>
              No credit card required • 14-day free trial • Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
