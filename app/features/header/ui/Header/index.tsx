import { View } from "react-native";
import StyledText from "@/app/components/StyledText/StyledText";
import { COLORS } from "@/app/constants/colors";
import { currentDate } from "@/app/utils/get-current-date";
import { styles } from "./styles";
import { Todo } from "@/app/utils/mocks";
import { FC } from "react";

interface Props {
  todos: Todo[];
}

const Header: FC<Props> = ({ todos }) => {
  const completedTodos = todos.filter((todo) => todo.isDone);

  return (
    <View style={styles.header}>
      <View style={styles.top}>
        <StyledText variant="title" style={{ color: COLORS.PRIMARY_TEXT }}>
          Things for doing
        </StyledText>
        <StyledText variant="subtitle" style={{ color: COLORS.PRIMARY_TEXT }}>
          {currentDate}
        </StyledText>
      </View>

      <View style={styles.completed}>
        <StyledText style={{ color: COLORS.PRIMARY_TEXT }}>
          Completed {`${completedTodos.length}/${todos.length}`}
        </StyledText>
      </View>
    </View>
  );
};

export default Header;
