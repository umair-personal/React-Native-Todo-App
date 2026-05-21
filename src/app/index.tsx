import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
interface DataProps {
  title: string,
  id: number | string
}
export default function Index() {
  const [text, setText] = useState('')
  const [todo, setTodo] = useState<DataProps[]>([])
  const [error, setError] = useState(false)
  const [editId, setEditId] = useState<string | number | null>(null)
  useEffect(() => {
    loadTodos()
  }, [])
  const loadTodos = async () => {
    try {
      const storedTodos = await AsyncStorage.getItem("todos")
      if (storedTodos !== null) {
        setTodo(JSON.parse(storedTodos))

      }
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    saveTodos()
  }, [todo])
  const saveTodos = async () => {
    try {
      await AsyncStorage.setItem("todos", JSON.stringify(todo))
    } catch (error) {

      console.log(error);
    }
  }
  const addTodoHandler = () => {
    if (!text.trim()) {
      setError(true)
      return
    }
    if (editId) {
      setTodo((prev) => prev.map((item) => item.id === editId ? { ...item, title: text } : item))
      setEditId(null)
      setText("")
      return
    }
    setTodo((prev: DataProps[]) => [...prev, { title: text, id: Math.random().toString() }])
    setText("")
    setError(false)
  }
  const editTodoHandler = (item: DataProps) => {
    setText(item.title)
    setEditId(item.id)
  }
  const deleteTodoHandler = (id: number | string) => {
    setTodo((prev: any) => prev.filter((val: any) => val.id !== id))
  }
  return (
    <View style={styles.container}>
      <Text style={styles.headingText}>Todo App</Text>
      <View style={styles.todoContainer}>
        <TextInput autoCapitalize="none"
          numberOfLines={1} placeholderTextColor={error ? 'red' : '#aca6a6'} placeholder={error ? "please enter at last one charactor!" : "Enter todo ...."} style={[styles.todoInput, error && styles.errorMsg]} onChangeText={setText} value={text} />
        <Pressable style={styles.todoBtn} onPress={addTodoHandler}>
          <Text style={styles.todoText}>Add</Text>
        </Pressable>
      </View>
      <View style={styles.content}>
        {todo.length !== 0 ? (
          todo.map((data: DataProps) => {
            return (
              <View key={data.id} style={styles.wrapper}>
                <Text style={styles.wrapperText}>{data.title}</Text>
                <View style={styles.actionContainer}>
                  <TouchableOpacity onPress={() => deleteTodoHandler(data.id as string)}>
                    <MaterialIcons name="delete-outline" size={30} color="rgb(204, 75, 75)" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => editTodoHandler(data)}>
                    <MaterialIcons name="edit" size={24} color="white" />
                  </TouchableOpacity>
                </View>
              </View>
            )
          })
        ) : (
          <Text style={styles.emptyState}>No Records!</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  headingText: {
    fontSize: 18,
    fontWeight: 500,
    textAlign: "center"
  },
  todoContainer: {
    marginTop: 14,
    flexDirection: "row",
    gap: 8
  },
  todoInput: {
    borderColor: "#948d8d",
    borderWidth: 1,
    paddingVertical: 4,
    paddingHorizontal: 8,
    flex: 1,
    borderRadius: 8
  },
  todoBtn: {
    backgroundColor: "#000",
    paddingBlock: 10,
    paddingInline: 20,
    borderRadius: 8
  },
  todoText: {
    color: "#fff"
  },
  content: {
    marginTop: 10,
  },
  wrapper: {
    backgroundColor: "gray",
    borderRadius: 4,
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginTop: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  wrapperText: {
    fontSize: 16,
    fontWeight: 400,
    color: "#fff",
    maxWidth: "80%"
  },
  errorMsg: {
    borderColor: "red",
  },
  emptyState: {
    color: "#958d8d",
    textAlign: "center",
    fontSize: 18
  },
  actionContainer: {
    flexDirection: "row",
    gap: 8
  }

});
