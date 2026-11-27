import React, { Fragment } from 'react';
import HeaderTopbar from '../../components/HeaderTopbar/HeaderTopbar';
import Navbar from '../../components/Navbar/Navbar'
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import { useRouter } from 'next/router'
import Services from '../../api/Services';
import ServiceSidebar from './sidebar'
import Contact from './contact';
import Link from 'next/link'
import Image from 'next/image';
import simg1 from '/public/file_00000000aaf08211bfe47ee5a6a64e89.png'
import simg2 from '/public/file_0000000045ec82119f6dc1cc32b59d34.png'
import Footer from '../../components/footer/Footer';
import logo from '/public/images/logo-3.svg'

const ServiceSinglePage = (props) => {
    const router = useRouter()
    const serviceDetails = Services.find(item => item.slug === router.query.slug) || Services[0]
    const relatedServices = Services.filter(item => item.slug !== serviceDetails.slug).slice(0, 2)

    return (
        <Fragment>
            <HeaderTopbar />
            <Navbar Logo={logo} hclass={'wpo-site-header wpo-site-header-s3'} />
            <PageTitle pageTitle={serviceDetails?.title} pagesub={'Chemical Solution'} bgImage={serviceDetails?.banner} />
            <div className="wpo-service-single-area section-padding">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 col-12">
                            <div className="wpo-service-single-wrap">
                                <div className="wpo-service-single-item">
                                    <div className="wpo-service-single-main-img" style={{ background: '#f8f8f8', padding: '24px', textAlign: 'center' }}>
                                        <Image src={serviceDetails?.simage} alt={serviceDetails?.title || '4M Impex chemical solution'} style={{ maxHeight: '520px', width: 'auto', objectFit: 'contain' }} />
                                    </div>
                                    <div className="wpo-service-single-title">
                                        <h2>{serviceDetails?.title}</h2>
                                    </div>
                                    <p>{serviceDetails?.overview}</p>
                                    <p>{serviceDetails?.description}</p>
                                    <div className="row mt-4">
                                        <div className="col-md-6 col-sm-6 col-12">
                                            <div className="wpo-p-details-img" style={{ background: '#f8f8f8', padding: '16px', textAlign: 'center' }}>
                                                <Image src={simg1} alt="4M Impex COCO Solution" style={{ maxHeight: '300px', width: 'auto', objectFit: 'contain' }} />
                                            </div>
                                        </div>
                                        <div className="col-md-6 col-sm-6 col-12">
                                            <div className="wpo-p-details-img" style={{ background: '#f8f8f8', padding: '16px', textAlign: 'center' }}>
                                                <Image src={simg2} alt="4M Impex Anti-Tarnish E-Coating" style={{ maxHeight: '300px', width: 'auto', objectFit: 'contain' }} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="wpo-service-single-item list-widget">
                                    <div className="wpo-service-single-title">
                                        <h3>Products &amp; Capabilities</h3>
                                    </div>
                                    <p>Key chemical formulations and workshop capabilities included in this category:</p>
                                    <ul>
                                        {serviceDetails?.capabilities?.map((cap, idx) => (
                                            <li key={idx}>{cap}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="wpo-service-single-item">
                                    <div className="wpo-service-single-title">
                                        <h3>Quality &amp; Formulation Approach</h3>
                                    </div>
                                    <p>{serviceDetails?.approach}</p>
                                </div>
                                <div className="wpo-service-single-item list-widget">
                                    <div className="wpo-service-single-title">
                                        <h3>Recommended Application Process</h3>
                                    </div>
                                    <ul>
                                        {serviceDetails?.workProcess?.map((step, idx) => (
                                            <li key={idx}>{step}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="wpo-service-single-item">
                                    <div className="wpo-service-single-title">
                                        <h3>Related Solutions</h3>
                                    </div>
                                    <div className="wpo-service-area">
                                        <div className="row align-items-center">
                                            {relatedServices.map((service, index) => (
                                                <div className="col-md-6 col-12" key={index}>
                                                    <div className="service-card" >
                                                        <div className="image">
                                                            <Image src={service.image} alt="" />
                                                            <span>{index + 1}</span>
                                                            <div className="line-one"></div>
                                                            <div className="line-two"></div>
                                                        </div>
                                                        <div className="content">
                                                            <div className="icon">
                                                                <Image src={service.icon} alt="" />
                                                            </div>
                                                            <h2><Link href={'/service-single/[slug]'} as={`/service-single/${service.slug}`}>{service.title}</Link></h2>
                                                            <p>{service.description}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="wpo-service-single-item">
                                    <div className="wpo-service-contact-area">
                                        <div className="wpo-contact-title">
                                            <h2>Request Technical Data or Bulk Quote</h2>
                                            <p>Contact 4M Impex at info@4mimpex.com or bhavin@4mimpex.com for COA, MSDS, and sample trials.</p>
                                        </div>
                                        <div className="wpo-contact-form-area">
                                            <Contact />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <ServiceSidebar />
                    </div>
                </div>
            </div>
            <Footer />
            <Scrollbar />
        </Fragment>
    )
};
export default ServiceSinglePage;