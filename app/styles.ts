import { StyleSheet } from "react-native";
import { COLORS } from "@/app/constants/colors";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1,
    backgroundColor: COLORS.PRIMARY_BACKGROUND,
  },
  content: {
    paddingHorizontal: 16,
    flex: 1,
  },
});
