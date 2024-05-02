"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import drive from "../../public/drive.svg";
import atlassian from "../../public/atlassian.svg";
import hootsuite from "../../public/hootsuite.svg";
import meta from "../../public/meta.svg";
import canva from "../../public/canva.svg";
import figma from "../../public/figma.svg";
import buffer from "../../public/buffer.svg";

import Image from "next/image";

const Operation = () => {
  const data = [drive, atlassian, hootsuite, meta, canva, figma, buffer];
  return (
    <div className="maxwidth w-[100%]">
      <div className="text-center md:text-4xl text-2xl font-bold leading-10 orange">
        <span className="font-medium blue">Software Used in </span> <br />
        <span className="orange">Operations</span>
      </div>

      <div className=" flex items-center !mt-10  px-5">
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
              <div className="relative max-w-[120px] aspect-[4/2] flex justify-center">
                <Image loading="lazy" src={clint} alt="client" className="object-contain" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Operation;
