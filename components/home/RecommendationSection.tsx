import React, { useMemo } from 'react';
import { Text, View, Animated } from "react-native";
// import FeelingCard from './FeelingCard'; // Commented out temporarily
import RecommendationCard from '@/components/home/RecommendationCard';
import { FeelingOption, MeditationRecommendation } from "@/types/type";
import FeelingCard from "@/components/home/FeelingCard";
// Safe import with fallback
let meditationRecommendations: MeditationRecommendation[] = [];
try {
    const data = require("@/constants/meditationData");
    meditationRecommendations = data.meditationRecommendations || [];
} catch (error) {
    console.log('Could not load meditationRecommendations:', error);
}

interface RecommendationsSectionProps {
    selectedFeeling: FeelingOption | null;
    onFeelingPress: () => void;
    fadeAnim: Animated.Value;
    slideAnim: Animated.Value;
}

const RecommendationsSection: React.FC<RecommendationsSectionProps> = ({
                                                                           selectedFeeling,
                                                                           onFeelingPress,
                                                                           fadeAnim,
                                                                           slideAnim
                                                                       }) => {
    // Get recommendations based on selected feeling
    const recommendations = useMemo(() => {
        // Safety check
        if (!Array.isArray(meditationRecommendations) || meditationRecommendations.length === 0) {
            return [];
        }

        if (!selectedFeeling) {
            // Show default recommendations when no feeling is selected
            return meditationRecommendations
                .filter(rec => rec.feelingId === 'calm')
                .slice(0, 3);
        }
        return meditationRecommendations
            .filter(rec => rec.feelingId === selectedFeeling.id)
            .slice(0, 3);
    }, [selectedFeeling]);

    const getSectionTitle = () => {
        if (!selectedFeeling) {
            return "Recommended for You";
        }

        const feelingMessages = {
            calm: "Perfect for maintaining your peaceful state",
            sad: "Gentle healing for emotional support",
            tired: "Restorative practices for renewed energy",
            anxious: "Calming techniques to ease your mind",
            panicked: "Immediate relief and grounding",
            unsure: "Clarity and guidance from within"
        };

        return feelingMessages[selectedFeeling.id as keyof typeof feelingMessages] || "Recommended for You";
    };

    return (
        <Animated.View
            className="px-6 pb-8"
            style={{
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }]
            }}
        >
            {/* Section Title */}
            <Text className="text-white text-2xl font-quicksand-bold mb-6">
                Personalize Your Recommendations
            </Text>

            {/* How are you feeling? Card - Temporarily disabled */}

            <FeelingCard
                selectedFeeling={selectedFeeling}
                onPress={onFeelingPress}
            />

            {/* Temporary feeling selector */}
            <View className="mb-6 p-4 bg-dark-100/50 rounded-xl">
                <Text className="text-white font-quicksand-bold text-lg mb-2">
                    How are you feeling?
                </Text>
                <Text className="text-gray-400 font-quicksand text-sm">
                    {selectedFeeling ? `Selected: ${selectedFeeling.name || selectedFeeling.id}` : 'Tap to select your mood'}
                </Text>
            </View>

            {/* Dynamic Recommendations Section */}
            <View className="mb-6">
                <Text className="text-white text-xl font-quicksand-bold mb-4">
                    {getSectionTitle()}
                </Text>

                {selectedFeeling && (
                    <Text className="text-gray-400 font-quicksand text-sm mb-6">
                        Based on how you're feeling right now, here are some personalized meditations to support you.
                    </Text>
                )}

                {/* Dynamic Recommendation Cards */}
                {recommendations.length > 0 ? (
                    recommendations.map((recommendation, index) => (
                        <RecommendationCard
                            key={recommendation.id}
                            meditation={recommendation}
                            animationDelay={index * 150}
                        />
                    ))
                ) : (
                    <View className="p-4 bg-dark-100/30 rounded-xl">
                        <Text className="text-gray-400 font-quicksand text-center">
                            No recommendations available at the moment
                        </Text>
                    </View>
                )}
            </View>
        </Animated.View>
    );
};

export default RecommendationsSection;