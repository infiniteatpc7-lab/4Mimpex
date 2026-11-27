import React, { useState } from 'react'
import Link from 'next/link'
import logo from '/public/4m Impex Logo.png'
import Services from '../../api/Services';
import Image from 'next/image';
import { FadeInView } from '../Motion/MotionPrimitives';

const ClickHandler = () => {
    window.scrollTo(10, 0);
}

const Footer = (props) => {
    const [email, setEmail] = useState('');

    const handleReset = () => {
        setEmail('');
    };
    return (
        <footer className="wpo-site-footer">
            <div className="wpo-upper-footer">
                <div className="container">
                    <div className="row">
                        <div className="col col-lg-3 col-md-6 col-sm-12 col-12">
                            <FadeInView className="widget about-widget" y={16} delay={0} duration={0.55}>
                                <div className="logo widget-title">
                                    <Image src={logo} alt="4M Impex" style={{ maxHeight: '100px', width: 'auto', objectFit: 'contain' }} />
                                </div>
                                <p>Specialized manufacturer of jewellery electroplating solutions, cleaning chemicals, anti-tarnish seals, and gold purity testing reagents.</p>
                                <div className="social-widget">
                                    <ul>
                                        <li><Link onClick={ClickHandler} href="/contact"><i className="ti-facebook"></i></Link></li>
                                        <li><Link onClick={ClickHandler} href="/contact"><i className="ti-twitter-alt"></i></Link></li>
                                        <li><Link onClick={ClickHandler} href="/contact"><i className="ti-instagram"></i></Link></li>
                                        <li><Link onClick={ClickHandler} href="/contact"><i className="ti-linkedin"></i></Link></li>
                                    </ul>
                                </div>
                            </FadeInView>
                        </div>

                        <div className="col col-lg-3 col-md-6 col-sm-12 col-12">
                            <FadeInView className="widget link-widget" y={16} delay={0.08} duration={0.55}>
                                <div className="widget-title">
                                    <h3>Our Solutions</h3>
                                </div>
                                <ul>
                                    {Services.slice(0, 6).map((service, Sitem) => (
                                        <li key={Sitem}><Link onClick={ClickHandler} href={'/service-single/[slug]'} as={`/service-single/${service.slug}`}>{service.title}</Link></li>
                                    ))}
                                </ul>
                            </FadeInView>
                        </div>
                        <div className="col col-lg-3 col-md-6 col-sm-12 col-12">
                            <FadeInView className="widget link-widget" y={16} delay={0.16} duration={0.55}>
                                <div className="widget-title">
                                    <h3>Navigation</h3>
                                </div>
                                <ul>
                                    <li><Link onClick={ClickHandler} href="/">Home</Link></li>
                                    <li><Link onClick={ClickHandler} href="/about">About Us</Link></li>
                                    <li><Link onClick={ClickHandler} href="/service">Chemical Solutions</Link></li>
                                    <li><Link onClick={ClickHandler} href="/project">Processes</Link></li>
                                    <li><Link onClick={ClickHandler} href="/blog">Technical Guides</Link></li>
                                    <li><Link onClick={ClickHandler} href="/contact">Contact Us</Link></li>
                                </ul>
                            </FadeInView>
                        </div>
                        <div className="col col-lg-3 col-md-6 col-sm-12 col-12">
                            <FadeInView className="widget newsletter-widget" y={16} delay={0.24} duration={0.55}>
                                <div className="widget-title">
                                    <h3>Product Updates</h3>
                                </div>
                                <p>Receive TDS sheets, formulation updates, and B2B bulletins at info@4mimpex.com</p>
                                <div className="email-from">
                                    <input
                                        className="fild"
                                        type="text"
                                        placeholder="Your business email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                    <button type="button" onClick={handleReset}>
                                        <i className="ti-arrow-top-right"></i>
                                    </button>
                                </div>
                            </FadeInView>
                        </div>
                    </div>
                </div>
            </div>
            <div className="wpo-lower-footer">
                <div className="container">
                    <div className="row">
                        <div className="col col-xs-12">
                            <p className="copyright"> Copyright &copy; 2026 <Link onClick={ClickHandler} href="/">4M Impex</Link>. All Rights Reserved.</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer;
