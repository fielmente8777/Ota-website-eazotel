"use client"
import Image from 'next/image'
import React from 'react'
import otaImage from "../../public/2.svg"
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Agoda from "../../public/Group 7.svg"
import booking from "../../public/Group 4.svg"
import makeMytrip from "../../public/makemytrip-logo-797F76C823-seeklogo.svg"
import expedia from "../../public/expedia-logo-CE08C7D43E-seeklogo.svg"
import clearTrip from "../../public/cleartrip-logo-5087566D04-seeklogo.svg"
import airBnb from "../../public/airbnb-logo-7F4086530F-seeklogo.svg"
import goibibo from "../../public/airbnb-logo-7F4086530F-seeklogo.svg"
import yatra from "../../public/yatra-com-logo-523D4F386B-seeklogo 1.svg"
const OtaChannels = () => {

    const data = [
        Agoda, booking, makeMytrip, clearTrip, expedia, goibibo, yatra, airBnb,
    ]
    return (
        <div className='maxwidth w-full px-5'>
            <div className="flex flex-col justify-center p-2.5 bg-[#E8F1FD] rounded-xl">
                <div className="max-md:max-w-full">
                    <div className="flex gap-5 max-md:flex-col max-md:gap-0">
                        <div className="flex flex-col w-[34%] max-md:ml-0 max-md:w-full">
                            <Image
                                loading="lazy"
                                src={otaImage}
                                className="grow w-full aspect-[1.2] max-md:mt-9"
                            />
                        </div>
                        <div className="flex flex-col ml-5 w-[66%] max-md:ml-0 max-md:w-full">
                            <div className="flex flex-col justify-center self-stretch my-auto max-md:mt-10 max-md:max-w-full">
                                <div className="flex flex-col px-8 py-9 bg-[#E8F1FD] rounded-xl max-md:px-5 max-md:max-w-full">
                                    <div className=" atoChannel blue max-md:max-w-full">
                                        <span className="font-medium ">Listing</span>{" "}
                                        <span className="font-medium ">of Property on</span>{" "}
                                        <span className="orange font-bold">Major OTA</span>{" "}
                                        <span className="font-medium">channels</span>
                                    </div>
                                    <div className="flex gap-5 justify-between items-center self-center mt-8 max-w-full max-md:flex-wrap md:px-20" >
                                        <Swiper
                                            loop={true}
                                            autoplay={{
                                                delay: 2500,
                                                disableOnInteraction: false,
                                            }}
                                            pagination={{
                                                clickable: true,
                                            }}
                                            navigation={{
                                                nextEl: ".next",
                                                prevEl: ".prev",
                                            }}
                                            slidesPerView={2}
                                            spaceBetween={5}
                                            breakpoints={{



                                                425: {
                                                    slidesPerView: 3,
                                                    spaceBetween: 10,
                                                },


                                            }}
                                            modules={[Autoplay, Navigation]}
                                            // className="border border-[#A52323] justify-center items-center"
                                            className=" justify-center items-center"
                                        >
                                            {data.map((clint, index) => (
                                                <SwiperSlide key={index}>
                                                    <div className='min-h-[80px] h-full flex justify-center items-center'>
                                                        <Image
                                                            loading="lazy"
                                                            src={clint}
                                                            className=" max-w-full "
                                                        />
                                                    </div>
                                                </SwiperSlide>
                                            ))}
                                        </Swiper>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default OtaChannels