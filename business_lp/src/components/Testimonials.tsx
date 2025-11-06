import { Card } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    content: "This platform has completely transformed how we operate. The automation features alone have saved us countless hours every week.",
    author: "Sarah Johnson",
    role: "CEO, TechCorp",
    initials: "SJ",
    rating: 5,
  },
  {
    content: "Outstanding support and incredibly intuitive interface. Our team was up and running in no time. Highly recommended!",
    author: "Michael Chen",
    role: "Product Manager, InnovateLabs",
    initials: "MC",
    rating: 5,
  },
  {
    content: "The scalability and performance are exceptional. We've grown 10x and the platform has handled it seamlessly.",
    author: "Emily Rodriguez",
    role: "CTO, GrowthHub",
    initials: "ER",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-foreground mb-4">
            Loved by thousands of businesses
          </h2>
          <p className="text-muted-foreground">
            See what our customers have to say about their experience with our platform.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 border-border bg-card"
              style={{ borderRadius: 'var(--radius)' }}
            >
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-foreground">{testimonial.content}</p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-foreground" style={{ 
                      fontWeight: 'var(--font-weight-medium)'
                    }}>
                      {testimonial.author}
                    </p>
                    <p className="text-muted-foreground" style={{ 
                      fontSize: 'var(--text-label)'
                    }}>
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
