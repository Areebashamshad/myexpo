import { useRouter } from "expo-router";
import { Button, Image, Text, View } from "react-native";

export default function about() {
  const routeCr = useRouter()
  const clickable=()=>{
  router.push('/about')
}

return(
    <View>
     
   <Text>about</Text>
   <Image style={{width:'100%',height:600}} source={{uri:'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=1200&q=80&auto=format&fit=crop'}}/>
     <Button title={'home'} onPress={clickable}/>
    </View>
  )
}

