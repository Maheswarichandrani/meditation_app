import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Tabs } from "expo-router";
import { ImageBackground, Image, Text, View, Dimensions } from "react-native";
import * as Animatable from 'react-native-animatable';

import {ButterflyProps} from "@/types/type";
import {TabIconProps} from "@/types/type";

import { icons } from "@/constants/icons";
import { images } from "@/constants/images";

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Optimized constants
const PARTICLE_TYPES = ['●', '⭐', '◯', '•', '◆'];
const PARTICLE_COLORS = [
    '#6d8fea', '#6feee6', '#B8C5E3',
    '#c891ff', '#ffeded', '#C9D6E8'
];

const MAX_PARTICLES = 15; // Limit total particles
const MAX_AMBIENT_PARTICLES = 3; // Reduce ambient particles

// Pre-calculated animation configurations
const FLOATING_ANIMATION = {
    from: {
        translateX: 0,
        translateY: 0,
        opacity: 0,
        scale: 0.3,
        rotate: '0deg'
    },
    to: {
        translateX: 0, // Simplified movement
        translateY: -200,
        opacity: 0,
        scale: 1.2,
        rotate: '180deg'
    },
};

const PULSE_ANIMATION = {
    from: { opacity: 0.4, scale: 0.8 },
    to: { opacity: 1, scale: 1.1 }
};

const AMBIENT_ANIMATION = {
    from: { translateY: 0, opacity: 0.2, scale: 0.5 },
    to: { translateY: -screenHeight - 50, opacity: 0, scale: 0.8 }
};

function MeditationParticle({ id, startX, startY, onAnimationEnd }: ButterflyProps) {
    const animationRef = useRef<any>(null);

    // Memoize particle properties to prevent recalculation
    const particleProps = useMemo(() => ({
        type: PARTICLE_TYPES[Math.floor(Math.random() * PARTICLE_TYPES.length)],
        color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
        size: 10 + Math.random() * 6,
        delay: Math.random() * 200,
        duration: 3000 + Math.random() * 1000
    }), []);

    // Optimized animation with pre-calculated values
    const floatingAnimation = useMemo(() => ({
        ...FLOATING_ANIMATION,
        to: {
            ...FLOATING_ANIMATION.to,
            translateX: (Math.random() - 0.5) * 150,
            translateY: -150 - Math.random() * 100,
        }
    }), []);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (animationRef.current) {
                animationRef.current.animate(floatingAnimation, particleProps.duration);
            }
        }, particleProps.delay);

        // Auto cleanup
        const cleanupTimer = setTimeout(() => {
            onAnimationEnd(id);
        }, particleProps.duration + particleProps.delay + 100);

        return () => {
            clearTimeout(timer);
            clearTimeout(cleanupTimer);
        };
    }, []);

    return (
        <Animatable.View
            ref={animationRef}
            easing="ease-out"
            style={{
                position: 'absolute',
                left: startX - particleProps.size / 2,
                top: startY - particleProps.size / 2,
                zIndex: 1000,
            }}
            onAnimationEnd={() => onAnimationEnd(id)}
        >
            <Animatable.Text
                animation={PULSE_ANIMATION}
                direction="alternate"
                iterationCount="infinite"
                duration={1500}
                easing="ease-in-out"
                style={{
                    fontSize: particleProps.size,
                    color: particleProps.color,
                    textAlign: 'center',
                    textShadowColor: particleProps.color,
                    textShadowOffset: { width: 0, height: 0 },
                    textShadowRadius: 4,
                }}
            >
                {particleProps.type}
            </Animatable.Text>
        </Animatable.View>
    );
}

// Optimized ambient particle with better lifecycle management
function AmbientParticle({ delay = 0, index }: { delay?: number; index: number }) {
    const animationRef = useRef<any>(null);
    const [isActive, setIsActive] = useState(false);

    const position = useMemo(() => ({
        x: Math.random() * screenWidth,
        y: screenHeight + 20
    }), []);

    useEffect(() => {
        const startTimer = setTimeout(() => {
            setIsActive(true);
            if (animationRef.current) {
                animationRef.current.animate(AMBIENT_ANIMATION, 6000);
            }
        }, delay);

        // Restart cycle
        const cycleTimer = setTimeout(() => {
            setIsActive(false);
            setTimeout(() => setIsActive(true), 100);
        }, 8000 + delay);

        return () => {
            clearTimeout(startTimer);
            clearTimeout(cycleTimer);
        };
    }, [delay]);

    if (!isActive) return null;

    return (
        <Animatable.View
            ref={animationRef}
            style={{
                position: 'absolute',
                left: position.x,
                top: position.y,
                zIndex: 50,
            }}
            onAnimationEnd={() => setIsActive(false)}
        >
            <Text
                style={{
                    fontSize: 6,
                    color: '#A8B5DB',
                    opacity: 0.4,
                }}
            >
                •
            </Text>
        </Animatable.View>
    );
}

function TabIcon({ focused, icon, title, onPress }: TabIconProps) {
    const handlePress = useCallback(() => {
        // Remove setTimeout to prevent timing issues
        if (onPress) {
            onPress();
        }
    }, [onPress]);

    if (focused) {
        return (
            <View
                className="flex flex-row w-full flex-1 min-w-[110px] min-h-12 mt-4 justify-center items-center rounded-full overflow-hidden"
                onTouchEnd={handlePress}
            >
                <ImageBackground
                    source={images.highlight}
                    className="flex flex-row w-full flex-1 min-w-[100px] min-h-12 justify-center items-center rounded-full overflow-hidden"
                >
                    <Image source={icon} tintColor="#151312" className="size-6" />
                    <Text className="text-secondary text-base font-semibold ml-2">
                        {title}
                    </Text>
                </ImageBackground>
            </View>
        );
    }

    return (
        <View
            className="size-full justify-center items-center mt-4 rounded-full"
            onTouchEnd={handlePress}
        >
            <Image source={icon} tintColor="#A8B5DB" className="size-5" />
        </View>
    );
}

export default function TabLayout() {
    const [particles, setParticles] = useState<Array<{ id: number; startX: number; startY: number }>>([]);
    const particleIdRef = useRef(0);
    const lastTabPressRef = useRef(0);

    // Optimized particle creation with throttling
    const createParticles = useCallback((tabIndex: number) => {
        const now = Date.now();

        // Throttle rapid tab presses
        if (now - lastTabPressRef.current < 300) return;
        lastTabPressRef.current = now;

        // Clear existing particles first for smoother performance
        setParticles([]);

        setTimeout(() => {
            const tabWidth = screenWidth / 3;
            const tabCenterX = tabIndex * tabWidth + tabWidth / 2;
            const tabY = screenHeight - 70;

            // Reduce particle count for better performance
            const particleCount = 4 + Math.floor(Math.random() * 2);
            const newParticles = Array.from({ length: particleCount }, () => {
                particleIdRef.current += 1;
                return {
                    id: particleIdRef.current,
                    startX: tabCenterX + (Math.random() - 0.5) * 80,
                    startY: tabY + (Math.random() - 0.5) * 40,
                };
            });

            setParticles(newParticles);
        }, 50);
    }, []);

    // Optimized particle removal
    const removeParticleById = useCallback((id: number) => {
        setParticles(prev => {
            const filtered = prev.filter(particle => particle.id !== id);
            return filtered.length === prev.length ? prev : filtered;
        });
    }, []);

    // Auto cleanup particles
    useEffect(() => {
        if (particles.length > MAX_PARTICLES) {
            setParticles(prev => prev.slice(-MAX_PARTICLES));
        }
    }, [particles.length]);

    return (
        <View style={{ flex: 1 }}>
            {/* Reduced ambient particles */}
            {Array.from({ length: MAX_AMBIENT_PARTICLES }, (_, i) => (
                <AmbientParticle key={`ambient-${i}`} delay={i * 2000} index={i} />
            ))}

            <Tabs
                screenOptions={{
                    tabBarShowLabel: false,
                    tabBarItemStyle: {
                        width: "100%",
                        height: "100%",
                        justifyContent: "center",
                        alignItems: "center",
                    },
                    tabBarStyle: {
                        backgroundColor: "#0F0D23",
                        borderRadius: 50,
                        marginHorizontal: 20,
                        marginBottom: 36,
                        height: 52,
                        position: "absolute",
                        overflow: "hidden",
                        borderWidth: 1,
                        borderColor: "#0F0D23",
                        shadowColor: "#A8B5DB",
                        shadowOffset: { width: 0, height: 0 },
                        shadowOpacity: 0.2,
                        shadowRadius: 10,
                        elevation: 10,
                    },
                }}
                screenListeners={{
                    tabPress: (e) => {
                        const routeName = e.target?.split('-')[0];
                        let tabIndex = 0;

                        switch (routeName) {
                            case 'index':
                                tabIndex = 0;
                                break;
                            case 'meditation':
                                tabIndex = 1;
                                break;
                            case 'profile':
                                tabIndex = 2;
                                break;
                            default:
                                tabIndex = 0;
                        }

                        createParticles(tabIndex);
                    },
                }}
            >
                <Tabs.Screen
                    name="index"
                    options={{
                        title: "Home",
                        headerShown: false,
                        tabBarIcon: ({ focused }) => (
                            <TabIcon
                                focused={focused}
                                icon={icons.home}
                                title={"home"}
                                onPress={() => createParticles(0)}
                            />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="meditation"
                    options={{
                        title: "Meditation",
                        headerShown: false,
                        tabBarIcon: ({ focused }) => (
                            <TabIcon
                                focused={focused}
                                icon={icons.meditation}
                                title={"meditation"}
                                onPress={() => createParticles(1)}
                            />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="profile"
                    options={{
                        title: "Profile",
                        headerShown: false,
                        tabBarIcon: ({ focused }) => (
                            <TabIcon
                                focused={focused}
                                icon={icons.profile}
                                title={"profile"}
                                onPress={() => createParticles(2)}
                            />
                        ),
                    }}
                />
            </Tabs>

            {/* Optimized particle rendering */}
            {particles.map(particle => (
                <MeditationParticle
                    key={particle.id}
                    id={particle.id}
                    startX={particle.startX}
                    startY={particle.startY}
                    onAnimationEnd={removeParticleById}
                />
            ))}
        </View>
    );
}