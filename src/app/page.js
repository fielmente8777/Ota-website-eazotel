import About from "@/components/About";
import Banner from "@/components/Banner";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Operation from "@/components/Operation";
import OtaChannels from "@/components/OtaChannels";
import Partner from "@/components/Partner";
import Service from "@/components/Service";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <div className="flex flex-col gap-14 ">
        <Banner />
        <About />
        <OtaChannels />
        <Service />
        <Partner />
        {/* <Operation /> */}
        <Footer />
      </div>
    </main>
  );
}
