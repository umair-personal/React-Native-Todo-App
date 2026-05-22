import MaterialIcons from '@react-native-vector-icons/material-icons'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { DataProps } from '../types/todo.type'
interface ShowTodosProps{
    data:DataProps
    onDelete:(id:string|number)=>void
    onEdit:(data:DataProps)=>void

}
const ShowTodos = ({data,onDelete,onEdit}:ShowTodosProps) => {
  return (
    <View key={data.id} style={styles.wrapper}>
                <Text style={styles.wrapperText}>{data.title}</Text>
                <View style={styles.actionContainer}>
                  <TouchableOpacity onPress={() => onDelete(data.id as string)}>
                    <MaterialIcons name="delete-outline" size={30} color="rgb(204, 75, 75)" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => onEdit(data)}>
                    <MaterialIcons name="edit" size={24} color="white" />
                  </TouchableOpacity>
                </View>
              </View>
  )
}

export default ShowTodos

const styles = StyleSheet.create({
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
   actionContainer: {
    flexDirection: "row",
    gap: 8
  }
})