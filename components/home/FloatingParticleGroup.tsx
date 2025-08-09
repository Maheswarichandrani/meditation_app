import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { FloatingParticle, lottieFiles } from './FloatingPaticles';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const random = (min: number, max: number) => Math.random() * (max - min) + min;

export const FloatingParticleGroup = ({
                                          count = 12,
                                          type = 'butterfly',
                                      }: {
    count?: number;
    type?: keyof typeof lottieFiles;
}) => {
    const particles = Array.from({ length: count }).map((_, i) => {
        const x = random(0, screenWidth - 60);
        const y = random(0, screenHeight / 2); // upper half only
        const delay = random(0, 3000);

        return (
            <FloatingParticle
                key={i}
                delay={delay}
                type={type}
                //x={x}
                //y={y}
            />
        );
    });

    return <View style={StyleSheet.absoluteFill}>{particles}</View>;
};
