import React, { useRef, useEffect, useState } from 'react';
import { Text, View, TouchableOpacity, Animated, Image, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MeditationRecommendation } from '@/types/type';
import MeditationPlayerScreen from '@/components/meditation/MeditationPlayerScreen';

interface RecommendationCardProps {
    meditation: MeditationRecommendation;
    animationDelay?: number;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({
                                                                   meditation,
                                                                   animationDelay = 0,
                                                               }) => {
    const [showPlayer, setShowPlayer] = useState(false);
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(30)).current;

    useEffect(() => {
        Animated.sequence([
            Animated.delay(animationDelay),
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 600,
                    useNativeDriver: true,
                }),
                Animated.spring(slideAnim, {
                    toValue: 0,
                    tension: 100,
                    friction: 8,
                    useNativeDriver: true,
                }),
            ]),
        ]).start();
    }, [animationDelay]);

    const handlePress = () => {
        if (meditation.isLocked) {
            // Handle locked content - could show upgrade modal
            alert('This meditation is locked. Please upgrade to premium to access.');
            return;
        }
        setShowPlayer(true);
    };

    const handleClosePlayer = () => {
        setShowPlayer(false);
    };

    return (
        <>
            <Animated.View
                style={{
                    opacity: fadeAnim,
                    transform: [{ translateY: slideAnim }],
                }}
            >
                <TouchableOpacity
                    className="bg-dark-100/80 backdrop-blur-lg rounded-2xl p-4 mb-6 border border-light-200/20 shadow-lg"
                    activeOpacity={0.85}
                    onPress={handlePress}
                >
                    <View className="flex-row items-center">
                        {/* Image area */}
                        <View className="w-28 h-28 bg-accent/30 rounded-xl mr-4 items-center justify-center relative">
                            <View className="rounded-lg items-center justify-center overflow-hidden">
                                {meditation.imageUrl ? (
                                    <Image
                                        source={{ uri: meditation.imageUrl }}
                                        className="w-28 h-28 rounded-lg"
                                        resizeMode="cover"
                                    />
                                ) : (
                                    <Text className="text-white text-xs font-bold">IMG</Text>
                                )}
                            </View>

                            {/* Play button overlay */}
                            <View className="absolute inset-0 items-center justify-center">
                                <View className="w-12 h-12 bg-black/60 rounded-full items-center justify-center">
                                    <Ionicons
                                        name="play"
                                        size={24}
                                        color="white"
                                        style={{ marginLeft: 2 }}
                                    />
                                </View>
                            </View>

                            {/* Lock indicator */}
                            {meditation.isLocked && (
                                <View className="absolute top-2 right-2 bg-black/70 rounded-full p-1">
                                    <Ionicons name="lock-closed" size={16} color="white" />
                                </View>
                            )}
                        </View>

                        {/* Card Info */}
                        <View className="flex-1 justify-center">
                            <View className="flex-row items-center justify-between mb-1">
                                <Text className="text-gray-200 font-quicksand text-sm mr-2">
                                    {meditation.type}
                                </Text>
                                <Text className="text-gray-200 font-quicksand-bold text-sm">
                                    • {meditation.duration}
                                </Text>
                            </View>

                            <Text className="text-white text-base font-quicksand-bold mb-1">
                                {meditation.title}
                            </Text>

                            <Text className="text-light-200 font-quicksand-bold text-sm mb-1">
                                {meditation.subtitle}
                            </Text>

                            {meditation.artist && (
                                <Text className="text-gray-400 font-quicksand text-xs mb-1">
                                    by {meditation.artist}
                                </Text>
                            )}

                            <Text
                                numberOfLines={1}
                                className="text-light-200 font-quicksand text-xs"
                            >
                                {meditation.description}
                            </Text>

                            {/* Category badge */}
                            {meditation.category && (
                                <View className="mt-2">
                                    <View className="bg-accent/20 rounded-full px-2 py-1 self-start">
                                        <Text className="text-accent text-xs font-quicksand-bold">
                                            {meditation.category}
                                        </Text>
                                    </View>
                                </View>
                            )}
                        </View>
                    </View>
                </TouchableOpacity>
            </Animated.View>

            {/* Player Modal */}
            <Modal
                animationType="slide"
                presentationStyle="fullScreen"
                visible={showPlayer}
                onRequestClose={handleClosePlayer}
            >
                <MeditationPlayerScreen
                    meditation={meditation}
                    onClose={handleClosePlayer}
                />
            </Modal>
        </>
    );
};

export default RecommendationCard;