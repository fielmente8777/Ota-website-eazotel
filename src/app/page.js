import About from "../components/About";
import Banner from "../components/Banner";
import ConsultationForm from "../components/ConsultationForm";
// import Footer from "../components/Footer";
import MIleStonesNew from "../components/MIleStonesNew";
// import Navbar from "../components/Navbar";
import Operation from "../components/Operation";
import OtaChannels from "../components/OtaChannels";
import Partner from "../components/Partner";
import Service from "../components/Service";
import WhatWeOffer from "../components/WhatWeOffer";
import CallToAction from "../components/CallToAction";
import OurClientNew from "../components/OurClientNew";
import OurServices from "../components/ourServices";
import RevenueServices from "../components/RevenueServices";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Banner />
      <MIleStonesNew />
      <WhatWeOffer />
      <div className="flex flex-col gap-16 mt-3">
        <About />
        {/* <Service /> */}

        <CallToAction />
        <OurServices />
        <RevenueServices />
        <OtaChannels />
        <CallToAction />
        <OurClientNew />
        {/* <Partner /> */}
        {/* <Operation /> */}
        <ConsultationForm />
      </div>
    </main>
  );
}
