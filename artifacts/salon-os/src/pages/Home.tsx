import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { SocialProof } from '@/components/SocialProof';
import { Features } from '@/components/Features';
import { AIFeatures } from '@/components/AIFeatures';
import { AnalyticsDemo } from '@/components/AnalyticsDemo';
import { WhiteLabel } from '@/components/WhiteLabel';
import { Pricing } from '@/components/Pricing';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <SocialProof />
      <AIFeatures />
      <Features />
      <AnalyticsDemo />
      <WhiteLabel />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
