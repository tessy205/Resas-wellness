import { router } from "expo-router"
import { Text, Image, TouchableOpacity, View, StyleSheet } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const onboardingthree = () => {
    return (
      <SafeAreaView style={style.container}>
  
        <Image source={require('../assets/images/onboard-3.png')} style={style.image} />
  
        <Text style={style.heading}>
          Fuel Your Body, Fuel{'\n'}
          <Text style={style.highlight}>Your </Text>
          Mind
        </Text>
  
        <Text style={style.subtext}>Healthy eating and active living go hand in hand for {'\n'}lasting energy.</Text>
  
        <View style={style.dotsRow}>
          <View style={style.dot} />
          <View style={style.dot} />
          <View style={[style.dot, style.activeDot]} />  
        </View>
  
       
        <TouchableOpacity style={style.btn} onPress={() => router.replace('/Homescreen')}>
          <Text style={style.btnText}>Get Started</Text>
        </TouchableOpacity>
  
      </SafeAreaView>
    )
  }


const style = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      backgroundColor: 'black',
      paddingHorizontal: 20,
      paddingBottom: 30,
    },
    image: {
      width: 350,
      height: 500,
      borderRadius: 20,
      marginBottom: 20,
      marginTop: 10,
    },
    heading: {
      fontFamily: 'GoogleSans-Bold',
      color: 'white',
      fontSize: 28,
      textAlign: 'center',
      marginBottom: 10,
    },
    highlight: {
      backgroundColor: 'black'
    },
    subtext: {
      color: '#9CA3AF',
      fontFamily: 'GoogleSans-Regular',
      fontSize: 14,
      textAlign: 'center',
      marginBottom: 20,
    },
    dotsRow: {
      flexDirection: 'row',
      gap: 8,
      marginBottom: 20,
    },
    dot: {
      width: 24,
      height: 4,
      borderRadius: 2,
      backgroundColor: '#374151',
    },
    activeDot: {
      backgroundColor: '#F97316',
    },
    btn: {
      backgroundColor: '#F97316',
      width: '100%',
      paddingVertical: 18,
      borderRadius: 50,
      alignItems: 'center',
      marginTop: 'auto',
    },
    btnText: {
      color: 'white',
      fontFamily: 'GoogleSans-SemiBold',
      fontSize: 16,
    },
  })

  export default onboardingthree;