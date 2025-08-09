import React, { useEffect, useRef, useState } from 'react';
import { Image, Text, View, Animated, TouchableOpacity } from "react-native";
import * as Haptics from 'expo-haptics';
import * as Animatable from 'react-native-animatable';

const BreathingCircle = () => {
    const [isBreathing, setIsBreathing] = useState(false);
    const [breathCount, setBreatheCount] = useState(0);
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const glowAnim = useRef(new Animated.Value(0.5)).current;
    const breathIntervalRef = useRef<NodeJS.Timeout | null>(null);

    const breatheAnimation = {
        0: {
            transform: [{ scale: 1 }],
            opacity: 0.7
        },
        0.5: {
            transform: [{ scale: 1.15 }],
            opacity: 1
        },
        1: {
            transform: [{ scale: 1 }],
            opacity: 0.7
        },
    };

    // Clear interval whenever isBreathing changes to false
    useEffect(() => {
        if (!isBreathing && breathIntervalRef.current) {
            clearInterval(breathIntervalRef.current);
            breathIntervalRef.current = null;
        }
    }, [isBreathing]);

    const startBreathing = () => {
        try {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        } catch (error) {
            console.log('Haptics not available');
        }

        setIsBreathing(!isBreathing);

        if (!isBreathing) {
            // Start breathing counter
            setBreatheCount(0);

            // Main breathing animation
            Animated.loop(
                Animated.sequence([
                    Animated.timing(scaleAnim, {
                        toValue: 1.3,
                        duration: 4000, // 4s inhale
                        useNativeDriver: true,
                    }),
                    Animated.timing(scaleAnim, {
                        toValue: 1,
                        duration: 4000, // 4s exhale
                        useNativeDriver: true,
                    }),
                ])
            ).start();

            // Pulse animation for outer rings
            Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.2,
                        duration: 2000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 2000,
                        useNativeDriver: true,
                    }),
                ])
            ).start();

            // Glow animation
            Animated.loop(
                Animated.sequence([
                    Animated.timing(glowAnim, {
                        toValue: 1,
                        duration: 2000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(glowAnim, {
                        toValue: 0.3,
                        duration: 2000,
                        useNativeDriver: true,
                    }),
                ])
            ).start();

            // Breath counter - only start when breathing begins
            breathIntervalRef.current  = setInterval(() => {
                setBreatheCount(prev => prev + 1);
            }, 8000) as any; // Every full breath cycle

            // Store interval in ref
            // breathIntervalRef.current = breathInterval;
        } else {
            // Stop all animations
            scaleAnim.stopAnimation();
            pulseAnim.stopAnimation();
            glowAnim.stopAnimation();

            // Clear interval if it exists - this stops the counter
            if (breathIntervalRef.current) {
                clearInterval(breathIntervalRef.current);
                breathIntervalRef.current = null;
            }

            // Reset animations
            Animated.parallel([
                Animated.timing(scaleAnim, {
                    toValue: 1,
                    duration: 500,
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 500,
                    useNativeDriver: true,
                }),
                Animated.timing(glowAnim, {
                    toValue: 0.5,
                    duration: 500,
                    useNativeDriver: true,
                })
            ]).start();
        }
    };

    // Cleanup interval on component unmount
    useEffect(() => {
        return () => {
            if (breathIntervalRef.current) {
                clearInterval(breathIntervalRef.current);
            }
        };
    }, []);

    return (
        <View className="items-center justify-center">
            {/* Breathing Statistics */}
            <Animated.View
                className="mb-14 items-center"
                style={{
                    opacity: isBreathing ? 1 : 0.6,
                }}
            >
                <Text className="text-white/70 font-quicksand text-sm font-medium">Today's Session</Text>
                <Text className="text-white font-quicksand-bold text-2xl  mt-1">{breathCount} breaths</Text>
            </Animated.View>

            {/* Main Breathing Circle Container */}
            <TouchableOpacity onPress={startBreathing} className="items-center justify-center" activeOpacity={0.9}>

                {/* Outer Glow Ring */}
                <Animated.View
                    style={{
                        position: 'absolute',
                        width: 280,
                        height: 280,
                        borderRadius: 140,
                        backgroundColor: 'rgba(168, 181, 219, 0.1)',
                        transform: [{ scale: pulseAnim }],
                        opacity: glowAnim,
                    }}
                />

                {/* Second Ring */}
                <Animated.View
                    style={{
                        position: 'absolute',
                        width: 240,
                        height: 240,
                        borderRadius: 120,
                        backgroundColor: 'rgba(168, 181, 219, 0.15)',
                        transform: [{ scale: pulseAnim }],
                        opacity: glowAnim.interpolate({
                            inputRange: [0.3, 1],
                            outputRange: [0.5, 0.8],
                        }),
                    }}
                />

                {/* Third Ring */}
                <Animated.View
                    style={{
                        position: 'absolute',
                        width: 200,
                        height: 200,
                        borderRadius: 100,
                        backgroundColor: 'rgba(168, 181, 219, 0.2)',
                        transform: [{ scale: scaleAnim }],
                        opacity: 0.6,
                    }}
                />

                {/* Main Breathing Circle */}
                <Animatable.View
                    animation={isBreathing ? breatheAnimation : undefined}
                    iterationCount={isBreathing ? 'infinite' : 1}
                    duration={8000}
                    easing="ease-in-out-sine"
                    className="w-40 h-40 rounded-full items-center justify-center"
                    style={{
                        backgroundColor: 'rgba(168, 181, 219, 0.25)',
                        borderWidth: 2,
                        borderColor: 'rgba(168, 181, 219, 0.4)',
                        shadowColor: '#A8B5DB',
                        shadowOffset: { width: 0, height: 0 },
                        shadowOpacity: 0.5,
                        shadowRadius: 20,
                        elevation: 20,
                    }}
                >
                    <Animated.View
                        style={{
                            transform: [{ scale: scaleAnim }],
                            width: 120,
                            height: 120,
                            borderRadius: 60,
                            backgroundColor: 'rgba(168, 181, 219, 0.4)',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >
                        <Animated.View
                            style={{
                                opacity: glowAnim,
                            }}
                        >
                            <Image
                                source={require('@/assets/icons/meditation.png')}
                                style={{
                                    width: 60,
                                    height: 60,
                                    resizeMode: 'contain',
                                    tintColor: '#FFFFFF',
                                }}
                            />
                        </Animated.View>
                    </Animated.View>
                </Animatable.View>

                {/* Floating Particles Around Circle */}
                {isBreathing && Array.from({ length: 6 }, (_, i) => (
                    <Animatable.View
                        key={i}
                        animation={{
                            from: {
                                opacity: 0,
                                transform: [
                                    { translateX: 0 },
                                    { translateY: 0 },
                                    { scale: 0.5 }
                                ]
                            },
                            to: {
                                opacity: 0,
                                transform: [
                                    { translateX: Math.cos(i * 60 * Math.PI / 180) * 150 },
                                    { translateY: Math.sin(i * 60 * Math.PI / 180) * 150 },
                                    { scale: 1 }
                                ]
                            }
                        }}
                        iterationCount="infinite"
                        duration={3000}
                        delay={i * 500}
                        style={{
                            position: 'absolute',
                            width: 8,
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: '#A8B5DB',
                        }}
                    />
                ))}
            </TouchableOpacity>

            {/* Breathing Instructions */}
            <Animated.View
                className="mt-12 items-center"
                style={{
                    opacity: isBreathing ? 1 : 0.8,
                }}
            >
                <Text
                    className="text-white font-quicksand-bold text-lg mb-2"
                    style={{
                        textShadowColor: 'rgba(255, 255, 255, 0.3)',
                        textShadowOffset: { width: 0, height: 0 },
                        textShadowRadius: 10,
                    }}
                >
                    {isBreathing ? 'Breathe with the circle...' : 'Tap to begin breathing'}
                </Text>
                <Text className="text-white/60 font-quicksand-light text-sm text-center px-8">
                    {isBreathing
                        ? 'Inhale as it expands, exhale as it contracts'
                        : 'Find your center through mindful breathing'
                    }
                </Text>
            </Animated.View>
        </View>
    );
};

export default BreathingCircle;