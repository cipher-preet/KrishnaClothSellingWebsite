import BestSellers from "@/components/homepage/BestSellers";
import Hero from "@/components/homepage/Hero";
import TrendingSection from "../components/homepage/TrendingSection";
import CategoryAndTestimonials from "../components/homepage/ClientTestomonial";

export default function Home() {
  return (
    <>
      <Hero />
      <BestSellers />
      <TrendingSection />
      <CategoryAndTestimonials />
    </>
  );
}
