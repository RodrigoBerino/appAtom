import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ArrowRight, PlayCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <Badge className="bg-accent/10 text-accent border-accent/20 hover:bg-accent/20">
              ✨ New: AI-Powered Solutions
            </Badge>
            
            <div className="space-y-4">
              <h1 className="text-foreground">
                Transform Your Business with Innovation
              </h1>
              <p className="text-muted-foreground max-w-xl">
                Empower your team with cutting-edge technology solutions. 
                We help businesses scale efficiently and achieve their goals faster.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="group">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="group">
                <PlayCircle className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="pt-8 border-t border-border">
              <p className="text-muted-foreground mb-4">Trusted by leading companies</p>
              <div className="flex flex-wrap gap-8 items-center opacity-60">
                <span className="text-foreground">Google</span>
                <span className="text-foreground">Microsoft</span>
                <span className="text-foreground">Amazon</span>
                <span className="text-foreground">Meta</span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="rounded-lg overflow-hidden" style={{ borderRadius: 'var(--radius)' }}>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtfGVufDF8fHx8MTc2MjM1MDY5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern office team collaboration"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-card p-6 shadow-md border border-border" style={{ borderRadius: 'var(--radius)', boxShadow: 'var(--elevation-sm)' }}>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary">✓</span>
                </div>
                <div>
                  <h4 className="text-foreground">99.9% Uptime</h4>
                  <p className="text-muted-foreground">Guaranteed reliability</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
