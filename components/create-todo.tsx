import React from 'react'
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'

interface TodoFormProps{
    text:string
    setText:(text:string)=>void
    error:boolean
    onSubmit:()=>void
    editId:number | string | null
}
const CreateTodo = ({ text,setText,error,onSubmit,editId }: TodoFormProps) => {

    
    return (
        <View style={styles.todoContainer}>
            <TextInput autoCapitalize="none"
                numberOfLines={1} placeholderTextColor={error ? 'red' : '#aca6a6'} placeholder={error ? "please enter at last one charactor!" : "Enter todo ...."} style={[styles.todoInput, error && styles.errorMsg]} onChangeText={setText} value={text} />
            <Pressable style={styles.todoBtn} onPress={onSubmit}>
                <Text style={styles.todoText}>Add</Text>
            </Pressable>
        </View>
    )
}

export default CreateTodo

const styles = StyleSheet.create({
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
    errorMsg: {
        borderColor: "red",
    },
})