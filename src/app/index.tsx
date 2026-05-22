import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import CreateTodo from '../../components/create-todo';
import ShowTodos from '../../components/show-todos';
import { getTodos, saveTodos } from '../../services/todo.service';
export interface DataProps {
  title: string,
  id: number | string
}
export default function Index() {
  const [text, setText] = useState('')
  const [todo, setTodo] = useState<DataProps[]>([])
  const [error, setError] = useState(false)
  const [editId, setEditId] = useState<string | number | null>(null)
  const [loading,setLoading]=useState(false)
  useEffect(() => {
    (async()=>{
const saved=await getTodos()
if (saved) setTodo(saved)
  setLoading(true)
    })()
  }, [])
  useEffect(() => {
   if (loading) saveTodos(todo)
  }, [todo,loading])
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
      <CreateTodo text={text} error={error} setText={setText} onSubmit={addTodoHandler} editId={editId}/>
      <View style={styles.content}>
        {todo.length !== 0 ? (
          todo.map((data: DataProps) => {
            return (
              <ShowTodos key={data.id} data={data} onDelete={deleteTodoHandler} onEdit={editTodoHandler}/>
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

  content: {
    marginTop: 10,
  },
 
  emptyState: {
    color: "#958d8d",
    textAlign: "center",
    fontSize: 18
  },
 

});
