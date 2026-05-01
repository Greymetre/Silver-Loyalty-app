import { createNativeStackNavigator } from '@react-navigation/native-stack'
import * as React from 'react'
import { strings } from '../../../utils/strings'
import ServiceScreen from '.'
import ComplaintScreen from '../../complaintScreen/ComplaintScreen'
import QrScanScreen from '.'
import Qrscancoupon from '../../Qrscancoupon/Qrscancoupon'
import QrSuccess from '../../Qrscancoupon/QrSuccess'

const Stack = createNativeStackNavigator()

const StackQrScan = () => {

    return (
        <Stack.Navigator
            initialRouteName={strings.QRSCAN_SCREEEN}
            screenOptions={{
                headerShown: false
            }}>
            <Stack.Screen
                name={strings.QRSCAN_SCREEEN}
                component={QrScanScreen}
            />
            <Stack.Screen name={strings.QRSCANCOUPON} component={Qrscancoupon} />
            <Stack.Screen name={'QrSuccess'} component={QrSuccess} />

            
        </Stack.Navigator>
    )
}

export default StackQrScan;
