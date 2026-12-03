import { SiteNav } from "@/components/sections/SiteNav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Facilities } from "@/components/sections/Facilities";
import { Training } from "@/components/sections/Training";
import { Trainers } from "@/components/sections/Trainers";
import { Reviews } from "@/components/sections/Reviews";
import { Join } from "@/components/sections/Join";
import { Visit } from "@/components/sections/Visit";
import { SiteFooter } from "@/components/sections/SiteFooter";

const Index = () => (
  <>
    <SiteNav />
    <main id="main">
      <Hero />
      <About />
      <Facilities />
      <Training />
      <Trainers />
      <Reviews />
      <Join />
      <Visit />
    </main>
    <SiteFooter />
  </>
);

export default Index;
