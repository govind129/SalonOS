import { motion } from 'framer-motion';
import { CalendarClock, Users, LineChart, MessageSquare, CreditCard, Box } from 'lucide-react';

const features = [
  {
    icon: <CalendarClock className="w-6 h-6" />,
    title: "Intelligent Booking",
    description: "Self-healing calendar that predicts appointment durations based on client history and stylist speed."
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Staff Command Center",
    description: "Commission tracking, shift scheduling, and performance analytics updated in real-time."
  },
  {
    icon: <Box className="w-6 h-6" />,
    title: "Predictive Inventory",
    description: "Never run out of color. AI predicts supply needs based on upcoming appointments and auto-orders."
  },
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Automated Marketing",
    description: "Targeted SMS and email campaigns triggered by client behavior, like 'hasn't booked in 6 weeks'."
  },
  {
    icon: <CreditCard className="w-6 h-6" />,
    title: "Invisible Payments",
    description: "Card-on-file, one-tap checkout, and automated cancellation fee enforcement."
  },
  {
    icon: <LineChart className="w-6 h-6" />,
    title: "Studio Analytics",
    description: "Deep insights into revenue per hour, client retention rates, and most profitable services."
  }
];

export function Features() {
  return (
    <section id="features" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          >
            Everything you need. <br/><span className="text-muted-foreground">Nothing you don't.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            We tore down the traditional salon software and rebuilt it from first principles. Fast, beautiful, and deeply interconnected.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-card border border-border/50 hover:border-primary/50 transition-colors group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 relative z-10">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed relative z-10">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
