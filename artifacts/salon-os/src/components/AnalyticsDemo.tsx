import { motion } from 'framer-motion';
import { useState } from 'react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, type TooltipProps } from 'recharts';

const weeklyData = [
  { name: 'Mon', revenue: 4000, projected: 4400 },
  { name: 'Tue', revenue: 3000, projected: 3200 },
  { name: 'Wed', revenue: 4500, projected: 4800 },
  { name: 'Thu', revenue: 5200, projected: 5600 },
  { name: 'Fri', revenue: 7800, projected: 8200 },
  { name: 'Sat', revenue: 9500, projected: 9800 },
  { name: 'Sun', revenue: 6000, projected: 6500 },
];

const monthlyData = [
  { name: 'Jan', revenue: 32000, projected: 34000 },
  { name: 'Feb', revenue: 28000, projected: 30000 },
  { name: 'Mar', revenue: 36000, projected: 37500 },
  { name: 'Apr', revenue: 42000, projected: 44000 },
  { name: 'May', revenue: 39000, projected: 41000 },
  { name: 'Jun', revenue: 48000, projected: 50000 },
  { name: 'Jul', revenue: 52000, projected: 54000 },
];

const statsMap = {
  weekly: [
    { label: 'Weekly Revenue', value: '$40,000', trend: '+12.5%' },
    { label: 'Client Retention', value: '84%', trend: '+2.1%' },
    { label: 'Avg Ticket', value: '$145', trend: '+$15' },
    { label: 'Utilization', value: '92%', trend: '+5%' },
  ],
  monthly: [
    { label: 'Monthly Revenue', value: '$52,000', trend: '+18.2%' },
    { label: 'New Clients', value: '47', trend: '+8' },
    { label: 'Avg Ticket', value: '$158', trend: '+$28' },
    { label: 'Utilization', value: '95%', trend: '+8%' },
  ],
};

function CustomTooltip({ active, payload, label }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-xl p-3 shadow-xl text-sm">
      <p className="font-semibold mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-muted-foreground capitalize">{entry.dataKey}:</span>
          <span className="font-medium">${Number(entry.value).toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

export function AnalyticsDemo() {
  const [view, setView] = useState<'weekly' | 'monthly'>('weekly');
  const data = view === 'weekly' ? weeklyData : monthlyData;
  const stats = statsMap[view];

  return (
    <section className="py-32">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Real-time studio health.</h2>
          <p className="text-lg text-muted-foreground">
            Stop guessing if you had a good week. SalonOS gives you Wall Street grade analytics, simplified for salon owners.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-card border border-border/50 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
          
          {/* Tab toggle */}
          <div className="flex items-center justify-between mb-10">
            <div className="flex bg-secondary/60 rounded-xl p-1">
              <button
                onClick={() => setView('weekly')}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${view === 'weekly' ? 'bg-card shadow text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
              >
                This Week
              </button>
              <button
                onClick={() => setView('monthly')}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${view === 'monthly' ? 'bg-card shadow text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
              >
                This Month
              </button>
            </div>
            <div className="hidden md:flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="inline-block w-8 border-b-2 border-primary" /> Actual</span>
              <span className="flex items-center gap-1.5"><span className="inline-block w-8 border-b-2 border-dashed border-muted-foreground/60" /> Projected</span>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</span>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-display font-bold">{stat.value}</span>
                  <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">{stat.trend}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="h-[360px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                  tickFormatter={(val: number) => val >= 1000 ? `$${val/1000}k` : `$${val}`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="projected" 
                  stroke="hsl(var(--muted-foreground))" 
                  strokeDasharray="5 5"
                  fillOpacity={0} 
                  strokeWidth={2}
                  name="projected"
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="hsl(var(--primary))" 
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                  strokeWidth={3}
                  name="revenue"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
