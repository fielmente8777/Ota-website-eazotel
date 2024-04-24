"use client"
import React from 'react'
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
import goibibo from "../../public/goibibo-logo-DED6E21D1C-seeklogo.svg"
import yatra from "../../public/yatra-com-logo-523D4F386B-seeklogo 1.svg"
import Image from 'next/image';

const Operation = () => {

    const data = [
        Agoda, booking, makeMytrip, clearTrip, expedia, goibibo, yatra, airBnb,
    ]
    return (
        <div className='maxwidth w-[100%]'>
            <div className="text-center text-4xl font-bold leading-10 orange">
                <span className="font-medium blue">Software Used in </span>{" "}
                <br />
                <span className="orange">Operations</span>
            </div>


            <div className=" flex items-center !mt-10  px-5" >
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
                        720: {
                            slidesPerView: 4,
                            spaceBetween: 10,
                        },
                        900: {
                            slidesPerView: 7,
                            spaceBetween: 10,
                        },

                    }}
                    modules={[Autoplay, Navigation]}
                // className="border border-[#A52323] justify-center items-center"
                // className="w-full justify-center items-center"
                >
                    {data.map((clint, index) => (
                        <SwiperSlide key={index}>
                            <div className='min-h-[80px] h-full flex justify-center items-center'>
                                <Image
                                    loading="lazy"
                                    src={clint}
                                    className=" "
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}

export default Operation