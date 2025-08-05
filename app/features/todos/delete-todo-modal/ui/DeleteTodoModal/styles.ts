import { StyleSheet } from "react-native";
import { COLORS } from "@/app/constants/colors";

export const styles = StyleSheet.create({
  modalContainer: {
    gap: 20,
  },
  inputContainer: {
    height: 60,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 20,
  },
  closeButton: {
    borderWidth: 1,
    borderColor: COLORS.DELETE_COLOR,
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  saveButton: {
    borderWidth: 1,
    borderColor: COLORS.SUCCESS,
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
});
