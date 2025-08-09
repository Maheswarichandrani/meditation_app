import React from 'react';
import { Text, View, TouchableOpacity } from "react-native";
import {FeelingCardProps} from "@/types/type";

const FeelingCard: React.FC<FeelingCardProps> = ({ selectedFeeling, onPress }) => {
    return (
        <TouchableOpacity
            className="bg-dark-100/80 backdrop-blur-lg rounded-2xl p-4 mb-6 border border-light-200/20"
            activeOpacity={0.8}
            onPress={onPress}
            style={{
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 8,
            }}
        >
            <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                    <View className="w-16 h-16 bg-accent/20 rounded-full items-center justify-center mr-4">
                        <Text className="text-2xl">
                            {selectedFeeling ? selectedFeeling.emoji : '😊'}
                        </Text>
                    </View>
                    <View>
                        <Text className="text-white text-lg font-quicksand-bold">
                            {selectedFeeling
                                ? `Feeling ${selectedFeeling.label}`
                                : 'How are you feeling?'
                            }
                        </Text>
                        {selectedFeeling && (
                            <Text className="text-gray-100 font-quicksand text-sm mt-1">
                                Tap to change your mood
                            </Text>
                        )}
                    </View>
                </View>
                <View className="w-6 h-6 items-center justify-center">
                    <Text className="text-light-200 text-2xl">›</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

export default FeelingCard;