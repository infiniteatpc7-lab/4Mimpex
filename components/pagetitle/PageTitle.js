import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { EASE_SMOOTH } from '../Motion/MotionPrimitives'

const PageTitle = (props) => {
    const areaStyle = props.bgImage
        ? {
            backgroundImage: `url(${props.bgImage})`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center center',
            backgroundSize: 'cover',
          }
        : undefined

    return (
        <div className="wpo-breadcumb-area" style={areaStyle}>
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <motion.div
                            className="wpo-breadcumb-wrap"
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: EASE_SMOOTH }}
                        >
                            <h2>{props.pageTitle}</h2>
                            <ul>
                                <li><Link href="/">Home</Link></li>
                                <li>{props.pagesub}</li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PageTitle;

