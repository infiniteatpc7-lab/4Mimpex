import React from "react";
import Link from 'next/link'
import { motion } from 'framer-motion';
import Services from "../../api/Services";
import Image from "next/image";
import { FadeInView } from '../Motion/MotionPrimitives';

const ClickHandler = () => {
    window.scrollTo(10, 0);
}

const ServiceSection2 = (props) => {

    return (
        <section className={"" + props.hclass}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-6 col-12">
                        <FadeInView className="wpo-section-title-s2" y={22}>
                            <h2>What We Offer</h2>
                            <h3>Chemical Solutions</h3>
                        </FadeInView>
                    </div>
                </div>
                <div className="row">
                    {Services.slice(0, 8).map((service, index) => (
                        <FadeInView
                            className="col-lg-4 col-md-6 col-12"
                            key={index}
                            y={28}
                            delay={(index % 3) * 0.08}
                            duration={0.6}
                        >
                            <motion.div
                                className="service-card"
                                whileHover={{ y: -6 }}
                                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                            >
                                <div className="image" style={{ height: '320px', background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
                                    <Image src={service.image} alt={service.title} style={{ maxHeight: '100%', width: 'auto', objectFit: 'contain' }} />
                                    <span>{index + 1}</span>
                                    <div className="line-one"></div>
                                    <div className="line-two"></div>
                                </div>
                                <div className="content">
                                    <div className="icon">
                                        <Image src={service.icon} alt="" />
                                    </div>
                                    <h2><Link onClick={ClickHandler} href={'/service-single/[slug]'} as={`/service-single/${service.slug}`}>{service.title}</Link></h2>
                                    <p>{service.description}</p>
                                </div>
                            </motion.div>
                        </FadeInView>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ServiceSection2;




