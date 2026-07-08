import { Check } from 'lucide-react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';

const plans = [
  {
    name: "Starter",
    price: "$79",
    description: "For independent studios and small teams.",
    features: [
      "Up to 3 staff members",
      "Intelligent Booking",
      "Basic Analytics",
      "Payment Processing (2.6% + 30¢)",
      "Standard Support"
    ]
  },
  {
    name: "Growth",
    price: "$199",
    popular: true,
    description: "For ambitious salons scaling up.",
    features: [
      "Up to 10 staff members",
      "Automated Marketing Engine",
      "Predictive Inventory",
      "Custom Branded App",
      "Priority Support"
    ]
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For multi-location salon groups.",
    features: [
      "Unlimited staff & locations",
      "Custom API Access",
      "Dedicated Success Manager",
      "White-glove Migration",
      "Lower processing rates"
    ]
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-32">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Simple, transparent pricing.</h2>
          <p className="text-lg text-muted-foreground">
            No hidden fees. No long-term contracts. Upgrade or downgrade at any time.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex flex-col p-8 rounded-3xl border ${plan.popular ? 'border-primary bg-primary/5 shadow-2xl ring-1 ring-primary/20' : 'border-border/50 bg-card'}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-0 right-0 flex justify-center">
                  <span className="bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-6 h-10">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-display font-bold">{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-muted-foreground">/mo</span>}
                </div>
              </div>

              <div className="space-y-4 flex-1 mb-8">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <Link 
                href={plan.price === "Custom" ? "/contact" : "/signup"}
                className={`w-full py-4 rounded-xl text-center font-semibold transition-colors ${plan.popular ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-secondary text-foreground hover:bg-secondary/80'}`}
              >
                {plan.price === "Custom" ? "Contact Sales" : "Start Free Trial"}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
