import { createNativeStackNavigator } from '@react-navigation/native-stack'
import * as React from 'react'
import { strings } from '../../../utils/strings'
import WarrantyActivationScreen from '.'
import ProductwarrantyActivation from './ProductwarrantyActivation'
import Qrscancoupon from '../../Qrscancoupon/Qrscancoupon'
import WarrantyHistory from '../../WarrantyHistory/index'
const Stack = createNativeStackNavigator()

const StackWarrantyActivation = () => {

    return (
        <Stack.Navigator
            initialRouteName={strings.WARRANTY_SCREEN}
            screenOptions={{
                headerShown: false
            }}>
            <Stack.Screen
                name={strings.WARRANTY_SCREEN}
                component={WarrantyActivationScreen}
            />
            <Stack.Screen name={strings.PRODUCT_WARRANTY_SCREEN} component={ProductwarrantyActivation} />
            <Stack.Screen name={strings.QRSCANCOUPON} component={Qrscancoupon} />
            <Stack.Screen name={'WarrantyHistory'} component={WarrantyHistory} />

        </Stack.Navigator>
    )
}

export default StackWarrantyActivation;
