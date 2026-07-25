import { Analytics } from "@vercel/analytics/react";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Experiences from "./sections/Experiences";
import CodingProfile from "./sections/CodingProfile";
import Contacts from "./sections/Contacts";
import Footer from "./sections/Footer";

const App = () => {
  return (
    <div className="container mx-auto max-w-7xl">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Experiences />
      <CodingProfile />
      <Contacts />
      <Footer />
      <Analytics />
    </div>
  );
};

export default App;
