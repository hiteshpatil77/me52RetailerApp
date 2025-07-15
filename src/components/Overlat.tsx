import React from "react";
import { View, StyleSheet } from "react-native";

interface OverlayProps {
    backgroundColor?: string,
    opacity?: number,
    children?: React.ReactNode,
    zIndex?: number
}

const Overlay = ({
  backgroundColor = "black",
  opacity = 0.5,
  children,
  zIndex = 1000,
}: OverlayProps) => {
  return (
    <View
      style={[
        StyleSheet.absoluteFillObject,
        {
          backgroundColor,
          opacity,
          zIndex,
        },
      ]}
    >
      {children}
    </View>
  );
};

export default Overlay;
