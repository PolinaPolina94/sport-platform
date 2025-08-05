import { View } from "react-native";
import Header from "@/app/features/header/ui/Header";
import { styles } from "./styles";
import TodosContent from "@/app/features/todos/todo-content/ui/TodosContent";
import { useState } from "react";
import { Todo, todos } from "@/app/utils/mocks";

export default function HomeScreen() {
  const [currentTodos, setCurrentTodos] = useState<Todo[]>(todos);

  return (
    <View style={styles.container}>
      <Header todos={currentTodos} />
      <View style={styles.content}>
        <TodosContent currentTodos={currentTodos} setCurrentTodos={setCurrentTodos} />
      </View>
    </View>
  );
}
