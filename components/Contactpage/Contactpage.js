import React from 'react';
import { motion } from 'framer-motion';
import ContactForm from '../ContactFrom/ContactForm'
import { FadeInView } from '../Motion/MotionPrimitives';

const contactCards = [
    {
        icon: 'fi flaticon-placeholder',
        title: 'Supply Desk',
        lines: [
            { text: '4M Impex Chemical Supply Desk', href: null },
            { text: 'PAN-India Dispatch & Lab Support', href: null },
        ],
    },
    {
        icon: 'fi flaticon-email',
        title: 'Email Us',
        lines: [
            { text: 'info@4mimpex.com', href: 'mailto:info@4mimpex.com' },
            { text: 'bhavin@4mimpex.com', href: 'mailto:bhavin@4mimpex.com' },
        ],
    },
    {
        icon: 'fi flaticon-phone-call',
        title: 'Business Hours',
        lines: [
            { text: 'Mon – Sat: 9:30 AM – 6:30 PM', href: null },
            { text: 'COA, MSDS & Trial Inquiries', href: null },
        ],
    },
];

const Contactpage = () => {
    return (
        <section className="wpo-contact-pg-section section-padding">
            <div className="container">
                <div className="row">
                    <div className="col col-lg-10 offset-lg-1">
                        <div className="office-info">
                            <div className="row g-4">
                                {contactCards.map((card, idx) => (
                                    <FadeInView
                                        className="col col-xl-4 col-lg-6 col-md-6 col-12"
                                        key={card.title}
                                        y={26}
                                        delay={idx * 0.1}
                                        duration={0.6}
                                    >
                                        <motion.div
                                            className="office-info-item"
                                            whileHover={{ y: -6, boxShadow: '0 18px 38px rgba(0, 11, 71, 0.12)' }}
                                            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                                        >
                                            <motion.div
                                                className="office-info-icon"
                                                whileHover={{ scale: 1.08, rotate: -4 }}
                                                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                                            >
                                                <div className="icon">
                                                    <i className={card.icon}></i>
                                                </div>
                                            </motion.div>
                                            <div className="office-info-text">
                                                <h2>{card.title}</h2>
                                                {card.lines.map((line) => (
                                                    line.href ? (
                                                        <p key={line.text}><a href={line.href}>{line.text}</a></p>
                                                    ) : (
                                                        <p key={line.text}>{line.text}</p>
                                                    )
                                                ))}
                                            </div>
                                        </motion.div>
                                    </FadeInView>
                                ))}
                            </div>
                        </div>
                        <FadeInView className="wpo-contact-title" y={22}>
                            <span className="contact-eyebrow">Get In Touch</span>
                            <h2>Have Any Chemical Requirement?</h2>
                            <p>Reach out to 4M Impex for technical data sheets (COA/MSDS), sample trials, or bulk job-work supply inquiries.</p>
                        </FadeInView>
                        <FadeInView className="wpo-contact-form-area" y={26} delay={0.1}>
                            <ContactForm />
                        </FadeInView>
                    </div>
                </div>
            </div>
            <section className="wpo-contact-map-section">
                <FadeInView className="wpo-contact-map" y={20} duration={0.7}>
                    <iframe title='contact-map' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.9147703055!2d-74.11976314309273!3d40.69740344223377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew+York%2C+NY%2C+USA!5e0!3m2!1sen!2sbd!4v1547528325671"></iframe>
                </FadeInView>
            </section>
        </section>
    )
}

export default Contactpage;
