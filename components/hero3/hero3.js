import React from 'react';
import Slider from "react-slick";
import Link from 'next/link'
import { motion } from 'framer-motion';
import VideoModal from "../ModalVideo/VideoModal";
import { staggerContainerVariants, staggerItemVariants } from '../Motion/MotionPrimitives';

/* real 4M Impex product images */
import Slider1 from '/public/file_0000000090388211bc8966e176db535e.png'
import Slider2 from '/public/file_0000000045ec82119f6dc1cc32b59d34.png'
import Slider3 from '/public/file_00000000a07482119008cbc8d8f3e804.png'
import Image from 'next/image';

const Hero3 = () => {
    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    const settings = {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        dots: true,
        speed: 1000,
        autoplay: true,
        fade: true,
        responsive: [{
            breakpoint: 599,
            settings: {
                arrows: false,
            }
        }]
    };

    return (
        <section className="static-hero-s3">
            <div className="container">
                <motion.div
                    className="content"
                    variants={staggerContainerVariants(0.09, 0.05)}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.h2 variants={staggerItemVariants(16)}>Welcome to 4M Impex</motion.h2>
                    <motion.h3 variants={staggerItemVariants(22)}>Precision Chemicals For Jewellery Plating &amp; Purity</motion.h3>
                    <motion.p variants={staggerItemVariants(20)}>Ready-to-use and cyanide-free gold plating baths, COCO undercoat, steel activation, ultrasonic cleaners, anti-tarnish seals, and gold testing reagents.</motion.p>
                    <motion.div className="hero-btn" variants={staggerItemVariants(18)}>
                        <motion.div
                            style={{ display: 'inline-block' }}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                        >
                            <Link onClick={ClickHandler} href="/service" className="theme-btn">Explore Solutions</Link>
                        </motion.div>
                        <VideoModal />
                    </motion.div>
                </motion.div>
            </div>
            <Slider {...settings} className="hero-slider">
                <div className="item">
                    <div className="image" style={{ background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
                        <Image src={Slider1} alt="4M Impex Rose Gold Ready 5 Ltr" style={{ maxHeight: '720px', width: 'auto', objectFit: 'contain' }} />
                    </div>
                </div>
                <div className="item">
                    <div className="image" style={{ background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
                        <Image src={Slider2} alt="4M Impex Anti-Tarnish E-Coating 5 Ltr" style={{ maxHeight: '720px', width: 'auto', objectFit: 'contain' }} />
                    </div>
                </div>
                <div className="item">
                    <div className="image" style={{ background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
                        <Image src={Slider3} alt="4M Impex Ultra Cleaning Solution 5 Ltr" style={{ maxHeight: '720px', width: 'auto', objectFit: 'contain' }} />
                    </div>
                </div>
            </Slider>

            <div className="line"></div>
            <div className="line-2"></div>
        </section>
    )
}

export default Hero3;
