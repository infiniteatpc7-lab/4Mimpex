import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import About1 from '/public/images/about-4m-lab.jpg';
import About3 from '/public/images/about-4m-jewellery.jpg';
import Image from 'next/image';
import {
    FadeInView,
    VIEWPORT_ONCE,
    staggerContainerVariants,
    staggerItemVariants,
} from '../Motion/MotionPrimitives';

const About4M = (props) => {
    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <section className={"" + props.hclass}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-12">
                        <div className="about-left-image">
                            <FadeInView className="ab-3" x={-24} y={0} duration={0.7}>
                                <Image src={About1} alt="4M Impex Jewellery Electroplating Bath & Laboratory" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </FadeInView>
                            <FadeInView className="ab-4" y={24} scale={0.96} delay={0.18} duration={0.7}>
                                <Image src={About3} alt="4M Impex Yellow Gold, Rose Gold and Rhodium Plated Jewellery" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </FadeInView>
                        </div>
                    </div>
                    <div className="col-lg-6 col-12">
                        <div className="content">
                            <FadeInView className="text" y={22} duration={0.65}>
                                <h2>About 4M Impex</h2>
                                <h3>Precision Chemicals For Jewellery Plating &amp; Purity</h3>
                                <p>
                                    4M Impex formulates ready-to-use and cyanide-free gold plating baths, base undercoats, ultrasonic cleaners, anti-tarnish seals, and gold purity testing chemicals for jewellery manufacturers and plating job-work units.
                                </p>
                            </FadeInView>
                            <motion.div
                                className="list"
                                variants={staggerContainerVariants(0.06, 0.1)}
                                initial="hidden"
                                whileInView="visible"
                                viewport={VIEWPORT_ONCE}
                            >
                                <ul>
                                    <motion.li variants={staggerItemVariants(12, -10, 0.45)}><i className="ti-check"></i> <span>Cyanide-Free Make-Up</span></motion.li>
                                    <motion.li variants={staggerItemVariants(12, -10, 0.45)}><i className="ti-check"></i> <span>Ready-to-Use Gold Baths</span></motion.li>
                                    <motion.li variants={staggerItemVariants(12, -10, 0.45)}><i className="ti-check"></i> <span>COCO &amp; Steel Undercoats</span></motion.li>
                                </ul>
                                <ul>
                                    <motion.li variants={staggerItemVariants(12, -10, 0.45)}><i className="ti-check"></i> <span>Ultrasonic &amp; Degreasing</span></motion.li>
                                    <motion.li variants={staggerItemVariants(12, -10, 0.45)}><i className="ti-check"></i> <span>Anti-Tarnish E-Coating</span></motion.li>
                                    <motion.li variants={staggerItemVariants(12, -10, 0.45)}><i className="ti-check"></i> <span>Fake-Gold Purity Testing</span></motion.li>
                                </ul>
                            </motion.div>
                            <FadeInView className="about-btn" y={18} delay={0.2}>
                                <motion.div
                                    style={{ display: 'inline-block' }}
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                                >
                                    <Link onClick={ClickHandler} href={props.ctaHref || '/about'} className="theme-btn">
                                        {props.ctaLabel || 'About Us'}
                                    </Link>
                                </motion.div>
                            </FadeInView>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About4M;
