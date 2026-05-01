import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import AuthStack from './AuthStack'
import { navigationRef } from './RootNavigation'

const Routes = () => {
  return (
   <NavigationContainer ref={navigationRef}>
    <AuthStack/>
   </NavigationContainer>
  )
}

export default Routes