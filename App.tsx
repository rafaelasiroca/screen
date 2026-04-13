import { StatusBar } from "expo-status-bar";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import Scrollable from "./screen_wrappers/scrollable";
import Fullscreen from "./screen_wrappers/fullscreen";


export default function App() {
   return (
    <Scrollable>
       {Array.from({ length: 100 }).map((_, index) => (
         <Text key={index}>Scrollable Content {index}</Text>
       ))}
     </Scrollable>
   );

return(
  <Fullscreen center >
    <Text>Login aqui</Text>
    <TextInput placeholder="email@example.com" />
    <TextInput secureTextEntry />
    <Button title="login"/>
    
  
  </Fullscreen>

);
}


