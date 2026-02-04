import { View, Text } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native'
import React from 'react'

const Stack = createNativeStackNavigator()

const AuthNavigation = () => {
  return (
 <NavigationContainer>
    <Stack.Navigator initialRouteName='Splash' screenOptions={{headerShown:false}}>
        <Stack.Screen name='Splash' component={SplashScreen} />
    </Stack.Navigator>
 </NavigationContainer>
  )
}

export default AuthNavigation