import React from 'react';
import { Text, View, Animated } from "react-native";

interface HeaderSectionProps {
    fadeAnim: Animated.Value;
    slideAnim: Animated.Value;
    glowAnim: Animated.Value;
}

const Header: React.FC<HeaderSectionProps> = ({
                                                         fadeAnim,
                                                         slideAnim,
                                                         glowAnim
                                                     }) => {
    // Interpolate glow opacity for smooth pulsing effect
    const glowOpacity = glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.3, 0.8],
    });

    return (
        <Animated.View
            className="pt-16 pb-8 px-6"
            style={{
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }]
            }}
        >
            {/* Main Title with Glow Effect */}
            <View className="relative mb-4">
                {/* Glow Layer */}
                <Animated.Text
                    className="text-4xl font-bold !font-cursive text-white text-center absolute"
                    style={{
                        opacity: glowOpacity,
                        textShadowColor: 'rgba(255, 255, 255, 0.8)',
                        textShadowOffset: { width: 0, height: 0 },
                        textShadowRadius: 20,
                        fontWeight: 'bold',
                        fontFamily: "cursive"
                    }}
                >
                    Breathe In. Find Peace. Breathe Out.
                </Animated.Text>

                {/* Main Text */}
                <Text
                    className="text-4xl font-bold text-white text-center"
                    style={{
                        textShadowColor: 'rgba(0, 0, 0, 0.3)',
                        textShadowOffset: { width: 0, height: 2 },
                        textShadowRadius: 4,
                        fontWeight: 'bold',
                        fontFamily : "cursive"
                    }}
                >
                    Breathe In. Find Peace. Breathe Out.
                </Text>
            </View>

            {/* Subtitle */}
            <Animated.View
                style={{
                    opacity: fadeAnim,
                }}
            >
                {/* Subtitle Glow Layer */}
                <Animated.Text
                    className="text-base font-quicksand-bold text-gray-200 text-center leading-6 absolute"
                    style={{
                        opacity: glowOpacity.interpolate({
                            inputRange: [0.3, 0.8],
                            outputRange: [0.2, 0.4],
                        }),
                        textShadowColor: 'rgba(255, 255, 255, 0.5)',
                        textShadowOffset: { width: 0, height: 0 },
                        textShadowRadius: 15,
                    }}
                >
                    Your daily space for calm, clarity, and connection.
                </Animated.Text>

                {/* Main Subtitle */}
                <Text
                    className="text-base font-quicksand-bold text-gray-200 text-center leading-6"
                    style={{
                        textShadowColor: 'rgba(0, 0, 0, 0.2)',
                        textShadowOffset: { width: 0, height: 1 },
                        textShadowRadius: 3,
                        // fontStyle: 'italic',
                        // fontWeight: 'bold',
                    }}
                >
                    Your daily space for calm, clarity, and connection.
                </Text>
            </Animated.View>
        </Animated.View>
    );
};

export default Header;