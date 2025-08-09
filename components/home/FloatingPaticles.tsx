import * as Animatable from "react-native-animatable";
import LottieView from "lottie-react-native";
import React from "react";
import {Dimensions} from "react-native";

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export const lottieFiles = {
    butterfly : require("@/assets/lottie/butterfly 2.json")
}

// Enhanced Floating Particle with error handling
export const FloatingParticle = ({ delay, type = 'butterfly' }: { delay: number; type?: keyof typeof lottieFiles; }) => {

    const particleAnimation = {
        from: {
            translateY: screenHeight + 50,
            opacity: 0,
            scale: 0.3,
            rotate: '0deg',
        },
        to: {
            translateY: -150,
            opacity: 0.6,
            scale: 1,
            rotate: '360deg',
        },
    };

    return (
        <Animatable.View
            animation={particleAnimation}
            duration={12000 + Math.random() * 4000}
            delay={delay}
            iterationCount="infinite"
            useNativeDriver
        >
            <LottieView
                source={lottieFiles[type] || lottieFiles.butterfly}
                autoPlay
                loop
                style={{
                    width: 30 + Math.random() * 20,
                    height: 30 + Math.random() * 20,
                }}
            />
        </Animatable.View>
    );
};
