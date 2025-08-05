import { TouchableOpacity, TouchableOpacityProps, View } from "react-native";
import StyledText from "@/app/components/StyledText/StyledText";
import { FC } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { COLORS } from "@/app/constants/colors";

interface Props extends TouchableOpacityProps {
  label?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  variant?: "primary" | "delete" | "add";
  handlePress?: () => void;
  isError?: boolean;
}

const StyledButton: FC<Props> = ({ label, icon, variant, handlePress, isError, ...props }) => {
  return (
    <TouchableOpacity {...props} onPress={handlePress} disabled={isError}>
      {label && <StyledText> {label} </StyledText>}
      {icon && <Ionicons name={icon} size={26} color={variant === "delete" ? COLORS.DELETE_COLOR : "#bae096"} />}
      {variant === "add" && (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 5, opacity: isError ? 0.5 : 1 }}>
          <Ionicons name={"add"} size={26} color={"#bae096"} />
          <StyledText style={{ color: "#bae096" }}>ADD NEW TODO </StyledText>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default StyledButton;
