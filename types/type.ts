import React from "react";
import { ImageSourcePropType } from "react-native";

export interface ButterflyProps {
    id: number;
    startX: number;
    startY: number;
    onAnimationEnd: (id: number) => void;
}

export interface TabIconProps {
    focused: boolean;
    icon: any;
    title: string;
    onPress?: () => void;
}

export interface BaseTextProps {
    children: React.ReactNode;
    style?: any;
    className?: string;
}

export interface FeelingOption {
    id: string;
    emoji: string;
    label: string;
}

export interface MeditationRecommendation {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    duration: string;
    type: string;
    isLocked: boolean;
    feelingId: string;
    imageUrl: string;
    audioUrl: string; // Added audio file URL
    artist?: string; // Added artist/instructor name
    category?: string; // Added category for better organization
}

export interface FeelingCardProps {
    selectedFeeling: FeelingOption | null;
    onPress: () => void;
}

export interface RecommendationCardProps {
    title: string;
    subtitle: string;
    description: string;
    duration: string;
    type: string;
    isLocked?: boolean;
    imageUrl?: string;
    onPress: () => void;
    animationDelay?: number;
}

export interface FeelingSelectionModalProps {
    visible: boolean;
    selectedFeeling: FeelingOption | null;
    onClose: () => void;
    onFeelingSelect: (feeling: FeelingOption) => void;
    onClear: () => void;
}

export interface MeditationCard {
    id: string;
    title: string;
    subtitle: string;
    image: ImageSourcePropType;
    duration?: string;
    category?: string;
    participants?: string;
    author?: string; // New field for author information
}

export interface HorizontalMeditationCardsProps {
    title: string;
    cards: MeditationCard[];
    onCardPress?: (card: MeditationCard) => void;
}