import { View } from "react-native";
import { FC } from "react";
import { styles } from "./styles";
import StyledModal from "@/app/components/StyledModal/StyledModal";
import StyledText from "@/app/components/StyledText/StyledText";
import StyledButton from "@/app/components/StyledButton/StyledButton";

interface Props {
  onClose: () => void;
  isOpen: boolean;
  title: string;
  onDelete: () => void;
}

const DeleteTodoModal: FC<Props> = ({ onClose, isOpen, title, onDelete }) => {
  const handleDelete = () => {
    onDelete();
  };

  return (
    <StyledModal isOpen={isOpen} onClose={onClose}>
      <View style={styles.modalContainer}>
        <StyledText variant="title">Delete todo?</StyledText>

        <StyledText variant="subtitle">Are you sure to delete "{title}" todo? </StyledText>

        <View style={styles.buttonsContainer}>
          <StyledButton style={styles.saveButton} label="Yes" handlePress={handleDelete} />
          <StyledButton style={styles.closeButton} label="No" handlePress={onClose} />
        </View>
      </View>
    </StyledModal>
  );
};

export default DeleteTodoModal;
