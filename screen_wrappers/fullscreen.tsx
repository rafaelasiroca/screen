import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

type FullscreenProps = {
  children: React.ReactNode;
  center?: boolean;
  padding?: number;
  gap?: number; 
  
} 
export default function Fullscreen({children, center, padding=20, gap}:FullscreenProps) {
  return (
    <View style={[styles.container, {padding,gap}, center && styles.center]}>
      {children} 
    </View>

  )
}


const styles = StyleSheet.create({
container: {
    flex:1,
    backgroundColor: '#efaec1'
},
center:{
    justifyContent: "center",
    alignItems: "center",

} 

})