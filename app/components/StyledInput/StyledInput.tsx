import { View, TextInput, TextInputProps } from "react-native";
import { FC } from "react";
import { styles } from "./styles";
import ClearIcon from "@/app/components/StyledInput/ClearIcon";

interface Props extends TextInputProps {
  isError?: boolean;
}

const StyledInput: FC<Props> = ({ value, onChangeText, isError, ...props }) => {
  const handleClear = () => {
    onChangeText?.("");
  };

  return (
    <View>
      <TextInput
        multiline={false}
        autoFocus
        value={value}
        onChangeText={(text) => {
          onChangeText?.(text);
        }}
        style={[styles.input, isError ? styles.error : null]}
        placeholder="Enter your todo..."
        {...props}
      />

      <ClearIcon handleClear={handleClear} />
    </View>
  );
};

export default StyledInput;
