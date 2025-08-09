import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    Animated,
    Dimensions,
    StatusBar,
    SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import { MeditationRecommendation } from '@/types/type';

interface MeditationPlayerScreenProps {
    meditation: MeditationRecommendation;
    onClose: () => void;
}

const { width, height } = Dimensions.get('window');

const MeditationPlayerScreen: React.FC<MeditationPlayerScreenProps> = ({
                                                                           meditation,
                                                                           onClose,
                                                                       }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isLiked, setIsLiked] = useState(false);
    const [volume, setVolume] = useState(0.7);
    const [showVolumeSlider, setShowVolumeSlider] = useState(false);

    // Animation values
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(50)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // Initial animation
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.spring(slideAnim, {
                toValue: 0,
                tension: 100,
                friction: 8,
                useNativeDriver: true,
            }),
        ]).start();

        // Convert duration string to seconds
        const durationInSeconds = parseDurationToSeconds(meditation.duration);
        setDuration(durationInSeconds);
    }, []);

    useEffect(() => {
        if (isPlaying) {
            // Start rotation animation
            const rotationAnimation = Animated.loop(
                Animated.timing(rotateAnim, {
                    toValue: 1,
                    duration: 10000,
                    useNativeDriver: true,
                })
            );
            rotationAnimation.start();

            // Pulse animation for play button
            const pulseAnimation = Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.1,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                ])
            );
            pulseAnimation.start();

            return () => {
                rotationAnimation.stop();
                pulseAnimation.stop();
            };
        } else {
            rotateAnim.stopAnimation();
            pulseAnim.stopAnimation();
            Animated.timing(pulseAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }).start();
        }
    }, [isPlaying]);

    const parseDurationToSeconds = (duration: string): number => {
        const match = duration.match(/(\d+)\s*min/);
        return match ? parseInt(match[1]) * 60 : 0;
    };

    const formatTime = (seconds: number): string => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handlePlayPause = () => {
        setIsPlaying(!isPlaying);
        // Here you would integrate with your audio player (e.g., expo-av)
    };

    const handleSeek = (value: number) => {
        setCurrentTime(value);
        // Here you would seek the audio to the new position
    };

    const handleSkipForward = () => {
        const newTime = Math.min(currentTime + 15, duration);
        setCurrentTime(newTime);
        // Seek audio forward 15 seconds
    };

    const handleSkipBackward = () => {
        const newTime = Math.max(currentTime - 15, 0);
        setCurrentTime(newTime);
        // Seek audio backward 15 seconds
    };

    const rotate = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <SafeAreaView className="flex-1 bg-black">
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            <LinearGradient
                colors={['#1a1a2e', '#16213e', '#0f3460']}
                className="flex-1"
            >
                <Animated.View
                    style={{
                        flex: 1,
                        opacity: fadeAnim,
                        transform: [{ translateY: slideAnim }],
                    }}
                >
                    {/* Header */}
                    <View className="flex-row items-center justify-between px-6 py-4 mt-8">
                        <TouchableOpacity onPress={onClose} className="p-2">
                            <Ionicons name="chevron-down" size={28} color="white" />
                        </TouchableOpacity>
                        <View className="flex-1 items-center">
                            <Text className="text-white text-sm font-quicksand-bold">
                                PLAYING FROM {meditation.category?.toUpperCase()}
                            </Text>
                            <Text className="text-gray-400 text-xs font-quicksand">
                                {meditation.type}
                            </Text>
                        </View>
                        <TouchableOpacity className="p-2">
                            <Ionicons name="ellipsis-horizontal" size={24} color="white" />
                        </TouchableOpacity>
                    </View>

                    {/* Album Art */}
                    <View className="items-center justify-center flex-1 px-12">
                        <Animated.View
                            style={{
                                transform: [{ rotate: isPlaying ? rotate : '0deg' }],
                                elevation: 20,
                                shadowColor: '#000',
                                shadowOffset: { width: 0, height: 10 },
                                shadowOpacity: 0.5,
                                shadowRadius: 20,
                            }}
                            className="w-80 h-80 rounded-full bg-gray-800"
                        >
                            <Image
                                source={{ uri: meditation.imageUrl }}
                                className="w-full h-full rounded-full"
                                resizeMode="cover"
                            />
                            <View className="absolute inset-0 rounded-full border-4 border-white/20" />
                            <View className="absolute top-1/2 left-1/2 w-16 h-16 bg-black/80 rounded-full -ml-8 -mt-8" />
                        </Animated.View>
                    </View>

                    {/* Song Info */}
                    <View className="px-6 mb-8">
                        <View className="flex-row items-center justify-between mb-2">
                            <View className="flex-1 mr-4">
                                <Text
                                    className="text-white text-2xl font-quicksand-bold mb-1"
                                    numberOfLines={1}
                                >
                                    {meditation.title}
                                </Text>
                                <Text
                                    className="text-gray-400 text-lg font-quicksand"
                                    numberOfLines={1}
                                >
                                    {meditation.artist}
                                </Text>
                            </View>
                            <TouchableOpacity
                                onPress={() => setIsLiked(!isLiked)}
                                className="p-2"
                            >
                                <Ionicons
                                    name={isLiked ? 'heart' : 'heart-outline'}
                                    size={28}
                                    color={isLiked ? '#ff6b6b' : 'white'}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Progress Bar */}
                    <View className="px-6 mb-6">
                        <Slider
                            style={{ width: '100%', height: 40 }}
                            minimumValue={0}
                            maximumValue={duration}
                            value={currentTime}
                            onValueChange={handleSeek}
                            minimumTrackTintColor="#1db954"
                            maximumTrackTintColor="#333"
                            // thumbStyle={{
                            //     backgroundColor: '#1db954',
                            //     width: 16,
                            //     height: 16,
                            // }}
                        />
                        <View className="flex-row justify-between mt-1">
                            <Text className="text-gray-400 text-xs font-quicksand">
                                {formatTime(currentTime)}
                            </Text>
                            <Text className="text-gray-400 text-xs font-quicksand">
                                {formatTime(duration)}
                            </Text>
                        </View>
                    </View>

                    {/* Controls */}
                    <View className="flex-row items-center justify-center px-6 mb-8">
                        <TouchableOpacity className="p-4">
                            <Ionicons name="shuffle" size={24} color="gray" />
                        </TouchableOpacity>

                        <TouchableOpacity onPress={handleSkipBackward} className="p-4 mx-4">
                            <Ionicons name="play-skip-back" size={32} color="white" />
                        </TouchableOpacity>

                        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
                            <TouchableOpacity
                                onPress={handlePlayPause}
                                className="w-20 h-20 bg-white rounded-full items-center justify-center mx-6"
                            >
                                <Ionicons
                                    name={isPlaying ? 'pause' : 'play'}
                                    size={36}
                                    color="black"
                                    style={{
                                        marginLeft: isPlaying ? 0 : 4,
                                    }}
                                />
                            </TouchableOpacity>
                        </Animated.View>

                        <TouchableOpacity onPress={handleSkipForward} className="p-4 mx-4">
                            <Ionicons name="play-skip-forward" size={32} color="white" />
                        </TouchableOpacity>

                        <TouchableOpacity className="p-4">
                            <Ionicons name="repeat" size={24} color="gray" />
                        </TouchableOpacity>
                    </View>

                    {/* Bottom Controls */}
                    <View className="flex-row items-center justify-between px-6 pb-8">
                        <TouchableOpacity className="p-2">
                            <Ionicons name="play-skip-back" size={24} color="white" />
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => setShowVolumeSlider(!showVolumeSlider)}
                            className="p-2"
                        >
                            <Ionicons
                                name={volume > 0.5 ? 'volume-high' : volume > 0 ? 'volume-medium' : 'volume-mute'}
                                size={24}
                                color="white"
                            />
                        </TouchableOpacity>
                    </View>

                    {/* Volume Slider */}
                    {showVolumeSlider && (
                        <Animated.View className="absolute bottom-20 right-6 bg-gray-800/90 rounded-lg p-4 w-40">
                            <Slider
                                style={{ width: '100%', height: 40 }}
                                minimumValue={0}
                                maximumValue={1}
                                value={volume}
                                onValueChange={setVolume}
                                minimumTrackTintColor="#1db954"
                                maximumTrackTintColor="#333"
                                // thumbStyle={{
                                //     backgroundColor: '#1db954',
                                //     width: 14,
                                //     height: 14,
                                // }}
                            />
                        </Animated.View>
                    )}
                </Animated.View>
            </LinearGradient>
        </SafeAreaView>
    );
};

export default MeditationPlayerScreen;