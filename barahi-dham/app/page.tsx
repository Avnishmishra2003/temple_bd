import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import AttractionsSection from "./components/AttractionsSection";
import CampaignSection from "./components/CampaignSection";
import TimelineSection from "./components/TimelineSection";
import GallerySection from "./components/GallerySection";
import DonationSection from "./components/DonationSection";
import NewsSection from "./components/NewsSection";
import VolunteerSection from "./components/VolunteerSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <AttractionsSection />
        <CampaignSection />
        <TimelineSection />
        <GallerySection />
        <DonationSection />
        <NewsSection />
        <VolunteerSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
