import { TouchableOpacity, TouchableOpacityProps } from "react-native";
import { FC } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { COLORS } from "@/app/constants/colors";

interface Props {
  checked?: boolean;
  onChange?: () => void;
}

const StyledCheckbox: FC<Props> = ({ checked, onChange }) => {
  return (
    <TouchableOpacity onPress={onChange}>
      <Ionicons
        name={checked ? "checkmark-circle" : "ellipse-outline"}
        size={24}
        color={checked ? COLORS.SUCCESS : COLORS.PRIMARY_BORDER_COLOR}
      />
    </TouchableOpacity>
  );
};

export default StyledCheckbox;
