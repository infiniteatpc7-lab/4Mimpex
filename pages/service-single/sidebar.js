import React from 'react'
import Services from '../../api/Services';
import Link from 'next/link'
import ins1 from '/public/file_0000000090388211bc8966e176db535e.png'
import ins2 from '/public/file_00000000d3f08211ba6dac0f65e1025e.png'
import ins3 from '/public/file_00000000aaf08211bfe47ee5a6a64e89.png'
import ins4 from '/public/file_000000001fb08211b7ecef5a3f7d1e72.png'
import ins5 from '/public/file_00000000a07482119008cbc8d8f3e804.png'
import ins6 from '/public/file_0000000045ec82119f6dc1cc32b59d34.png'
import Image from 'next/image';

const ServiceSidebar = (props) => {
    const SubmitHandler = (e) => {
        e.preventDefault()
    }

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <div className="col-lg-4 col-md-8">
            <div className="blog-sidebar">
                <div className="widget search-widget">
                    <form onSubmit={SubmitHandler}>
                        <div>
                            <input type="text" className="form-control" placeholder="Search chemicals..." />
                            <button type="submit"><i className="ti-search"></i></button>
                        </div>
                    </form>
                </div>
                <div className="widget category-widget">
                    <h3>Chemical Solutions</h3>
                    <ul>
                        {Services.slice(0, 6).map((service, Sitem) => (
                            <li key={Sitem}><Link onClick={ClickHandler} href={'/service-single/[slug]'} as={`/service-single/${service.slug}`}>{service.title}</Link></li>
                        ))}
                    </ul>
                </div>
                <div className="wpo-newsletter-widget widget">
                    <h3>TDS &amp; Updates</h3>
                    <p>Request COA, MSDS, and product bulletins from 4M Impex.</p>
                    <form className="form" onSubmit={SubmitHandler}>
                        <input type="text" placeholder="Your Email Address"/>
                        <button type="submit">Request Info</button>
                    </form>
                    <span>Need urgent assistance? <Link href="/contact">Contact 4M Impex</Link></span>
                </div>
                <div className="wpo-instagram-widget widget">
                    <h3>Process Gallery</h3>
                    <ul>
                        <li><Image src={ins1} alt="Jewellery plating gallery 1" /></li>
                        <li><Image src={ins2} alt="Jewellery plating gallery 2" /></li>
                        <li><Image src={ins3} alt="Jewellery plating gallery 3" /></li>
                        <li><Image src={ins4} alt="Jewellery plating gallery 4" /></li>
                        <li><Image src={ins5} alt="Jewellery plating gallery 5" /></li>
                        <li><Image src={ins6} alt="Jewellery plating gallery 6" /></li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default ServiceSidebar;