import { Card } from "./ui/card";
import { Zap, Shield, TrendingUp, Users, Globe, Lock } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized performance ensures your applications run at peak speed.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption and security protocols protect your data.",
  },
  {
    icon: TrendingUp,
    title: "Scale Effortlessly",
    description: "Grow your business without worrying about infrastructure limits.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Work together seamlessly with real-time collaboration tools.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Deploy anywhere in the world with our distributed infrastructure.",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description: "Your data stays yours. We never sell or share your information.",
  },
];

export function Features() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-foreground mb-4">
            Everything you need to succeed
          </h2>
          <p className="text-muted-foreground">
            Our comprehensive platform provides all the tools and features your business needs to thrive in the digital age.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-6 hover:shadow-lg transition-shadow border-border bg-card"
                style={{ borderRadius: 'var(--radius)' }}
              >
                <div className="space-y-4">
                  <div
                    className="w-12 h-12 bg-primary/10 flex items-center justify-center"
                    style={{ borderRadius: 'var(--radius)' }}
                  >
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
