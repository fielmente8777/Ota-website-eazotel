"use client";
import { useState } from "react";
import axios from "axios";
import Image from "next/image";
import Container from "./Container";
const About = () => {
  // const host = "https://nexon.eazotel.com/eazotel/addEazotelClientQuery";
  // const host = "https://nexon.eazotel.com/eazotel/addEazotelClientQuery";

  // const [formData, setFormData] = useState({
  //   username: "",
  //   phone: "",
  //   email: "",
  //   message: "",
  // });

  // const handleChnage = (e) => {
  //   const { name, value } = e.target;

  //   setFormData({
  //     ...formData,
  //     [name]: value,
  //   });
  // };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     const preparedData = {
  //       "fullName": formData.username,
  //       "Number": formData.phone,
  //       "Email": formData.email,
  //       "Business_Name": "",
  //       "location": "",
  //       "numberOfProperties": "",
  //       "countryCode": "",
  //       "Message": formData.message,
  //     };
  //     const response = await fetch(host, {
  //       method: "POST",
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify(preparedData)
  //     });

  //     if (response.ok) {
  //       console.log("Successfully submitted", response.status)
  //     }
  //   } catch (error) {
  //     console.log("Error: ", error);
  //   }

  //   setFormData({
  //     username: "",
  //     phone: "",
  //     email: "",
  //     message: "",
  //   });
  // };

  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userMessage, setUserMessage] = useState("");
  const [userHotelName, setUserHotelName] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [formRes, setFormRes] = useState(false);

  const [selectedCategories, setSelectedCategories] = useState([]);

  const [openPopup, setOpenPopup] = useState(false);
  const [popupMsg, setPopupMsg] = useState("");
  const [loader, setLoader] = useState(false);

  // const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormRes(true);

    if (userPhone.length > 10) {
      alert("Phone number should not exceed 10 digits.");
      setLoader(false);
      setFormRes(false);
      return;
    }

    try {
      setLoader(true);
      const data = await axios.post(
        "https://gn.eazotel.com/api/v1/public/leads",
        {
          // Eazotel's own account, the same one eazotel.com's forms use
          domain: "fielmente",
          email: userEmail,
          name: userName,
          phone: userPhone,
          subject: userHotelName,
          message: userMessage,
          source: "webform",
          sourceUrl: window.location.href,
        }
      );
      if (data.data?.success) {
        setLoader(false);
        // router.push('/thank-you');
        setPopupMsg("You information has been Received");
        setOpenPopup(true);
        setFormRes(true);
        setUserName("");
        setUserEmail("");
        setUserMessage("");
        setUserHotelName("");

        setUserPhone("");
      } else {
        setLoader(false);
        setPopupMsg("Something went wrong!");
        setOpenPopup(false);
        setFormRes(false);
      }
    } catch (error) {
      setLoader(false);
      console.error("Error submitting form:", error);
      setFormRes(false);
      alert("Something went wrong!");
    }
  };

  const onClose = () => {
    setOpenPopup(!openPopup);
  };

  const data = [
    {
      src:"/icon/ExpertiseinHospitality.gif",
      title: "Maximize Your OTA Potential with Eazotel",
      desc: ["Leverage Eazotel's advanced product, Eazotel, to unlock growth and visibility in the travel industry."],
    },
    {
      src:"/icon/optseo.gif",
      title: "Expert OTA Optimization Services",
      desc: [
        "Boost your resort or hotel's online presence with tailored optimization strategies.",
        "Ensure a broader reach to target audiences across global markets.",
      ],
    },
    {
      src:"/icon/StrategicSocial MediaMarketing.gif",
      title: "Strategic Distribution Channel Management",
      desc: [
        "Utilize Eazotel's OTA distribution channel for seamless management of your listings.",
        "Drive visibility and revenue growth through strategic distribution.",
      ],
    },
    {
      src:"/icon/ExceptionalHospitality.gif",
      title: "Compelling and High-Visibility Listings",
      desc: [
        "Transform OTA profiles into engaging, high-performing listings that attract and convert.",
        "Enhance your brand's global appeal and increase booking potential.",
      ],
    },
    {
      src:"/icon/CustomizedHospitality.gif",
      title: "Elevate Your Revenue and Bookings",
      desc: [
        "Capture the attention of global travellers and turn browsers into loyal bookers.",
        "Achieve substantial growth in bookings and revenue with our proven approach.",
      ],
    },
    {
      src:"/icon/graph.gif",
      title: "Trusted Partner in Your OTA Success",
      desc: [
        "Rely on Eazotel to redefine your hotel's online presence and performance.",
        "Experience the benefits of a comprehensive, dynamic solution for OTA excellence.",
      ],
    },
  ];

  return (
    <Container>
      <div className="flex flex-col items-center justify-center gap-5">
        <div className="">
          <h2 className="lg:text-4xl text-2xl font-semibold blue">
            <strong className="orange">OTA</strong> Optimization & Listing
          </h2>
        </div>
        <div className="grid md:grid-cols-3 grid-cols-1 gap-4 mt-5">
          {data.map((item, index) => (
            <div className="w-full flex flex-col gap-4 border border-gray-300 p-4 rounded-sm  shadow-xl hover:scale-x-95 hover:shadow-lg hover:-translate-y-1 transition ease-in-out duration-700" key={index}>
              <div className="">
                <Image src={item.src} alt={item.title} width={85} height={85} />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="lg:text-2xl blue text-lg font-medium capitalize">{item.title}</h3>
                {item?.desc?.map((desc, index) => (
                  <p key={index} className="lg:text-base text-sm blue">{desc}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default About;

// export const OtaCards = () => {
//   return (

//   )
// }

{
  /* <div className="mt-6 para text-justify blue  max-md:w-full">
              Unlock the full potential of Online Travel Agency (OTA) platforms
              with Eazotel&apos; s product eazotel, your gateway to
              unparalleled growth and visibility in the Travel industry. Our
              expertly crafted OTA optimization services are designed to
              significantly elevate your resort or hotel&apos;s online presence,
              ensuring a broader reach and enhanced bookings. With Eazotel OTA
              distribution channel, experience the power of strategic
              distribution channel management that not only boosts your
              visibility but also drives substantial revenue growth.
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
            </div> */
}

{
  /* <div className="flex lg:w-[35%]">
          <div className="flex flex-col w-full justify-center text-base leading-6 para max-md:mt-10">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col px-6 py-10 bg-[#0A3A75] rounded-xl shadow-sm max-md:px-5"
            >
              <div className="text-3xl leading-8 text-white">
                Get in touch now!
              </div>

              <div className="flex flex-col justify-center items-start px-4  mt-6 w-full text-lg leading-6 bg-white rounded-xl max-md:px-5">
                <div className="flex items-center gap-3 w-full">
                  <Image
                    width={20}
                    height={20}
                    alt="profile"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/b10711ccacfc3c106dd026644a39a699c18287f7b2c8a8ff82f95baa087778d5?"
                    className="shrink-0 w-6 aspect-square"
                  />
                  <input
                    placeholder="Your Name*"
                    name="username"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                    className=" outline-none py-3.5 rounded-xl w-full"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center items-start px-4  mt-4 w-full bg-white rounded-xl max-md:pr-5">
                <div className="flex items-center gap-3 w-full">
                  <Image
                    width={20}
                    height={20}
                    alt="profile"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/39902acf7e91a83df87a202679d26a7efdce89f770db0e854880fc0b18ccfb82?"
                    className="shrink-0 w-6 aspect-square"
                  />
                  <input
                    placeholder="Phone Number*"
                    name="phone"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    required
                    className=" outline-none py-3.5 rounded-xl"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center items-start px-4  mt-4 w-full whitespace-nowrap bg-white rounded-xl max-md:pr-5">
                <div className="flex items-center gap-3 w-full">
                  <Image
                    width={20}
                    height={20}
                    alt="email"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/4f8fd4ca7b55b0d9ad0379554778d09cd22839bae9eb2a77f3cf4015c9d5a230?"
                    className="shrink-0 w-6 aspect-square"
                  />
                  <input
                    placeholder="Email*"
                    name="email"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    required
                    className=" outline-none py-3.5 rounded-xl "
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center items-start px-4  mt-4 w-full whitespace-nowrap bg-white rounded-xl max-md:pr-5">
                <div className="flex items-center gap-3 w-full">
                  <Image
                    width={20}
                    height={20}
                    alt="message"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/03f3be718e7fc8d24a12c371bf7ceb0a8fd36d9d35dfd3e92e409459c108e10a?"
                    className="shrink-0 w-6 aspect-square"
                  />
                  <input
                    placeholder="Message"
                    name="message"
                    value={userMessage}
                    onChange={(e) => setUserMessage(e.target.value)}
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
        </div> */
}
