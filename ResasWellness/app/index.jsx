import { router } from "expo-router" 
import{View, Text, StyleSheet, Image, TouchableOpacity} from "react-native"
import{SafeAreaView} from "react-native-safe-area-context"



const Index = ()=>{

  return(
    <SafeAreaView style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'black'}}>

<TouchableOpacity onPress={() => router.push('/onBoarding')}>
    <View>
      <Image source={require("../assets/images/resawell-Icon.png")} style={styles.splashicon} />
    </View>

    
    </TouchableOpacity> 
    </SafeAreaView>
    
  )
}

  const styles = StyleSheet.create({

   splashicon: {
      width: 200,
      height: 200,

      padding: 25,
      borderRadius: 20,
      marginBottom: 20,
    },
})

export default Index