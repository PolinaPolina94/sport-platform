import { View } from "react-native";
import { FC, useEffect, useState } from "react";
import { styles } from "./styles";
import StyledModal from "@/app/components/StyledModal/StyledModal";
import StyledText from "@/app/components/StyledText/StyledText";
import StyledInput from "@/app/components/StyledInput/StyledInput";
import StyledButton from "@/app/components/StyledButton/StyledButton";

interface Props {
  onClose: () => void;
  isOpen: boolean;
  onUpdate: (id: number, title: string) => void;
  title: string;
  id: number;
}

const EditTodoModal: FC<Props> = ({ id, isOpen, onClose, onUpdate, title }) => {
  const [updatedTitle, setUpdateTitle] = useState(title);

  const handleUpdate = () => {
    onUpdate(id, updatedTitle);
    onClose();
  };

  useEffect(() => {
    setUpdateTitle(title);
  }, [isOpen]);

  return (
    <StyledModal isOpen={isOpen} onClose={onClose}>
      <View style={styles.modalContainer}>
        <StyledText variant="title">Edit Todo</StyledText>
        <View>
          <StyledInput value={updatedTitle} onChangeText={setUpdateTitle} />
        </View>
        <View style={styles.buttonsContainer}>
          <StyledButton style={styles.saveButton} label="Save" handlePress={handleUpdate} />
          <StyledButton style={styles.closeButton} label="Close" handlePress={onClose} />
        </View>
      </View>
    </StyledModal>
  );
};

export default EditTodoModal;
