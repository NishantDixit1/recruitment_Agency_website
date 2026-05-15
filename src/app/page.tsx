import Script from "next/script";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SpecializedFocus from "./components/SpecializedFocus";
import WhySwift from "./components/WhySwift";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Stats from "./components/Stats";
import FAQ from "./components/FAQ";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="flex-1">
        <Hero />
        <SpecializedFocus />
        <WhySwift />
        <Process />
        <Testimonials />
        <Stats />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
      <Script
        src="https://lead-generation-agent-hv16.vercel.app/widget.js"
        data-business="recruitment"
        strategy="lazyOnload"
      />
    </>
  );
}
