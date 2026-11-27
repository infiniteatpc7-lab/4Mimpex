import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Hs1 from '/public/file_00000000ca248211921396180a2933a5.png'
import VideoModal from '../ModalVideo/VideoModal';
import Image from 'next/image';
import {
    FadeInView,
    VIEWPORT_ONCE,
    staggerContainerVariants,
    staggerItemVariants,
} from '../Motion/MotionPrimitives';

const ClickHandler = () => {
    window.scrollTo(10, 0);
}

const HistorySection = (props) => {
    return (
        <section className={"" + props.hclass}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-12">
                        <motion.div
                            className="content"
                            variants={staggerContainerVariants(0.09)}
                            initial="hidden"
                            whileInView="visible"
                            viewport={VIEWPORT_ONCE}
                        >
                            <motion.span variants={staggerItemVariants(16)}>Quality &amp; Formulations</motion.span>
                            <motion.h2 variants={staggerItemVariants(22)}>Batch-Tested Chemistry For Reliable Jewellery Finishes</motion.h2>
                            <motion.p variants={staggerItemVariants(20)}>From cyanide-free gold make-up baths to gold-free steel activation and oxidation cleaners, 4M Impex delivers consistent purity, COA/MSDS compliance, and technical shop-floor support.</motion.p>
                            <motion.div className="btn_history" variants={staggerItemVariants(18)}>
                                <Link onClick={ClickHandler} href="/about">Discover More</Link>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
            <div className="video-content" style={{ background: '#ffffff' }}>
                <FadeInView y={18} scale={0.95} delay={0.12} duration={0.75}>
                    <Image src={Hs1} alt="4M Impex Degreasing Cleaning Powder & Plating Tank" style={{ maxHeight: '580px', width: '100%', objectFit: 'contain', background: '#ffffff' }} />
                </FadeInView>
                <VideoModal />
            </div>
        </section>
    );
};

export default HistorySection;
