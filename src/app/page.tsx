import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HeroSection } from '@/components/sections/hero';
import { AboutSection } from '@/components/sections/about';
import { ServicesSection } from '@/components/sections/services';
import { CaseStudiesSection } from '@/components/sections/case-studies';
import { BlogSection } from '@/components/sections/blog';
import { AiChatSection } from '@/components/sections/ai-chat';
import { ContactSection } from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <CaseStudiesSection />
        <BlogSection />
        <AiChatSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
