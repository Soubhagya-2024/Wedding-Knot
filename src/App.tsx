/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Statsbar from "./components/Statsbar";
import WhyUs from "./components/WhyUs";



export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
         <Statsbar/>
        <About />
        <Statsbar/>
        <Services />
       <WhyUs/>
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}




