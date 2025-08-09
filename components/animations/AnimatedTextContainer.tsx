import React from "react";
import { View, ViewStyle } from "react-native";

interface ContainerProps {
    style?: ViewStyle | ViewStyle[];
    className?: string;
    children: React.ReactNode;
}

export const AnimatedTextContainer: React.FC<ContainerProps> = ({
                                                                    children,
                                                                    style,
                                                                    className,
                                                                }) => (
    <View
        style={[
            {
                alignItems: "center",
                justifyContent: "center",
                padding: 16,
            },
            style,
        ]}
        className={className}
    >
        {children}
    </View>
);
