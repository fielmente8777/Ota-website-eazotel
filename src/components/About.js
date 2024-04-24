import React from 'react'

const About = () => {
    return (
        <div className='maxwidth px-5'>
            <div className="flex gap-5 max-md:flex-col max-md:gap-0">
                <div className="flex flex-col w-[65%]  max-md:w-full">
                    <div className="flex flex-col self-stretch my-auto max-md:mt-10 max-md:w-full">
                        <div className="text-4xl font-bold leading-10 blue max-md:w-full">
                            <span className="orange">OTA</span> Optimization &
                            Listing
                        </div>
                        <div className="mt-6 para text-justify blue  max-md:w-full">
                            Unlock the full potential of Online Travel Agency (OTA) platforms
                            with Fielmente's product eazotel, your gateway to unparalleled
                            growth and visibility in the Travel industry. Our expertly crafted
                            OTA optimization services are designed to significantly elevate
                            your resort or hotel's online presence, ensuring a broader reach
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
                <div className="flex flex-col w-[35%] max-md:w-full max-md:px-5">
                    <div className="flex flex-col grow justify-center text-base leading-6 para max-md:mt-10">
                        <div className="flex flex-col px-6 py-10 bg-[#0A3A75] rounded-xl shadow-sm max-md:px-5">
                            <div className="text-3xl leading-8 text-white">
                                Get in touch now!
                            </div>
                            <div className="flex flex-col justify-center items-start px-4  mt-6 w-full text-lg leading-6 bg-white rounded-xl max-md:px-5 overflow-hidden overflow-y-hidden">
                                <div className="flex items-center gap-3 w-full">
                                    <img
                                        loading="lazy"
                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/b10711ccacfc3c106dd026644a39a699c18287f7b2c8a8ff82f95baa087778d5?"
                                        className="shrink-0 w-6 aspect-square"
                                    />
                                    <input placeholder='Your Name*' className=' outline-none py-3.5 rounded-xl ' />
                                </div>
                            </div>
                            <div className="flex flex-col justify-center items-start px-4  mt-4 w-full bg-white rounded-xl max-md:pr-5">
                                <div className="flex items-center gap-3 w-full">
                                    <img
                                        loading="lazy"
                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/39902acf7e91a83df87a202679d26a7efdce89f770db0e854880fc0b18ccfb82?"
                                        className="shrink-0 w-6 aspect-square"
                                    />
                                    <input placeholder='Phone Number*' className=' outline-none py-3.5 rounded-xl' />
                                </div>
                            </div>
                            <div className="flex flex-col justify-center items-start px-4  mt-4 w-full whitespace-nowrap bg-white rounded-xl max-md:pr-5">
                                <div className="flex items-center gap-3 w-full">
                                    <img
                                        loading="lazy"
                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/4f8fd4ca7b55b0d9ad0379554778d09cd22839bae9eb2a77f3cf4015c9d5a230?"
                                        className="shrink-0 w-6 aspect-square"
                                    />
                                    <input placeholder='Email*' className=' outline-none py-3.5 rounded-xl ' />
                                </div>
                            </div>
                            <div className="flex flex-col justify-center items-start px-4  mt-4 w-full whitespace-nowrap bg-white rounded-xl max-md:pr-5">
                                <div className="flex items-center gap-3 w-full">
                                    <img
                                        loading="lazy"
                                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/03f3be718e7fc8d24a12c371bf7ceb0a8fd36d9d35dfd3e92e409459c108e10a?"
                                        className="shrink-0 w-6 aspect-square"
                                    />
                                    <input placeholder='Message' className=' outline-none py-3.5 rounded-xl' />
                                </div>
                            </div>
                            <button type='submit' className="flex justify-center items-center px-16 py-3.5 mt-6 font-medium text-white whitespace-nowrap bg-orange rounded-xl max-md:px-5">
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About