import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Pillars from "@/components/Pillars";
import ExperimentGrid from "@/components/ExperimentGrid";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Pillars />
        <div id="experiments">
          <ExperimentGrid />
        </div>
      </main>
      <Footer />
    </>
  );
}
