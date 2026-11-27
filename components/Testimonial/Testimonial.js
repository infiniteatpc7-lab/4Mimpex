import React, { useRef, useState } from 'react';
import Slider from "react-slick";
import { motion } from 'framer-motion';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Img1 from '/public/images/team/img-1.jpg'
import Img2 from '/public/images/team/img-2.jpg'
import Img3 from '/public/images/team/img-3.jpg'
import Img4 from '/public/images/team/img-4.jpg'
import SectionTitle from '../SectionTitle/SectionTitle';
import Image from 'next/image';
import { EASE_SMOOTH, VIEWPORT_ONCE } from '../Motion/MotionPrimitives';


const testimonials = [
    {
        id: '01',
        img: Img1,
        tag: 'Gold Plating Line',
        Des: "4M Impex's Cyanide-Free Yellow Gold Make-Up and Degreasing Powder cut our rework rate sharply while keeping colour tone uniform across every jewellery lot.",
        title: 'Gold Jewellery Manufacturer',
        sub: "Production Unit",
    },
    {
        id: '02',
        img: Img2,
        tag: 'Silver Anti-Tarnish',
        Des: "Instant White gives our silver jewellery a bright rhodium-like finish, and the Anti-Tarnish seal keeps showroom stock shining much longer.",
        title: 'Silver Jewellery Studio',
        sub: "Finishing Department",
    },
    {
        id: '03',
        img: Img3,
        tag: 'Rose Gold Bath',
        Des: "Pairing COCO Rose Gold Undercoat with Rose Gold Ready-to-Use gives deep, consistent rose warmth across brass, copper, and steel job-work orders.",
        title: 'Gold Plating Job Work',
        sub: "Electroplating Workshop",
    },
    {
        id: '04',
        img: Img4,
        tag: 'Pre-Treatment Care',
        Des: "Ultra Cleaning Solution and Carboy Cleaner remove polishing dust and oxidation effortlessly before plating, saving time on every daily batch.",
        title: 'Silver Plating Job Work',
        sub: "Plating Service Centre",
    },
]




const Testimonial = (props) => {
    const sliderRef = useRef(null);
    const [activeSlide, setActiveSlide] = useState(0);

    const settings = {
        dots: false,
        autoplay: true,
        autoplaySpeed: 4200,
        infinite: true,
        arrows: false,
        speed: 850,
        cssEase: 'cubic-bezier(0.22, 1, 0.36, 1)',
        pauseOnHover: true,
        swipeToSlide: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        beforeChange: (_, next) => setActiveSlide(next),
        responsive: [{
            breakpoint: 1199,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
            }
        },
        {
            breakpoint: 991,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
            }
        },
        {
            breakpoint: 767,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
            }
        }
        ]
    };


    return (

        <section className={"" + props.tClass}>
            <div className="container">
                <div className="row justify-content-left">
                    <div className="col-12">
                        <SectionTitle title='Testimonial' subtitle="What Our Clients Say" />
                    </div>
                </div>
                <motion.div
                    className="testimonial-slide"
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.75, delay: 0.1, ease: EASE_SMOOTH }}
                >
                    <Slider ref={sliderRef} {...settings}>
                        {testimonials.map((testitem, titem) => (
                            <div className="testimonial-card" key={titem}>
                                <motion.div
                                    className="content"
                                    whileHover={{ y: -6, boxShadow: '0 18px 38px rgba(0, 11, 71, 0.12)' }}
                                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                                >
                                    <div className="testimonial-meta">
                                        <div className="testimonial-stars" aria-label="5 out of 5 rating">
                                            <span>&#9733;</span>
                                            <span>&#9733;</span>
                                            <span>&#9733;</span>
                                            <span>&#9733;</span>
                                            <span>&#9733;</span>
                                        </div>
                                        <span className="testimonial-tag">{testitem.tag}</span>
                                    </div>
                                    <p>{testitem.Des}</p>
                                </motion.div>
                                <div className="client">
                                    <div className="client-img">
                                        <Image
                                            src={testitem.img}
                                            alt={testitem.title}
                                            width={64}
                                            height={64}
                                            style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '50%' }}
                                        />
                                    </div>
                                    <div className="client-text">
                                        <h4>{testitem.title}</h4>
                                        <span>{testitem.sub}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                    <div className="testimonial-controls">
                        <div className="testimonial-dots" role="tablist" aria-label="Testimonial pagination">
                            {testimonials.map((item, idx) => {
                                const isActive = activeSlide === idx;
                                return (
                                    <motion.button
                                        key={item.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        aria-label={`Show testimonial ${idx + 1}: ${item.title}`}
                                        className={`testimonial-dot${isActive ? ' is-active' : ''}`}
                                        onClick={() => sliderRef.current && sliderRef.current.slickGoTo(idx)}
                                        animate={{
                                            width: isActive ? 34 : 10,
                                            backgroundColor: isActive ? '#FF5E14' : '#cfd6e4',
                                        }}
                                        whileHover={{ scale: 1.15 }}
                                        whileTap={{ scale: 0.9 }}
                                        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                                    />
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default Testimonial;







