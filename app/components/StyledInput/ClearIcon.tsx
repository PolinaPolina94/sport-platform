import { styles } from "@/app/components/StyledInput/styles";
import Ionicons from "@expo/vector-icons/Ionicons";
import { COLORS } from "@/app/constants/colors";
import { TouchableOpacity } from "react-native";
import { FC } from "react";

interface Props {
  handleClear: () => void;
}

const ClearIcon: FC<Props> = ({ handleClear }) => {
  return (
    <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
      <Ionicons name="close-circle" size={20} color={COLORS.PRIMARY_BORDER_COLOR} />
    </TouchableOpacity>
  );
};

export default ClearIcon;
