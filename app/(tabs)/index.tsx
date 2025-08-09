import React, { useEffect, useRef, useState } from 'react';
import { Image, ScrollView, View, Animated, Dimensions } from "react-native";
import { images } from "@/constants/images";

// Import modular components
import BreathingCircle from '@/components/home/BreathingCircle';
import Header from '@/components/home/Header';
import RecommendationsSection from '@/components/home/RecommendationSection';
import FeelingSelectionModal from '@/components/home/FeelingSelectionModal';
import HorizontalMeditationCards from '@/components/home/MeditationCard';
import { todaysDailiesCards, recommendedCards } from "@/constants/meditationData";

import { FeelingOption } from "@/types/type";

const { height: screenHeight } = Dimensions.get('window');

export default function Index() {
    const [isMounted, setIsMounted] = useState(false);
    const [showFeelingModal, setShowFeelingModal] = useState(false);
    const [selectedFeeling, setSelectedFeeling] = useState<FeelingOption | null>(null);

    // Animation values
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(30)).current;
    const scaleAnim = useRef(new Animated.Value(0.9)).current;
    const glowAnim = useRef(new Animated.Value(0)).current;

    // Handlers
    const handleFeelingPress = () => {
        setShowFeelingModal(true);
    };

    const handleFeelingSelect = (feeling: FeelingOption) => {
        setSelectedFeeling(feeling);
        setShowFeelingModal(false);
    };

    const handleFeelingClear = () => {
        setSelectedFeeling(null);
        setShowFeelingModal(false);
    };

    const handleModalClose = () => {
        setShowFeelingModal(false);
    };

    const handleMeditationCardPress = (card: any) => {
        console.log('Meditation card pressed:', card.title);
        // Navigate to meditation detail screen or start meditation
    };

    useEffect(() => {
        setIsMounted(true);

        // Add a small delay to ensure component is fully mounted
        const timer = setTimeout(() => {
            // Sequential animations for smooth entrance
            Animated.sequence([
                Animated.parallel([
                    Animated.timing(fadeAnim, {
                        toValue: 1,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(slideAnim, {
                        toValue: 0,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(scaleAnim, {
                        toValue: 1,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                ]),
                // Continuous glow animation
                Animated.loop(
                    Animated.sequence([
                        Animated.timing(glowAnim, {
                            toValue: 1,
                            duration: 2000,
                            useNativeDriver: true,
                        }),
                        Animated.timing(glowAnim, {
                            toValue: 0,
                            duration: 2000,
                            useNativeDriver: true,
                        }),
                    ])
                ),
            ]).start();
        }, 100);

        // Cleanup function
        return () => {
            clearTimeout(timer);
            setIsMounted(false);
        };
    }, []);

    // Don't render animations until component is mounted
    if (!isMounted) {
        return (
            <View className="flex-1 bg-primary">
                <Image
                    source={images.background}
                    className="absolute w-full z-0"
                    resizeMode="cover"
                />
            </View>
        );
    }

    return (
        <ScrollView className="flex-1 !font-quicksand bg-primary" showsVerticalScrollIndicator={false}>
            <Image
                source={images.background}
                className="absolute w-full z-0"
                resizeMode="cover"
                style={{ height: screenHeight }}
            />

            {/* Header Section */}
            <Header
                fadeAnim={fadeAnim}
                slideAnim={slideAnim}
                glowAnim={glowAnim}
            />

            {/* Main Content - Enhanced Breathing Circle */}
            <Animated.View
                className="flex-1 justify-center items-center px-6 py-8"
                style={{
                    opacity: fadeAnim,
                    transform: [{ scale: scaleAnim }]
                }}
            >
                <BreathingCircle />
            </Animated.View>

            {/* Today's Dailies - Horizontal Scrolling Cards */}
            <Animated.View
                style={{
                    opacity: fadeAnim,
                    transform: [{ translateY: slideAnim }]
                }}
            >
                <HorizontalMeditationCards
                    title="Today's Dailies"
                    cards={todaysDailiesCards}
                    onCardPress={handleMeditationCardPress}
                />
            </Animated.View>

            {/* Recommendations Section - Now Uncommented and Properly Configured */}
            <RecommendationsSection
                selectedFeeling={selectedFeeling}
                onFeelingPress={handleFeelingPress}
                fadeAnim={fadeAnim}
                slideAnim={slideAnim}
            />

            {/* Recommended for You - Another set of horizontal cards */}
            <Animated.View
                style={{
                    opacity: fadeAnim,
                    transform: [{ translateY: slideAnim }]
                }}
            >
                <HorizontalMeditationCards
                    title="Additional Recommendations"
                    cards={recommendedCards}
                    onCardPress={handleMeditationCardPress}
                />
            </Animated.View>

            {/* Bottom Spacing */}
            <View className="h-24" />

            {/* Feeling Selection Modal */}
            <FeelingSelectionModal
                visible={showFeelingModal}
                selectedFeeling={selectedFeeling}
                onClose={handleModalClose}
                onFeelingSelect={handleFeelingSelect}
                onClear={handleFeelingClear}
            />
        </ScrollView>
    );
};