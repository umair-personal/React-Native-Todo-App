import AsyncStorage from "@react-native-async-storage/async-storage";
import { DataProps } from "../types/todo.type";

const TODO_KEY="todos"
export const saveTodos=async(todos:DataProps[])=>{
    try {
        await AsyncStorage.setItem(TODO_KEY,JSON.stringify(todos))
    } catch (error) {
        console.log(error);
        
    }
    
}
export const getTodos=async()=>{
    try {
        const todos=await AsyncStorage.getItem(TODO_KEY)
        if (todos) {
           return JSON.parse(todos)
        }
        return []
    } catch (error) {
        
        console.log(error);
    }
}