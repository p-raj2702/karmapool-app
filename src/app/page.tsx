import { Hero } from '@/components/home/hero';
import { HowItWorks } from '@/components/home/how-it-works';
import { FeaturedServices } from '@/components/home/featured-services';
import { Testimonials } from '@/components/home/testimonials';
import { CommunitySpotlight } from '@/components/home/community-spotlight';
import { CtaSection } from '@/components/home/cta-section';

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <FeaturedServices />
      <CommunitySpotlight />
      <Testimonials />
      <CtaSection />
    </>
  );
}
