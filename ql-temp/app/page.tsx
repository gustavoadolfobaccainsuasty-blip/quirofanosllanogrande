import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Specialties from "../components/Specialties";
import Features from "../components/Features";
import Doctors from "../components/Doctors";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Specialties />
      <Features />
      <Doctors />
      <Footer />
    </>
  );
}