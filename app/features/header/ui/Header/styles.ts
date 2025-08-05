import { StyleSheet, Platform } from "react-native";
import { COLORS } from "@/app/constants/colors";

export const styles = StyleSheet.create({
  header: {
    marginTop: Platform.OS === "ios" ? 80 : 50,
    width: "100%",
    paddingVertical: 10,
    backgroundColor: COLORS.SECONDARY_BACKGROUND,
  },
  top: {
    display: "flex",
    alignItems: "center",
    paddingBottom: 10,
  },
  completed: {
    display: "flex",
    alignItems: "center",
  },
});
