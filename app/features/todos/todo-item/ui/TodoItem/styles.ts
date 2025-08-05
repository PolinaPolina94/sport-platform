import { StyleSheet } from "react-native";
import { COLORS } from "@/app/constants/colors";

export const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 8,
    backgroundColor: COLORS.SECONDARY_BACKGROUND,
    marginBottom: 15,
    borderStyle: "solid",
    borderRadius: 10,
  },
  title: {
    width: "75%",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    fontSize: 24,
  },
  todoTitleText: {
    fontSize: 18,
    fontWeight: "bold",
    textShadowColor: "rgb(234,221,214)",
    textShadowOffset: { width: 2, height: 1 },
    textShadowRadius: 0.2,
    color: COLORS.PRIMARY_TEXT,
  },
  todoText: {
    color: COLORS.PRIMARY_TEXT,
  },
  controls: {
    flexDirection: "row",
    gap: 5,
    position: "absolute",
    alignSelf: "center",
    top: "60%",
    right: "3%",
  },
});
