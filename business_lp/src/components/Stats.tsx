const stats = [
  {
    value: "10M+",
    label: "Active Users",
    description: "Trust our platform daily",
  },
  {
    value: "99.9%",
    label: "Uptime",
    description: "Guaranteed reliability",
  },
  {
    value: "150+",
    label: "Countries",
    description: "Global presence",
  },
  {
    value: "24/7",
    label: "Support",
    description: "Always here to help",
  },
];

export function Stats() {
  return (
    <section className="py-24 bg-primary/5 border-y border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-2">
              <div className="text-primary" style={{ 
                fontFamily: 'var(--font-family-poppins)',
                fontSize: 'var(--text-h1)',
                fontWeight: 'var(--font-weight-semibold)',
                lineHeight: '1.2'
              }}>
                {stat.value}
              </div>
              <h4 className="text-foreground">{stat.label}</h4>
              <p className="text-muted-foreground">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
