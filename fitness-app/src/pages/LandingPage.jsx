import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Pricing from "../components/Pricing";
import BlogTips from "../components/BlogTips";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";


const LandingPage = () => {
    
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <BlogTips/>
      <Pricing/>
      <CTASection />
      <Footer />
    </>
  );
};

export default LandingPage;
