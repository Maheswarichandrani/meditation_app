import { FeelingOption } from "@/types/type";
import { MeditationRecommendation } from "@/types/type";
import { MeditationCard } from "@/types/type";
import {memo} from "react";

// meditationData.ts
export const feelingOptions: FeelingOption[] = [
    { id: 'calm', emoji: '😌', label: 'Calm' },
    { id: 'sad', emoji: '😢', label: 'Sad' },
    { id: 'tired', emoji: '😴', label: 'Tired' },
    { id: 'anxious', emoji: '😰', label: 'Anxious' },
    { id: 'panicked', emoji: '😱', label: 'Panicked' },
    { id: 'unsure', emoji: '😐', label: 'Unsure' },
];

export const meditationRecommendations: MeditationRecommendation[] = [
    // Calm recommendations
    {
        id: 'calm-1',
        title: 'Deep Peace Meditation',
        subtitle: 'Ocean Waves',
        description: 'Immerse yourself in tranquil ocean sounds that enhance your natural calm state.',
        duration: '15 min',
        type: 'Ambient',
        isLocked: false,
        feelingId: 'calm',
        imageUrl: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://www.soundjay.com/misc/sounds/ocean-wave-1.mp3', // Replace with your audio URL
        artist: 'Nature Sounds',
        category: 'Relaxation'
    },
    {
        id: 'calm-2',
        title: 'Mindful Awareness',
        subtitle: 'Present Moment',
        description: 'Gently maintain your peaceful state with mindful breathing exercises.',
        duration: '10 min',
        type: 'Guided',
        isLocked: false,
        feelingId: 'calm',
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/mindful-breathing.mp3', // Replace with your audio URL
        artist: 'Sarah Chen',
        category: 'Mindfulness'
    },
    {
        id: 'calm-3',
        title: 'Gratitude Flow',
        subtitle: 'Heart Opening',
        description: 'Cultivate appreciation and expand your sense of contentment.',
        duration: '8 min',
        type: 'Affirmation',
        isLocked: true,
        feelingId: 'calm',
        imageUrl: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/gratitude-flow.mp3', // Replace with your audio URL
        artist: 'Michael Torres',
        category: 'Gratitude'
    },

    // Sad recommendations
    {
        id: 'sad-1',
        title: 'Gentle Healing Light',
        subtitle: 'Emotional Comfort',
        description: 'Wrap yourself in warm, healing energy to soothe emotional pain.',
        duration: '12 min',
        type: 'Guided',
        isLocked: false,
        feelingId: 'sad',
        imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/healing-light.mp3', // Replace with your audio URL
        artist: 'Emma Johnson',
        category: 'Healing'
    },
    {
        id: 'sad-2',
        title: 'Self-Compassion Practice',
        subtitle: 'Loving Kindness',
        description: 'Learn to treat yourself with the same kindness you show others.',
        duration: '18 min',
        type: 'Affirmation',
        isLocked: false,
        feelingId: 'sad',
        imageUrl: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/self-compassion.mp3', // Replace with your audio URL
        artist: 'Dr. Lisa Martinez',
        category: 'Self-Love'
    },
    {
        id: 'sad-3',
        title: 'Emotional Release Breathwork',
        subtitle: 'Letting Go',
        description: 'Use conscious breathing to process and release heavy emotions.',
        duration: '20 min',
        type: 'Breathwork',
        isLocked: true,
        feelingId: 'sad',
        imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/emotional-release.mp3', // Replace with your audio URL
        artist: 'David Wilson',
        category: 'Emotional Healing'
    },

    // Tired recommendations
    {
        id: 'tired-1',
        title: 'Power Nap Meditation',
        subtitle: 'Quick Recharge',
        description: 'Restore your energy with a guided 20-minute restorative practice.',
        duration: '20 min',
        type: 'Sleep',
        isLocked: false,
        feelingId: 'tired',
        imageUrl: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/power-nap.mp3', // Replace with your audio URL
        artist: 'Sleep Stories',
        category: 'Rest'
    },
    {
        id: 'tired-2',
        title: 'Energy Renewal',
        subtitle: 'Gentle Awakening',
        description: 'Awaken your natural vitality through mindful movement and breath.',
        duration: '15 min',
        type: 'Breathwork',
        isLocked: false,
        feelingId: 'tired',
        imageUrl: 'https://images.unsplash.com/photo-1506629905853-6d0d064c1b28?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/energy-renewal.mp3', // Replace with your audio URL
        artist: 'Anna Kumar',
        category: 'Energy'
    },
    {
        id: 'tired-3',
        title: 'Deep Sleep Preparation',
        subtitle: 'Night Recovery',
        description: 'Prepare your body and mind for deeply restorative sleep.',
        duration: '25 min',
        type: 'Sleep',
        isLocked: true,
        feelingId: 'tired',
        imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/deep-sleep.mp3', // Replace with your audio URL
        artist: 'Sleep Guide',
        category: 'Sleep'
    },

    // Anxious recommendations
    {
        id: 'anxious-1',
        title: '4-7-8 Breathing Technique',
        subtitle: 'Instant Calm',
        description: 'Master this powerful breathing pattern to quickly reduce anxiety.',
        duration: '8 min',
        type: 'Breathwork',
        isLocked: false,
        feelingId: 'anxious',
        imageUrl: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/breathing-technique.mp3', // Replace with your audio URL
        artist: 'Breathwork Master',
        category: 'Anxiety Relief'
    },
    {
        id: 'anxious-2',
        title: 'Grounding in the Present',
        subtitle: '5-4-3-2-1 Technique',
        description: 'Use your senses to anchor yourself in the here and now.',
        duration: '10 min',
        type: 'Guided',
        isLocked: false,
        feelingId: 'anxious',
        imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/grounding.mp3', // Replace with your audio URL
        artist: 'Mindfulness Coach',
        category: 'Grounding'
    },
    {
        id: 'anxious-3',
        title: 'EMDR for Anxiety Relief',
        subtitle: 'Bilateral Processing',
        description: 'Process anxious thoughts with gentle bilateral stimulation.',
        duration: '15 min',
        type: 'EMDR',
        isLocked: true,
        feelingId: 'anxious',
        imageUrl: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/emdr-anxiety.mp3', // Replace with your audio URL
        artist: 'EMDR Therapist',
        category: 'Therapy'
    },

    // Panicked recommendations
    {
        id: 'panicked-1',
        title: 'Emergency Calm',
        subtitle: 'Panic Attack Relief',
        description: 'Immediate support to help you through intense panic moments.',
        duration: '5 min',
        type: 'Breathwork',
        isLocked: false,
        feelingId: 'panicked',
        imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/emergency-calm.mp3', // Replace with your audio URL
        artist: 'Crisis Support',
        category: 'Emergency'
    },
    {
        id: 'panicked-2',
        title: 'Safe Space Visualization',
        subtitle: 'Inner Sanctuary',
        description: 'Create a mental refuge where you can find immediate peace and safety.',
        duration: '12 min',
        type: 'Guided',
        isLocked: false,
        feelingId: 'panicked',
        imageUrl: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/safe-space.mp3', // Replace with your audio URL
        artist: 'Sanctuary Guide',
        category: 'Visualization'
    },
    {
        id: 'panicked-3',
        title: 'Rapid Reset Protocol',
        subtitle: 'Nervous System Reset',
        description: 'Quickly regulate your nervous system and restore balance.',
        duration: '7 min',
        type: 'Breathwork',
        isLocked: true,
        feelingId: 'panicked',
        imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/rapid-reset.mp3', // Replace with your audio URL
        artist: 'Nervous System Specialist',
        category: 'Reset'
    },

    // Unsure recommendations
    {
        id: 'unsure-1',
        title: 'Inner Wisdom Meditation',
        subtitle: 'Clarity & Insight',
        description: 'Connect with your intuition to find guidance from within.',
        duration: '16 min',
        type: 'Guided',
        isLocked: false,
        feelingId: 'unsure',
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/inner-wisdom.mp3', // Replace with your audio URL
        artist: 'Wisdom Teacher',
        category: 'Intuition'
    },
    {
        id: 'unsure-2',
        title: 'Decision Making Clarity',
        subtitle: 'Mind Clearing',
        description: 'Clear mental fog and find confidence in your choices.',
        duration: '14 min',
        type: 'Affirmation',
        isLocked: false,
        feelingId: 'unsure',
        imageUrl: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/decision-clarity.mp3', // Replace with your audio URL
        artist: 'Clarity Coach',
        category: 'Decision Making'
    },
    {
        id: 'unsure-3',
        title: 'Open Monitoring Practice',
        subtitle: 'Spacious Awareness',
        description: 'Expand your perspective and embrace uncertainty with grace.',
        duration: '18 min',
        type: 'Ambient',
        isLocked: true,
        feelingId: 'unsure',
        imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop&crop=center',
        audioUrl: 'https://sample-audio-files.com/meditation/open-monitoring.mp3', // Replace with your audio URL
        artist: 'Awareness Guide',
        category: 'Awareness'
    },
];

export const sampleMeditationCards: MeditationCard[] = [
    {
        id: '1',
        title: 'Falling Back to Sleep With Rain',
        subtitle: 'Soundscape Meditation',
        image: { uri: 'https://example.com/rain-meditation.jpg' },
        participants: '133.3K',
        category: 'Sleep',
        duration: '45 min',
    },
    {
        id: '2',
        title: 'Daily Jay',
        subtitle: 'A daily piece of wisdom',
        image: { uri: 'https://example.com/daily-jay.jpg' },
        participants: '212.5K',
        category: 'Daily',
        duration: '10 min',
    },
    {
        id: '3',
        title: 'Morning Calm',
        subtitle: 'Original, inspiring meditation',
        image: { uri: 'https://example.com/morning-calm.jpg' },
        category: 'Morning',
        duration: '15 min',
    },
    // Add more cards as needed
];

export const todaysDailiesCards: MeditationCard[] = [
    {
        id: '1',
        title: 'Daily Calm',
        subtitle: 'An original, inspiring meditation every day.',
        image: { uri: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop' }, // Beach sunset with person
        participants: '452.5K',
        category: 'Daily',
        duration: '10 min',
        author: 'Aug 6 • Shedding',
    },
    {
        id: '2',
        title: 'Falling Back to Sleep With Rain',
        subtitle: 'Soundscape Meditation • Dream',
        image: { uri: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=400&h=300&fit=crop' }, // Rain/nature scene
        participants: '133.3K',
        category: 'Sleep',
        duration: '45 min',
    },
    {
        id: '3',
        title: 'Daily Jay',
        subtitle: 'A daily piece of wisdom',
        image: { uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop' }, // Man portrait
        participants: '212.5K',
        category: 'Daily',
        duration: '8 min',
        author: 'Aug 6 • Losing Interest',
    },
    {
        id: '4',
        title: 'Wonder',
        subtitle: 'Mindful stories for curious minds',
        image: { uri: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop' },
        participants: '89.2K',
        category: 'Stories',
        duration: '12 min',
    },
];

export const recommendedCards: MeditationCard[] = [
    {
        id: '5',
        title: 'Ocean Waves',
        subtitle: 'Natural soundscape for deep relaxation',
        image: { uri: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=300&fit=crop' },
        participants: '298.1K',
        category: 'Nature',
        duration: '30 min',
    },
    {
        id: '6',
        title: 'Mountain Peace',
        subtitle: 'Find tranquility in nature sounds',
        image: { uri: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop' },
        participants: '156.7K',
        category: 'Nature',
        duration: '25 min',
    },
    {
        id: '7',
        title: 'Evening Wind Down',
        subtitle: 'Gentle meditation for better sleep',
        image: { uri: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=400&h=300&fit=crop' },
        participants: '342.9K',
        category: 'Sleep',
        duration: '20 min',
    },
];


