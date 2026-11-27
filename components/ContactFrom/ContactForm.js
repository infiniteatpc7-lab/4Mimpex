import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion';
import SimpleReactValidator from 'simple-react-validator';
import {
    EASE_SMOOTH,
    VIEWPORT_ONCE,
    staggerContainerVariants,
    staggerItemVariants,
} from '../Motion/MotionPrimitives';


const ContactForm = () => {

    const [forms, setForms] = useState({
        name: '',
        email: '',
        subject: '',
        phone: '',
        message: ''
    });
    const [submittedCategory, setSubmittedCategory] = useState('');
    const [validator] = useState(new SimpleReactValidator({
        className: 'errorMessage'
    }));
    const changeHandler = e => {
        setForms({ ...forms, [e.target.name]: e.target.value })
        if (submittedCategory) {
            setSubmittedCategory('');
        }
        if (validator.allValid()) {
            validator.hideMessages();
        } else {
            validator.showMessages();
        }
    };

    const submitHandler = e => {
        e.preventDefault();
        if (validator.allValid()) {
            validator.hideMessages();
            setSubmittedCategory(forms.subject || 'Chemical Inquiry');
            setForms({
                name: '',
                email: '',
                subject: '',
                phone: '',
                message: ''
            })
        } else {
            validator.showMessages();
        }
    };

    return (
        <form onSubmit={(e) => submitHandler(e)} className="contact-validation-active" >
            <AnimatePresence>
                {submittedCategory && (
                    <motion.div
                        className="contact-success-banner"
                        initial={{ opacity: 0, y: -10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.4, ease: EASE_SMOOTH }}
                    >
                        <i className="ti-check-box" aria-hidden="true"></i>
                        <span>
                            Thank you! Your inquiry for <strong>{submittedCategory}</strong> has been prepared — our technical desk at <strong>info@4mimpex.com</strong> will assist you shortly.
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>
            <motion.div
                className="row"
                variants={staggerContainerVariants(0.06, 0.05)}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
            >
                <motion.div className="col col-lg-6 col-12" variants={staggerItemVariants(16, 0, 0.45)}>
                    <div className="form-field">
                        <input
                            value={forms.name}
                            type="text"
                            name="name"
                            onBlur={(e) => changeHandler(e)}
                            onChange={(e) => changeHandler(e)}
                            placeholder="Your Name" />
                        {validator.message('name', forms.name, 'required|alpha_space')}
                    </div>
                </motion.div>
                <motion.div className="col col-lg-6 col-12" variants={staggerItemVariants(16, 0, 0.45)}>
                    <div className="form-field">
                        <input
                            value={forms.email}
                            type="email"
                            name="email"
                            onBlur={(e) => changeHandler(e)}
                            onChange={(e) => changeHandler(e)}
                            placeholder="Your Email" />
                        {validator.message('email', forms.email, 'required|email')}
                    </div>
                </motion.div>
                <motion.div className="col col-lg-6 col-12" variants={staggerItemVariants(16, 0, 0.45)}>
                    <div className="form-field">
                        <input
                            value={forms.phone}
                            type="phone"
                            name="phone"
                            onBlur={(e) => changeHandler(e)}
                            onChange={(e) => changeHandler(e)}
                            placeholder="Your Phone" />
                        {validator.message('phone', forms.phone, 'required|phone')}
                    </div>
                </motion.div>
                <motion.div className="col col-lg-6 col-12" variants={staggerItemVariants(16, 0, 0.45)}>
                    <div className="form-field">
                        <select
                            onBlur={(e) => changeHandler(e)}
                            onChange={(e) => changeHandler(e)}
                            value={forms.subject}
                            type="text"
                            name="subject">
                            <option value="">Select Chemical Category</option>
                            <option value="Yellow & Rose Gold Plating">Yellow &amp; Rose Gold Plating</option>
                            <option value="Cyanide-Free Gold Make-Up">Cyanide-Free Gold Make-Up</option>
                            <option value="Base Metal, Steel & Rhodium">Base Metal, Steel &amp; Rhodium</option>
                            <option value="Cleaning, Degreasing & Carboy Cleaner">Cleaning, Degreasing &amp; Carboy Cleaner</option>
                            <option value="Anti-Tarnish Protective Seal">Anti-Tarnish Protective Seal</option>
                            <option value="Gold Purity & Fake-Gold Testing">Gold Purity &amp; Fake-Gold Testing</option>
                        </select>
                        {validator.message('subject', forms.subject, 'required')}
                    </div>
                </motion.div>
                <motion.div className="col col-lg-12 col-12" variants={staggerItemVariants(16, 0, 0.45)}>
                    <textarea
                        onBlur={(e) => changeHandler(e)}
                        onChange={(e) => changeHandler(e)}
                        value={forms.message}
                        type="text"
                        name="message"
                        placeholder="Describe your bath requirement, pack size, or testing inquiry">
                    </textarea>
                    {validator.message('message', forms.message, 'required')}
                </motion.div>
            </motion.div>
            <div className="submit-area">
                <motion.button
                    type="submit"
                    className="theme-btn"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                >
                    Submit Now
                </motion.button>
            </div>
        </form >
    )
}

export default ContactForm;