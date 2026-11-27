import React, { Fragment } from 'react';
import HeaderTopbar from '../../components/HeaderTopbar/HeaderTopbar';
import Navbar from '../../components/Navbar/Navbar'
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Projects from '../../api/projects';
import Footer from '../../components/footer/Footer';
import Contact from './contact';
import { useRouter } from 'next/router'
import logo from '/public/images/logo-3.svg'
import psingle1 from '/public/file_00000000a07482119008cbc8d8f3e804.png'
import psingle2 from '/public/file_00000000ca248211921396180a2933a5.png'
import Image from 'next/image';

const ProjectSingle = (props) => {
    const router = useRouter()
    const ProjectSingle = Projects.find(item => item.slug === router.query.slug) || Projects[0]

    return (
        <Fragment>
            <HeaderTopbar />
            <Navbar Logo={logo} hclass={'wpo-site-header wpo-site-header-s3'} />
            <PageTitle pageTitle={ProjectSingle?.title} pagesub={'Process Details'} />
            <div className="wpo-project-single-area section-padding">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10 col-12">
                            <div className="wpo-project-single-wrap">
                                <div className="wpo-project-single-item">
                                    <div className="row align-items-center">
                                        <div className="col-lg-7">
                                            <div className="wpo-project-single-title">
                                                <h3>{ProjectSingle?.title}</h3>
                                            </div>
                                            <p>{ProjectSingle?.overview}</p>
                                            <p>{ProjectSingle?.docomunt}</p>
                                        </div>
                                        <div className="col-lg-5">
                                            <div className="wpo-project-single-content-des-right">
                                                <ul>
                                                    <li>Segment :<span>{ProjectSingle?.location}</span></li>
                                                    <li>Supplier :<span>4M Impex</span></li>
                                                    <li>Category :<span>{ProjectSingle?.subtitle}</span></li>
                                                    <li>Compliance :<span>COA &amp; MSDS Available</span></li>
                                                    <li>Formulation :<span>Jewellery Grade</span></li>
                                                    <li>Schedule :<span>{ProjectSingle?.date}</span></li>
                                                    <li>Contact :<span>info@4mimpex.com</span></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="wpo-project-single-main-img" style={{ background: '#f8f8f8', padding: '24px', textAlign: 'center' }}>
                                        <Image src={ProjectSingle?.pSimg} alt={ProjectSingle?.title || '4M Impex process'} style={{ maxHeight: '520px', width: 'auto', objectFit: 'contain' }} />
                                    </div>
                                </div>
                                <div className="wpo-project-single-item list-widget">
                                    <div className="row">
                                        <div className="col-lg-6">
                                            <div className="wpo-project-single-title">
                                                <h3>Process Workflow</h3>
                                            </div>
                                            <p>Step-by-step chemical sequence engineered for uniform colour, adhesion, and lasting brilliance.</p>
                                            <ul>
                                                {ProjectSingle?.strategies?.map((item, idx) => (
                                                    <li key={idx}>{item}</li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="wpo-project-single-item-quote">
                                                <p>&ldquo;Consistent pre-treatment, stable plating baths, and reliable anti-tarnish sealing are essential for zero-rework jewellery production.&rdquo;</p>
                                                <span>4M Impex - <span>Technical Support</span></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="wpo-project-single-item">
                                    <div className="wpo-project-single-title">
                                        <h3>Quality &amp; Bath Control</h3>
                                    </div>
                                    <p>4M Impex supports both gold &amp; silver jewellery manufacturers and commercial job-work units with balanced Ready-to-Use, Cyanide-Free Make-Up, Gold-Free activation, and Anti-Tarnish systems tailored for consistent daily output.</p>
                                </div>
                                <div className="wpo-project-single-gallery">
                                    <div className="row mt-4">
                                        <div className="col-md-6 col-sm-6 col-12">
                                            <div className="wpo-p-details-img">
                                                <Image src={psingle1} alt="Plating chemical application 1" />
                                            </div>
                                        </div>
                                        <div className="col-md-6 col-sm-6 col-12">
                                            <div className="wpo-p-details-img">
                                                <Image src={psingle2} alt="Plating chemical application 2" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="wpo-project-single-item list-widget">
                                    <div className="row">
                                        <div className="col-lg-6">
                                            <div className="wpo-project-single-title">
                                                <h3>Workshop Benefits</h3>
                                            </div>
                                            <ul>
                                                <li>Reduced blistering, spotting, and rework across lots.</li>
                                                <li>Cyanide-free and gold-free options where specified.</li>
                                                <li>Consistent finish on brass, copper, silver, and steel.</li>
                                                <li>Direct guidance from 4M Impex specialists.</li>
                                            </ul>
                                        </div>
                                        <div className="col-lg-6 list-widget-s">
                                            <div className="wpo-project-single-title">
                                                <h3>Technical Deliverables</h3>
                                            </div>
                                            <ul>
                                                <li>Batch-traceable sealed chemical packaging.</li>
                                                <li>Recommended temperature &amp; voltage guidelines.</li>
                                                <li>MSDS / COA safety documentation on request.</li>
                                                <li>Sample &amp; bulk B2B supply coordination.</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className="wpo-project-single-item">
                                    <div className="wpo-project-contact-area">
                                        <div className="wpo-contact-title">
                                            <h2>Need This Process For Your Workshop?</h2>
                                            <p>Write to info@4mimpex.com or bhavin@4mimpex.com to discuss your plating or testing requirements.</p>
                                        </div>
                                        <div className="wpo-contact-form-area">
                                            <Contact />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
            <Scrollbar />
        </Fragment>
    )
};
export default ProjectSingle;