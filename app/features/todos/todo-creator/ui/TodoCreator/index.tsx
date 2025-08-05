import { View } from "react-native";
import StyledButton from "@/app/components/StyledButton/StyledButton";
import { FC, useEffect, useState } from "react";
import StyledInput from "@/app/components/StyledInput/StyledInput";

interface Props {
  onAdd?: (title: string) => void;
}

const TodoCreator: FC<Props> = ({ onAdd }) => {
  const [text, setText] = useState("");
  const [isError, setIsError] = useState(false);

  const onPressAdd = () => {
    onAdd?.(text);
    setText("");
  };

  useEffect(() => {
    if (!text) {
      setIsError(true);
    } else {
      setIsError(false);
    }
  }, [text]);

  return (
    <View>
      <StyledInput value={text} onChangeText={setText} isError={isError} />
      <StyledButton variant={"add"} handlePress={onPressAdd} isError={isError} />
    </View>
  );
};

export default TodoCreator;
