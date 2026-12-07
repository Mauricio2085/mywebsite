import { About } from "../components/About";
import { Portfolio } from "../components/Portfolio";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Jumbo } from "../components/Jumbo";
import { Skills } from "../components/Skills";
import { Outcomes } from "../components/Outcomes";
import { Contact } from "../components/Contact";

export default function Page() {
  return (
    <>
      <Header />
      <Jumbo />
      <Portfolio />
      <Outcomes />
      <About />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}
