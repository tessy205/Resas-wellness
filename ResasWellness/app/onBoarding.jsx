import { router } from "expo-router"
import { Text, Image, TouchableOpacity, View, StyleSheet } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const onBoarding = () => {
  return (
    <SafeAreaView style={style.OnbSAV}>

      <View>
        <Image source={require("../assets/images/Image-screentwo.png")} style={style.Onbimage} />
      </View>

      <Text style={style.heading}>
        Wherever You Are,{'\n'}
        <Text style={style.highlight}>Health </Text>
        Is Number One
      </Text>

      <Text style={style.subtext}>
        There's no instant way to a healthy life.
      </Text>

    
       <View style={style.dotsRow}>
        <View style={[style.dot, style.activeDot]} />
        <View style={style.dot} />
        <View style={style.dot} />
      </View>

    
      <TouchableOpacity style={style.btn} onPress={() => router.push('/onboardingtwo')}>
        <Text style={style.btnText}>Next</Text>
      </TouchableOpacity>

    </SafeAreaView>
  )
}

const style = StyleSheet.create({
  OnbSAV: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'black',
    padding: 20,
  },
  Onbimage: {
    width: 350,
    height: 500,
    borderRadius: 20,
    marginBottom: 20,
  },
  heading: {
    fontFamily: 'GoogleSans-Bold',
    color: 'white',
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 10,
  },
  highlight: {
    backgroundColor: 'black',
    
    
  },
  subtext: {
    color: '#9CA3AF',
    fontFamily: 'GoogleSans-Regular',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 30,
  },
  btn: {
    backgroundColor: '#F97316',
    width: '80%',
    paddingVertical: 18,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 'auto',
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
})

export default onBoarding;