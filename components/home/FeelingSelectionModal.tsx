// FeelingSelectionModal.tsx
import React, { useEffect, useRef } from 'react';
import {
    Text,
    View,
    TouchableOpacity,
    Animated,
    Dimensions,
    ScrollView,
    StatusBar,
    Modal,
    SafeAreaView
} from "react-native";
import { FeelingOption } from "@/types/type";
import { feelingOptions } from "@/constants/meditationData";
import { FeelingSelectionModalProps } from "@/types/type";

const { height: screenHeight, width: screenWidth } = Dimensions.get('window');

const FeelingSelectionModal: React.FC<FeelingSelectionModalProps> = ({
                                                                         visible,
                                                                         selectedFeeling,
                                                                         onClose,
                                                                         onFeelingSelect,
                                                                         onClear
                                                                     }) => {
    const slideAnim = useRef(new Animated.Value(screenHeight * 0.7)).current;
    const overlayOpacity = useRef(new Animated.Value(0)).current;
    const buttonScale = useRef(new Animated.Value(0.9)).current;

    useEffect(() => {
        if (visible) {
            Animated.parallel([
                Animated.timing(overlayOpacity, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: false, // Changed to false for backgroundColor
                }),
                Animated.spring(slideAnim, {
                    toValue: 0,
                    tension: 80,
                    friction: 8,
                    useNativeDriver: true,
                }),
                Animated.spring(buttonScale, {
                    toValue: 1,
                    tension: 100,
                    friction: 8,
                    useNativeDriver: true,
                    delay: 200,
                }),
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(overlayOpacity, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: false,
                }),
                Animated.timing(slideAnim, {
                    toValue: screenHeight * 0.7,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [visible]);

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="none"
            statusBarTranslucent={true}
            onRequestClose={onClose}
        >
            <StatusBar barStyle="light-content" backgroundColor="rgba(0,0,0,0.5)" translucent />

            {/* Backdrop with blur effect */}
            <Animated.View
                style={{
                    flex: 1,
                    backgroundColor: overlayOpacity.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['rgba(0,0,0,0)', 'rgba(0,0,0,0.5)']
                    }),
                }}
            >
                {/* Backdrop touchable area */}
                <TouchableOpacity
                    style={{ flex: 1 }}
                    activeOpacity={1}
                    onPress={onClose}
                />

                {/* Bottom Sheet Container */}
                <Animated.View
                    style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        transform: [{ translateY: slideAnim }],
                        backgroundColor: 'transparent',
                    }}
                >
                    <SafeAreaView style={{ backgroundColor: 'transparent' }}>
                        <View
                            className="bg-white rounded-t-[32px]"
                            style={{
                                maxHeight: screenHeight * 0.8,
                                minHeight: screenHeight * 0.4,
                                shadowColor: '#000',
                                shadowOffset: { width: 0, height: -4 },
                                shadowOpacity: 0.25,
                                shadowRadius: 20,
                                elevation: 20,
                            }}
                        >
                            {/* Fixed Header */}
                            <View className="px-6 pt-4 pb-2 bg-white rounded-t-[32px]">
                                {/* Drag Handle */}
                                <View className="w-12 h-1.5 bg-gray-300 rounded-full self-center mb-4" />

                                {/* Header Row */}
                                <View className="flex-row justify-between items-center mb-2">
                                    <TouchableOpacity
                                        onPress={onClose}
                                        className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center"
                                        activeOpacity={0.7}
                                    >
                                        <Text className="text-gray-600 text-2xl leading-none">×</Text>
                                    </TouchableOpacity>

                                    {selectedFeeling && (
                                        <TouchableOpacity
                                            onPress={onClear}
                                            className="px-4 py-2 rounded-lg bg-gray-100"
                                            activeOpacity={0.7}
                                        >
                                            <Text className="text-gray-700 font-semibold">Clear</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            </View>

                            {/* Scrollable Content */}
                            <ScrollView
                                showsVerticalScrollIndicator={false}
                                bounces={true}
                                contentContainerStyle={{
                                    paddingHorizontal: 24,
                                    paddingBottom: 120, // Extra space for safe area and button
                                }}
                            >
                                {/* Title Section */}
                                <View className="items-center mb-8 mt-2">
                                    <Text className="text-gray-900 text-3xl font-quicksand-bold text-center mb-3">
                                        How are you feeling?
                                    </Text>
                                    <Text className="text-gray-600 text-center font-quicksand text-base leading-6 px-4">
                                        Select your current mood to get personalized meditation recommendations
                                    </Text>
                                </View>

                                {/* Feeling Options Grid */}
                                <View className="flex-row flex-wrap justify-between mb-8">
                                    {feelingOptions.map((option, index) => {
                                        const isSelected = selectedFeeling?.id === option.id;

                                        return (
                                            <Animated.View
                                                key={option.id}
                                                style={{
                                                    width: (screenWidth - 80) / 3, // 3 columns with proper spacing
                                                    marginBottom: 16,
                                                    transform: [
                                                        { scale: buttonScale },
                                                        { scale: isSelected ? 1.02 : 1 }
                                                    ],
                                                }}
                                            >
                                                <TouchableOpacity
                                                    className={`h-32 rounded-2xl items-center justify-center border-2 ${
                                                        isSelected
                                                            ? 'border-accent bg-gray-50'
                                                            : 'border-gray-200 bg-white'
                                                    }`}
                                                    onPress={() => onFeelingSelect(option)}
                                                    activeOpacity={0.8}
                                                    style={{
                                                        shadowColor: isSelected ? '#3b82f6' : '#000',
                                                        shadowOffset: { width: 0, height: isSelected ? 4 : 2 },
                                                        shadowOpacity: isSelected ? 0.2 : 0.1,
                                                        shadowRadius: isSelected ? 6 : 3,
                                                        elevation: isSelected ? 4 : 2,
                                                    }}
                                                >
                                                    <View className="items-center">
                                                        <Text className="text-3xl mb-2">{option.emoji}</Text>
                                                        <Text className={`font-quicksand-bold text-center text-sm leading-tight px-1 ${
                                                            isSelected ? 'text-primary' : 'text-gray-700'
                                                        }`}>
                                                            {option.label}
                                                        </Text>
                                                    </View>
                                                </TouchableOpacity>
                                            </Animated.View>
                                        );
                                    })}
                                </View>
                            </ScrollView>

                            {/* Fixed Bottom Button */}
                            <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100">
                                <SafeAreaView>
                                    <View className="px-6 py-4">
                                        <Animated.View
                                            style={{
                                                transform: [{ scale: buttonScale }],
                                            }}
                                        >
                                            <TouchableOpacity
                                                className={`rounded-2xl py-4 px-6 items-center ${
                                                    selectedFeeling ? 'bg-accent rounded-2xl' : 'bg-gray-300'
                                                }`}
                                                onPress={selectedFeeling ? onClose : undefined}
                                                activeOpacity={selectedFeeling ? 0.8 : 1}
                                                disabled={!selectedFeeling}
                                                style={{
                                                    shadowColor: selectedFeeling ? '#3b82f6' : 'transparent',
                                                    shadowOffset: { width: 0, height: 2 },
                                                    shadowOpacity: 0.2,
                                                    shadowRadius: 4,
                                                    elevation: selectedFeeling ? 3 : 0,
                                                }}
                                            >
                                                <View className="flex-row items-center">
                                                    {selectedFeeling && (
                                                        <Text className="text-white text-2xl mr-3 mt-1">
                                                            {selectedFeeling.emoji}
                                                        </Text>
                                                    )}
                                                    <View>
                                                        <Text className={`font-quicksand-bold text-lg ${
                                                            selectedFeeling ? 'text-primary' : 'text-gray-500'
                                                        }`}>
                                                            {selectedFeeling
                                                                ? `Continue with ${selectedFeeling.label}`
                                                                : 'Select how you\'re feeling'
                                                            }
                                                        </Text>
                                                        {selectedFeeling && (
                                                            <Text className="text-primary text-center font-quicksand-bold text-sm mb-2">
                                                                Get personalized recommendations
                                                            </Text>
                                                        )}
                                                    </View>
                                                </View>
                                            </TouchableOpacity>

                                        </Animated.View>
                                    </View>
                                </SafeAreaView>
                            </View>
                        </View>
                    </SafeAreaView>
                </Animated.View>
            </Animated.View>
        </Modal>
    );
};

export default FeelingSelectionModal;