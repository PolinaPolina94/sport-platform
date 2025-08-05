import { FlatList, View } from "react-native";
import TodoItem from "@/app/features/todos/todo-item/ui/TodoItem";
import { Todo } from "@/app/utils/mocks";
import { FC } from "react";

interface Props {
  todos: Todo[];
  deleteTodo: (id: number) => void;
  checkTodo: (id: number) => void;
  updateTodo: (id: number, title: string) => void;
}

const TodoList: FC<Props> = ({ todos, deleteTodo, checkTodo, updateTodo }) => {
  return (
    <View style={{ flex: 1, marginVertical: 25 }}>
      <FlatList
        data={todos}
        keyExtractor={(todo) => todo.id.toString()}
        renderItem={({ item }) => (
          <TodoItem
            id={item.id}
            title={item.title}
            isDone={item.isDone}
            deleteTodo={deleteTodo}
            checkTodo={checkTodo}
            updateTodo={updateTodo}
          />
        )}
      />
    </View>
  );
};

export default TodoList;
