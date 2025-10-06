'use client';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-cube';
import 'swiper/css/pagination';
import { Autoplay, EffectCube, Pagination } from 'swiper/modules';
import Image from 'next/image';

const SwiperImg = [
    { img: "/img/6_right.jpg" },
    { img: "/img/1581_right.jpg" },
    { img: "/img/1583_right.jpg" },
    { img: "/img/4589_right.jpg" },
    { img: "/img/4653_right.jpg" },
    { img: "/img/4655_right.jpg" },
];

export default function SwiperHero() {
    return (
        <Swiper
            effect={'cube'}
            grabCursor={true}
            loop={true}
            autoplay={{
                delay: 2500,
                disableOnInteraction: false,
            }}
            cubeEffect={{
                shadow: true,
                slideShadows: true,
            }}
            pagination={true}
            modules={[Autoplay, EffectCube, Pagination]}
            className="mb-8"
        >
            {SwiperImg.map((item, index) => (
                <SwiperSlide key={index}>
                    <Image
                        src={item.img}
                        alt={`Slide ${index + 1}`}
                        fill
                        className="object-cover rounded-md overflow-hidden"
                        priority={index === 0} // preload slide แรก
                    />
                </SwiperSlide>
            ))}
        </Swiper>
    );
}
