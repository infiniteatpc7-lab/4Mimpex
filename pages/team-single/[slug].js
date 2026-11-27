import React, { Fragment } from 'react';
import { useRouter } from 'next/router'
import Teams from '../../api/team';
import HeaderTopbar from '../../components/HeaderTopbar/HeaderTopbar';
import Navbar from '../../components/Navbar/Navbar'
import PageTitle from '../../components/pagetitle/PageTitle'
import Footer from '../../components/footer/Footer';
import Scrollbar from '../../components/scrollbar/scrollbar';
import Contact from './contact';
import logo from '/public/images/logo-3.svg'
import Image from 'next/image';

const TeamSinglePage = (props) => {
    const router = useRouter()
    const TeamSingles = Teams.find(item => item.slug === router.query.slug) || Teams[0]

    return (
        <Fragment>
            <HeaderTopbar />
            <Navbar Logo={logo} hclass={'wpo-site-header wpo-site-header-s3'} />
            <PageTitle pageTitle={TeamSingles?.title} pagesub={'Target Industry'} />
            <div className="team-pg-area section-padding">
                <div className="container">
                    <div className="team-info-wrap">
                        <div className="row align-items-center">
                            <div className="col-lg-6">
                                <div className="team-info-img">
                                    <Image src={TeamSingles?.Sime} alt={TeamSingles?.title || '4M Impex Target Industry'} />
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="team-info-text">
                                    <h2>{TeamSingles?.title}</h2>
                                    <ul>
                                        <li>Segment : <span>{TeamSingles?.subtitle}</span></li>
                                        <li>Primary Focus : <span>{TeamSingles?.focus}</span></li>
                                        <li>Key Chemicals : <span>{TeamSingles?.keySolutions}</span></li>
                                        <li>Inquiry Email : <span>info@4mimpex.com</span></li>
                                        <li>Direct Contact : <span>bhavin@4mimpex.com</span></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="exprience-area">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="exprience-wrap">
                                        <h2>Industry Chemical Overview</h2>
                                        <p>{TeamSingles?.summary}</p>
                                    </div>
                                    <div className="education-area ex-wiget">
                                        <h2>Recommended Solutions &amp; Benefits</h2>
                                        <ul>
                                            {TeamSingles?.highlights?.map((item, idx) => (
                                                <li key={idx}>{item}</li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="wpo-contact-area ex-wiget">
                                        <h2>Request Industry Quote</h2>
                                        <div className="quote-form">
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
export default TeamSinglePage;