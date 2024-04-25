"use client"

const Banner = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <div className="flex justify-center items-center bg-blue py-16 px-5">
      <div className="maxwidth">
        <div className="flex flex-col text-white max-w-[713px] mx-auto">
          <h1 className="w-full text-2xl leading-8 text-center max-md:max-w-full flex-wrap">
            Unlock the full potential of online travel agency (OTA)
          </h1>
          <div className="mt-4 w-full text-[52px] font-bold text-center leading-[60px] max-md:max-w-full max-md:text-4xl max-md:leading-[51px]">
            OTA Listing & Optimisation
            <br />
            Proposal
          </div>
          <button onClick={() => scrollToSection('service')} className="justify-center self-center p-2.5 mt-6 text-base font-semibold bg-orange-600 rounded-lg max-md:px-5">
            Explore Services
          </button>
        </div>
      </div>
    </div>
  );
};
export default Banner;
