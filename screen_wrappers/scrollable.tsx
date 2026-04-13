import { View, Text, ScrollView, StyleSheet } from 'react-native'
import React from 'react'


type ScrollableProps = {
  children: React.ReactNode;
  padding?: number;
  gap?: number
  onRefresh?: () => Promise<void>;
}

export default function scrollable({children, padding=20, gap, onRefresh}:ScrollableProps) {
  return (
    <ScrollView style={styles.container}>

      {children}

    </ScrollView>
  )
}
const styles = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor: '#fffcfc',
        marginTop:48, 
       

    },
}

)