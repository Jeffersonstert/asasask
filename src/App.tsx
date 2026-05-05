import TopNav from "./components/TopNav";
import Hero from "./components/Hero";
import SubNav from "./components/SubNav";
import DashboardMockup from "./components/DashboardMockup";
import Templates from "./components/Templates";
import FeaturesGrid from "./components/FeaturesGrid";
import AccordionAndCTA from "./components/AccordionAndCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div
      style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}
    >
      <TopNav />
      <Hero />
      <SubNav />
      <DashboardMockup />
      <Templates />
      <FeaturesGrid />
      <AccordionAndCTA />
      <Footer />
    </div>
  );
}
