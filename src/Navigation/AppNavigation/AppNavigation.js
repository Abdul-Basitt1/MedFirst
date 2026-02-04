import { View, Text } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native'
import React from 'react'

const Stack = createNativeStackNavigator()

const AppNavigation = () => {
  return (
 <NavigationContainer>
    <Stack.Navigator initialRouteName='Home' screenOptions={{headerShown:false}}>
        <Stack.Screen name='Home' component={HomeScreen} />
    </Stack.Navigator>
 </NavigationContainer>
  )
}

export default AppNavigation