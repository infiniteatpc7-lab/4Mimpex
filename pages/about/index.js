import React, { Fragment } from 'react';
import HeaderTopbar from '../../components/HeaderTopbar/HeaderTopbar';
import Navbar from '../../components/Navbar/Navbar';
import PageTitle from '../../components/pagetitle/PageTitle'
import About4M from '../../components/About4M/About4M';
import ServiceSection2 from '../../components/ServiceSection2/ServiceSection2';
import HistorySection from '../../components/HistorySection/HistorySection';
import TeamSection from '../../components/TeamSection/TeamSection';
import BlogSection from '../../components/BlogSection/BlogSection';
import Footer from '../../components/footer/Footer';
import Scrollbar from '../../components/scrollbar/scrollbar';
import Logo from '/public/images/logo-3.svg'

const AboutPage = () => {
    return (
        <Fragment>
            <HeaderTopbar />
            <Navbar hclass={'wpo-site-header wpo-site-header-s3'} Logo={Logo} />
            <PageTitle pageTitle={'About 4M Impex'} pagesub={'About'} />
            <About4M hclass={'wpo-about-section-s2 section-padding'} ctaHref="/service" ctaLabel="Explore Solutions" />
            <HistorySection hclass={'wpo-history-section'} />
            <TeamSection hclass={'wpo-team-section section-padding'} />
            <ServiceSection2 hclass={'wpo-service-section-s2 section-padding'} />
            <BlogSection tClass={'wpo-blog-section section-padding'} />
            <Footer />
            <Scrollbar />
        </Fragment>
    )
};
export default AboutPage;
