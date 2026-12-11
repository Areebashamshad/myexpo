import { useRouter } from 'expo-router';
import { Button, Text, View } from "react-native";

export default function Index() {
  let arr = ["saba","laiba"]
  
  const router = useRouter()

  const clickable=()=>{
    alert("hello")
  }
    
  return(
    <View>

{arr.map((e,i)=>(
<Text key={i}>{e}</Text>
))}
<Button title={"hello"} onPress={clickable}/>

</View>
  )
}

