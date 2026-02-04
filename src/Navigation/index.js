import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import AppNavigation from './AppNavigation/AppNavigation'
import AuthNavigation from './AuthNavigation/AuthNavigation'

const Stack = createNativeStackNavigator()

const Navigation = () => {
  return (
    <NavigationContainer>
        <Stack.Navigator initialRouteName='AuthNavigation' screenOptions={{headerShown:false}}>
            <Stack.Screen name='AppNavigation' component={AppNavigation}/>
            <Stack.Screen name='AuthNavigation' component={AuthNavigation}/>
        </Stack.Navigator>
    </NavigationContainer>
  )
}

export default Navigation