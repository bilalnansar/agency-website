
import HomeSections from "@/components/HomeSections";
import HeroSection from "../components/HeroSection";

import Navbar from "../components/Navbar";
import Footer from "@/components/Footer";
import WorkSection from "@/components/WorkSection";
export default function Home() {
  return (
    <>
      <Navbar/>

      <main>
        <HeroSection/>
        <HomeSections />
        <WorkSection/>
        
        <Footer/>
      </main>
    </>
  );
}
