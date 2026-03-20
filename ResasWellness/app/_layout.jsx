import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { View, ActivityIndicator } from "react-native";

const RootLayout = () => {
  const [fontsLoaded] = useFonts({
    
    'GoogleSans-Regular': require('../assets/Google_Sans,Roboto_Slab/Google_Sans/static/GoogleSans-Regular.ttf'),
    'GoogleSans-Bold': require('../assets/Google_Sans,Roboto_Slab/Google_Sans/static/GoogleSans-Bold.ttf'),
    'GoogleSans-Medium': require('../assets/Google_Sans,Roboto_Slab/Google_Sans/static/GoogleSans-Medium.ttf'),
    'GoogleSans-SemiBold': require('../assets/Google_Sans,Roboto_Slab/Google_Sans/static/GoogleSans-SemiBold.ttf'),
  });


  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="onBoarding" />
      <Stack.Screen name="onboardingtwo" />
     <Stack.Screen name="onboardingthree" />

    </Stack>
  );
  }

export default RootLayout;