"use client"
import { useState } from "react";

const About = () => {

  const host = "https://nexon.eazotel.com/eazotel/addEazotelClientQuery";

  const [formData, setFormData] = useState({
    username: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleChnage = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const preparedData = {
        "fullName": formData.username,
        "Number": formData.phone,
        "Email": formData.email,
        "Business_Name": "",
        "location": "",
        "numberOfProperties": "",
        "countryCode": "",
        "Message": formData.message,
      };
      const response = await fetch(host, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(preparedData)
      });


      if (response.ok) {
        console.log("Successfully submitted", response.status)
      }
    } catch (error) {
      console.log("Error: ", error);
    }

    setFormData({
      username: "",
      phone: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="maxwidth">
      <div className="flex gap-5 max-lg:flex-col max-md:gap-0">
        <div className="flex flex-col lg:w-[65%]">
          <div className="flex flex-col self-stretch my-auto max-md:mt-10 max-md:w-full">
            <div className="text-4xl font-bold leading-10 blue max-md:w-full">
              <span className="orange">OTA</span> Optimization & Listing
            </div>
            <div className="mt-6 para text-justify blue  max-md:w-full">
              Unlock the full potential of Online Travel Agency (OTA) platforms
              with Fielmente&apos; s product eazotel, your gateway to unparalleled
              growth and visibility in the Travel industry. Our expertly crafted
              OTA optimization services are designed to significantly elevate
              your resort or hotel&apos;s online presence, ensuring a broader reach
              and enhanced bookings. With Eazotel OTA distribution channel,
              experience the power of strategic distribution channel management
              that not only boosts your visibility but also drives substantial
              revenue growth.
              <br />
              <br />
              Trust us to transform your OTA listings into compelling,
              high-visibility profiles that captivate a global audience and
              convert browsers into bookers.
              <br />
              <br />
              This version aims to be more dynamic and emphasizes the benefits
              and outcomes of your service, creating a more compelling narrative
              for potential clients.
            </div>
          </div>
        </div>
        <div className="flex lg:w-[35%]">
          <div className="flex flex-col w-full justify-center text-base leading-6 para max-md:mt-10">
            <form onSubmit={handleSubmit} className="flex flex-col px-6 py-10 bg-[#0A3A75] rounded-xl shadow-sm max-md:px-5">
              <div className="text-3xl leading-8 text-white">
                Get in touch now!
              </div>

              <div className="flex flex-col justify-center items-start px-4  mt-6 w-full text-lg leading-6 bg-white rounded-xl max-md:px-5">
                <div className="flex items-center gap-3 w-full">
                  <img
                    loading="lazy"
                    alt="profile"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/b10711ccacfc3c106dd026644a39a699c18287f7b2c8a8ff82f95baa087778d5?"
                    className="shrink-0 w-6 aspect-square"
                  />
                  <input
                    placeholder="Your Name*"
                    name="username"
                    value={formData.username}
                    onChange={handleChnage}
                    required
                    className=" outline-none py-3.5 rounded-xl w-full"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center items-start px-4  mt-4 w-full bg-white rounded-xl max-md:pr-5">
                <div className="flex items-center gap-3 w-full">
                  <img
                    loading="lazy"
                    alt="profile"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/39902acf7e91a83df87a202679d26a7efdce89f770db0e854880fc0b18ccfb82?"
                    className="shrink-0 w-6 aspect-square"
                  />
                  <input
                    placeholder="Phone Number*"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChnage}
                    required
                    className=" outline-none py-3.5 rounded-xl"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center items-start px-4  mt-4 w-full whitespace-nowrap bg-white rounded-xl max-md:pr-5">
                <div className="flex items-center gap-3 w-full">
                  <img
                    loading="lazy"
                    alt="email"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/4f8fd4ca7b55b0d9ad0379554778d09cd22839bae9eb2a77f3cf4015c9d5a230?"
                    className="shrink-0 w-6 aspect-square"
                  />
                  <input
                    placeholder="Email*"
                    name="email"
                    value={formData.email}
                    onChange={handleChnage}
                    required
                    className=" outline-none py-3.5 rounded-xl "
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center items-start px-4  mt-4 w-full whitespace-nowrap bg-white rounded-xl max-md:pr-5">
                <div className="flex items-center gap-3 w-full">
                  <img
                    loading="lazy"
                    alt="message"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/03f3be718e7fc8d24a12c371bf7ceb0a8fd36d9d35dfd3e92e409459c108e10a?"
                    className="shrink-0 w-6 aspect-square"
                  />
                  <input
                    placeholder="Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChnage}
                    required
                    className=" outline-none py-3.5 rounded-xl"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="flex justify-center items-center px-16 py-3.5 mt-6 font-medium text-white whitespace-nowrap bg-orange rounded-xl max-md:px-5"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
