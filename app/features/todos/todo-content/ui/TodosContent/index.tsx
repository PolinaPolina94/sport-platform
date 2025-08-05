import TodoCreator from "@/app/features/todos/todo-creator/ui/TodoCreator";
import TodoList from "@/app/features/todos/todo-list/ui/TodoList";
import { View } from "react-native";
import { FC } from "react";
import { Todo } from "@/app/utils/mocks";
import { styles } from "./styles";

interface Props {
  setCurrentTodos: (todos: Todo[]) => void;
  currentTodos: Todo[];
}

const TodosContent: FC<Props> = ({ currentTodos, setCurrentTodos }) => {
  const addTodo = (title: string) => {
    if (!title) return;
    setCurrentTodos([{ id: currentTodos.length + 1, title, isDone: false }, ...currentTodos]);
  };

  const deleteTodo = (id: number) => {
    setCurrentTodos(currentTodos.filter((todo) => todo.id !== id));
  };

  const checkTodo = (id: number) => {
    setCurrentTodos(currentTodos.map((todo) => (todo.id === id ? { ...todo, isDone: !todo.isDone } : todo)));
  };

  const updateTodo = (id: number, title: string) => {
    setCurrentTodos(currentTodos.map((todo) => (todo.id === id ? { ...todo, title } : todo)));
  };

  return (
    <View style={styles.container}>
      <TodoCreator onAdd={addTodo} />
      <TodoList todos={currentTodos} deleteTodo={deleteTodo} checkTodo={checkTodo} updateTodo={updateTodo} />
    </View>
  );
};

export default TodosContent;
