import React from "react";
import Link from "next/link";
import Slider from "react-slick";
import Projects from "../../api/projects";
import Image from "next/image";
import { FadeInView } from "../Motion/MotionPrimitives";



const ClickHandler = () => {
    window.scrollTo(10, 0);
}

const ProjectSection = (props) => {
    const settings = {
        dots: false,
        autoplay: true,
        autoplaySpeed: 4000,
        infinite: true,
        arrows: false,
        speed: 800,
        cssEase: 'cubic-bezier(0.22, 1, 0.36, 1)',
        pauseOnHover: true,
        swipeToSlide: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        responsive: [{
            breakpoint: 1199,
            settings: {
                slidesToShow: 3,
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
            breakpoint: 600,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
            }
        }
        ]
    };
    return (
        <section className={"" + props.hclass}>
            <div className="container-fluid">
                <FadeInView className="project-slider" y={24} duration={0.7}>
                    <Slider {...settings}>
                        {Projects.slice(0, 5).map((project, pitem) => (
                            <div className="project-card" key={pitem}>
                                <div className="image" style={{ height: '440px', background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                                    <Image src={project.pimg1} alt={project.title} style={{ maxHeight: '100%', width: 'auto', objectFit: 'contain' }} />
                                </div>
                                <div className="content">
                                    <h3><Link onClick={ClickHandler} href={'/project-single/[slug]'} as={`/project-single/${project.slug}`}>{project.title}</Link></h3>
                                    <p>{project.docomunt}</p>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </FadeInView>
            </div>
        </section>
    )
}
export default ProjectSection;