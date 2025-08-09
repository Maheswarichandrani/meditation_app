import React, { memo, useCallback, useMemo } from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    Dimensions,
    ScrollView,
} from 'react-native';
import { MeditationCard } from "@/types/type";
import { HorizontalMeditationCardsProps } from "@/types/type";

const { width: screenWidth } = Dimensions.get('window');

// Card dimensions
const CARD_WIDTH = screenWidth * 0.75;
const CARD_HEIGHT = 200;
const CARD_SPACING = 16;

// Memoized card component
const MeditationCardItem = memo<{
    item: MeditationCard;
    onPress?: (card: MeditationCard) => void;
    isLast?: boolean;
}>(({ item, onPress, isLast }) => {
    const handlePress = useCallback(() => {
        onPress?.(item);
    }, [item, onPress]);

    return (
        <View style={{ marginRight: isLast ? 0 : CARD_SPACING }}>
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={handlePress}
                style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
            >
                <View className="relative flex-1 rounded-2xl overflow-hidden bg-white/5 shadow-lg">
                    {/* Background Image */}
                    <Image
                        source={item.image}
                        className="absolute inset-0 w-full h-full"
                        resizeMode="cover"
                    />

                    {/* Gradient Overlay */}
                    <View className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/70" />

                    {/* Content Overlay with padding */}
                    <View className="absolute inset-0 p-5 justify-between">
                        {/* Top Section - Participants */}
                        <View className="flex-row justify-end">
                            {item.participants && (
                                <View className="flex-row items-center bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full">
                                    <View className="w-2 h-2 bg-white rounded-full mr-2" />
                                    <Text className="text-white text-sm font-quicksand-bold">
                                        {item.participants}
                                    </Text>
                                </View>
                            )}
                        </View>

                        {/* Bottom Section - Title, Subtitle, Author */}
                        <View className="px-4"> {/* Extra padding to text area */}
                            <Text className="text-white text-xl font-quicksand-bold mb-1" numberOfLines={1}>
                                {item.title}
                            </Text>

                            <Text className="text-gray-200 text-base font-quicksand mb-1" numberOfLines={1}>
                                {item.subtitle}
                            </Text>

                            {item.author && (
                                <Text className="text-white/70 text-sm font-quicksand-semibold mb-3">
                                    {item.author}
                                </Text>
                            )}
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        </View>
    );
});

MeditationCardItem.displayName = 'MeditationCardItem';

const HorizontalMeditationCards: React.FC<HorizontalMeditationCardsProps> = ({
                                                                                 title,
                                                                                 cards,
                                                                                 onCardPress,
                                                                             }) => {
    const renderCard = useCallback(
        ({ item }: { item: MeditationCard }) => (
            <MeditationCardItem item={item} onPress={onCardPress} />
        ),
        [onCardPress]
    );

    const keyExtractor = useCallback(
        (item: MeditationCard) => item.id,
        []
    );

    const memoizedCards = useMemo(() => cards, [cards]);

    if (!cards || cards.length === 0) return null;

    return (
        <View className="mb-8">
            {/* Section Title */}
            <View className="px-6 mb-4">
                <Text numberOfLines={1} className="text-white text-xl font-quicksand-bold">
                    {title}
                </Text>
            </View>

            {/* Horizontal Scrolling Cards */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                    paddingLeft: 24,
                    paddingRight: 24,
                }}
                snapToInterval={CARD_WIDTH + CARD_SPACING}
                snapToAlignment="start"
                decelerationRate={0.992}
                scrollEventThrottle={1}
                removeClippedSubviews={false}
                directionalLockEnabled={true}
                bounces={true}
                bouncesZoom={false}
                alwaysBounceHorizontal={false}
                pagingEnabled={false}
            >
                {memoizedCards.map((card, index) => (
                    <MeditationCardItem
                        key={card.id}
                        item={card}
                        onPress={onCardPress}
                        isLast={index === memoizedCards.length - 1}
                    />
                ))}
            </ScrollView>
        </View>
    );
};

export default memo(HorizontalMeditationCards);
