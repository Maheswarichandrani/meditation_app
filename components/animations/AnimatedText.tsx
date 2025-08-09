import React from "react";
import * as Animatable from "react-native-animatable";
import {BaseTextProps} from "@/types/type";

// Register neon glow animation
Animatable.registerAnimation("neonGlow", {
    0: { opacity: 0.8 },
    0.5: { opacity: 1 },
    1: { opacity: 0.8 },
});

// Register breathing animation
Animatable.registerAnimation("breathingText", {
    0: { fontSize: 16, opacity: 0.8 },
    0.5: { fontSize: 17, opacity: 1 },
    1: { fontSize: 16, opacity: 0.8 },
});

export const NeonGlowText: React.FC<BaseTextProps> = ({
                                                          children,
                                                          style,
                                                          className,
                                                      }) => (
    <Animatable.Text
        animation="neonGlow"
        iterationCount="infinite"
        duration={2000}
        style={[
            {
                textShadowColor: "#00FFFF",
                textShadowRadius: 10,
                color: "#00FFFF",
                textShadowOffset: { width: 0, height: 0 },
            },
            style,
        ]}
        className={className}
    >
        {children}
    </Animatable.Text>
);

export const BreathingText: React.FC<BaseTextProps> = ({
                                                           children,
                                                           style,
                                                           className,
                                                       }) => (
    <Animatable.Text
        animation="breathingText"
        iterationCount="infinite"
        duration={4000}
        style={[
            {
                textShadowColor: "#96CEB4",
                textShadowRadius: 8,
            },
            style,
        ]}
        className={className}
    >
        {children}
    </Animatable.Text>
);
