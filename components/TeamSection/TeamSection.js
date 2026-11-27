import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Teams from "../../api/team";
import SectionTitle from "../SectionTitle/SectionTitle";
import Image from "next/image";
import { FadeInView } from "../Motion/MotionPrimitives";


const ClickHandler = () => {
    window.scrollTo(10, 0);
}

const TeamSection = (props) => {

    return (

        <section className={"" + props.hclass}>
            <div className="container">
                <div className="row justify-content-left">
                    <div className="col-12">
                        <SectionTitle title='Who We Serve' subtitle='Our Target Industries.' />
                    </div>
                </div>
                <div className="row">
                    {Teams.slice(0, 4).map((team, titem) => (
                        <FadeInView
                            className="col-lg-3 col-md-6 col-12"
                            key={titem}
                            y={28}
                            delay={titem * 0.1}
                            duration={0.6}
                        >
                            <motion.div
                                className="tema-card"
                                whileHover={{ y: -6 }}
                                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                            >
                                <div className="image">
                                    <Image src={team.timg} alt="" />
                                </div>
                                <div className="content">
                                    <h3><Link onClick={ClickHandler} href={'/team-single/[slug]'} as={`/team-single/${team.slug}`}>{team.title}</Link></h3>
                                    <span>{team.subtitle}</span>
                                </div>
                            </motion.div>
                        </FadeInView>
                    ))}
                </div>
            </div>
        </section>
    )
}
export default TeamSection;