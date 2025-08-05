import { Modal, TouchableWithoutFeedback, View } from "react-native";
import { FC, ReactNode } from "react";
import { styles } from "./styles";

interface Props {
  onClose: () => void;
  isOpen: boolean;
  children: ReactNode;
}

const StyledModal: FC<Props> = ({ isOpen, onClose, children }) => {
  return (
    <Modal visible={isOpen} onRequestClose={onClose} animationType="fade" transparent>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalBackground}>
          <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
            <View style={styles.content}>{children}</View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default StyledModal;
