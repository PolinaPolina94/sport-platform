import React, { FC, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import { styles } from "./styles";
import StyledText from "@/app/components/StyledText/StyledText";
import StyledButton from "@/app/components/StyledButton/StyledButton";
import StyledCheckbox from "@/app/components/StyledCheckbox/StyledCheckbox";
import EditTodoModal from "@/app/features/todos/edit-todo-modal/ui/EditTodoModal";
import DeleteTodoModal from "@/app/features/todos/delete-todo-modal/ui/DeleteTodoModal";

interface Props {
  title: string;
  isDone: boolean;
  deleteTodo: (id: number) => void;
  checkTodo: (id: number) => void;
  updateTodo: (id: number, title: string) => void;
  id: number;
}

const TodoItem: FC<Props> = ({ title, isDone, id, deleteTodo, checkTodo, updateTodo }) => {
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  const handleCheck = () => checkTodo(id);

  const handleDelete = () => deleteTodo(id);

  const handleOpenEditModal = () => setOpenEditModal(true);

  const handleCloseEditModal = () => setOpenEditModal(false);

  const handleOpenDeleteModal = () => setOpenDeleteModal(true);

  const handleCloseDeleteModal = () => setOpenDeleteModal(false);

  return (
    <View style={styles.container}>
      <View style={styles.title}>
        <TouchableOpacity onPress={handleCheck} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <StyledCheckbox checked={isDone} onChange={handleCheck} />

          <StyledText
            style={[
              styles.todoTitleText,
              isDone && {
                textDecorationLine: "line-through",
                opacity: 0.5,
              },
            ]}>
            {title}
          </StyledText>
        </TouchableOpacity>
      </View>

      <View style={styles.controls}>
        <StyledButton icon="pencil-outline" handlePress={handleOpenEditModal} />

        <EditTodoModal
          id={id}
          onClose={handleCloseEditModal}
          title={title}
          isOpen={openEditModal}
          onUpdate={updateTodo}
        />

        <StyledButton icon="trash-bin-outline" variant="delete" handlePress={handleOpenDeleteModal} />

        <DeleteTodoModal
          onDelete={handleDelete}
          onClose={handleCloseDeleteModal}
          title={title}
          isOpen={openDeleteModal}
        />
      </View>
    </View>
  );
};

export default TodoItem;
