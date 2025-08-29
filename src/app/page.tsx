import Header from '@/components/sections/Header'
import HeroSection from '@/components/sections/HeroSection'
import ProblemSection from '@/components/sections/ProblemSection'
import TransformationSection from '@/components/sections/TransformationSection'
import SocialProofSection from '@/components/sections/SocialProofSection'
import HowItWorksSection from '@/components/sections/HowItWorksSection'
import FeaturesSection from '@/components/sections/FeaturesSection'
import PricingSection from '@/components/sections/PricingSection'
import FAQSection from '@/components/sections/FAQSection'
import CTASection from '@/components/sections/CTASection'
import Footer from '@/components/sections/Footer'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Fixed Header */}
      <Header />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Problem/Agitator Section */}
      <ProblemSection />
      
      {/* Transformation/Promise Section */}
      <TransformationSection />
      
      {/* Social Proof Section */}
      <SocialProofSection />
      
      {/* How It Works Section */}
      <HowItWorksSection />
      
      {/* Features/Deliverables Section */}
      <FeaturesSection />
      
      {/* Pricing Section */}
      <PricingSection />
      
      {/* FAQ Section */}
      <FAQSection />
      
      {/* Final CTA Section */}
      <CTASection />
      
      {/* Footer */}
      <Footer />
    </main>
  )
}