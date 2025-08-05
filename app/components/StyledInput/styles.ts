import { StyleSheet } from "react-native";
import { COLORS } from "@/app/constants/colors";

export const styles = StyleSheet.create({
  input: {
    position: "relative",
    borderStyle: "solid",
    borderWidth: 1,
    borderRadius: 10,
    borderColor: COLORS.SUCCESS,
    backgroundColor: COLORS.SECONDARY_BACKGROUND,
    paddingLeft: 20,
    paddingRight: 50,
    paddingVertical: 15,
    marginBottom: 20,
  },
  clearButton: {
    position: "absolute",
    right: 15,
    top: 15,
  },
  error: {
    borderColor: COLORS.DELETE_COLOR,
  },
});
