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
          opacity,
          zIndex,
          flex: 1, justifyContent: "center", backgroundColor: "rgba(0,0,0,0.4)", padding: 20
        },
      ]}
    >
      {children}
    </View>
  );
};

export default Overlay;
