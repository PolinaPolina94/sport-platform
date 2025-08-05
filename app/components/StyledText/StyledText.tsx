import { StyleSheet, Text, TextProps } from "react-native";
import { FC } from "react";
import { styles } from "./styles";

interface Props extends TextProps {
  variant?: "title" | "subtitle";
}

const StyledText: FC<Props> = ({ style, variant, ...props }) => {
  return <Text {...props} style={[styles.base, style, variant === "title" ? styles.title : styles.subtitle]} />;
};

export default StyledText;
