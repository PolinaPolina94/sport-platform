import { StyleSheet } from "react-native";
import { COLORS } from "@/app/constants/colors";

export const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    padding: 20,
    borderRadius: 10,
    width: "90%",
    backgroundColor: COLORS.SECONDARY_BACKGROUND,
  },
});
