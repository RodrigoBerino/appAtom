import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Check } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const benefits = [
  "AI-powered analytics and insights",
  "24/7 dedicated support team",
  "Advanced automation workflows",
  "Custom integrations",
  "Real-time monitoring",
  "SOC 2 compliance",
];

export function Services() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div
                className="rounded-lg overflow-hidden"
                style={{ borderRadius: 'var(--radius)' }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYyMzY1NTQ1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Business technology solutions"
                  className="w-full h-auto object-cover"
                />
              </div>
              {/* Decorative element */}
              <div
                className="absolute -top-6 -right-6 w-24 h-24 bg-primary/20"
                style={{ borderRadius: 'var(--radius)' }}
              />
              <div
                className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/20"
                style={{ borderRadius: 'var(--radius)' }}
              />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8 order-1 lg:order-2">
            <div>
              <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
                Premium Services
              </Badge>
              <h2 className="text-foreground mb-4">
                Built for modern businesses
              </h2>
              <p className="text-muted-foreground">
                Our platform is designed to help you achieve more with less effort. 
                From small startups to enterprise organizations, we have the tools you need.
              </p>
            </div>

            <div className="space-y-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div
                    className="mt-1 flex-shrink-0 w-5 h-5 bg-primary/10 flex items-center justify-center"
                    style={{ borderRadius: 'var(--radius-sm)' }}
                  >
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <p className="text-foreground">{benefit}</p>
                </div>
              ))}
            </div>

            <Button size="lg" className="mt-8">
              Learn More About Our Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
