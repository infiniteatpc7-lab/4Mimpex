import React from 'react';
import { FadeInView } from '../Motion/MotionPrimitives';

const SectionTitle = ({ title, subtitle }) => {
    return (
        <FadeInView className="wpo-section-title" y={22}>
            <h2>{title}</h2>
            <h3>{subtitle}</h3>
        </FadeInView>
    );
};

export default SectionTitle;