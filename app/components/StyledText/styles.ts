import { StyleSheet } from "react-native";
import { COLORS } from "@/app/constants/colors";

export const styles = StyleSheet.create({
  base: {
    color: COLORS.PRIMARY_TEXT,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FF2D7F",
    textAlign: "center",
    textShadowColor: "rgba(187,25,105,0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    paddingVertical: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "semibold",
    color: "#d96f9a",
  },
});
