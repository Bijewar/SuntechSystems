import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import ProjectsSection from '@/components/ProjectsSection';
import AboutSection from '@/components/AboutSection';
import StatsSection from '@/components/StatsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CTABanner from '@/components/CTABanner';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Suntech System - Premium Tensile Structures & Architecture',
  description: 'Award-winning tensile structures, gazebos, awnings, and architectural solutions. Transform your outdoor spaces with Suntech System.',
  keywords: 'tensile structures, gazebos, awnings, car parking, restaurant structures, tents',
  openGraph: {
    title: 'Suntech System - Premium Tensile Structures',
    description: 'Transform your outdoor spaces with innovative tensile architecture solutions',
    type: 'website',
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <Navigation />
      <main>
        <HeroSection />
        <ServicesSection />
        <div className="max-w-7xl mx-auto">
          <StatsSection />
        </div>
        <ProjectsSection />
        <AboutSection />
        <TestimonialsSection />
        <CTABanner />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
