import React, { useContext } from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import Login from '../../screens/Login';
import { strings } from '../../utils/strings';
import OtpScreen from '../../screens/Login/OtpScreen';
import SignupScreen from '../../screens/Signup';
import BottomTab from './BottomTab';
import MenuScreen from '../../screens/Menu';
import ProfileScreen from '../../screens/ProfileScreen/ProfileScreen';
import KYCScreen from '../../screens/KYCScreen';
import { AuthContext } from '../auth/AuthContext';
import DamageQRCode from '../../screens/DamageQRCode/DamageQRCode';
import PdfView from '../../screens/PdfView/PdfView';
import GiftProductDetails from '../../screens/GiftProductDetails/GiftProductDetails';
import LoginEmp from '../../screens/Employee/LoginEmp';
import Complaint from '../../screens/Employee/Complaint';
import StackWarrantyActivation from '../../screens/Bottomtabs/WarrantyActivation/StackWA';
import StackService from '../../screens/Bottomtabs/Service/StackService';
import StackServiceEmp from '../../screens/Employee/StackServiceEmp';


const Stack = createStackNavigator();

const AuthStack = () => {
    const { userToken, userDetails }: any = useContext(AuthContext)
  
console.log("userToken]++++++",userToken)
    return (
        <Stack.Navigator screenOptions={{
            headerShown: false,
            cardStyleInterpolator: ({ current, layouts }) => {
                return {
                    cardStyle: {
                        transform: [
                            {
                                translateY: current.progress.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [layouts.screen.height, 0]
                                })
                            }
                        ]
                    }
                };
            }
        }} initialRouteName={strings.SPLASH}>
            {
                !userToken ? (
                    <>
                        <Stack.Screen name={strings.LOGIN} component={Login} />
                        <Stack.Screen name={strings.PDF_VIEW} component={PdfView} />
                        <Stack.Screen name={strings.OTP} component={OtpScreen} />
                        <Stack.Screen name={strings.SIGNUP} component={SignupScreen} />
                        <Stack.Screen name={strings.LOGIN_EMP} component={LoginEmp} />
                    </>
                ) : (
                    userDetails?.user_type?.[0] && userDetails.user_type[0] === 'superadmin'||
                    userDetails?.user_type?.[0] && userDetails.user_type[0] ==='Service Eng'||
                    userDetails?.customertype==4 ?
                        <>
                            <Stack.Screen
                                name={strings.STACKSERVICE}
                                component={StackServiceEmp} />
                        </>
                        :
                        <>
                            {/* <Stack.Screen
                            name={strings.STACKSERVICE}
                            component={StackServiceEmp} /> */}
                            <Stack.Screen name={strings.BOTTOMTAB} component={BottomTab} />
                            <Stack.Screen name={strings.MENU_SCREEN} component={MenuScreen} />
                            <Stack.Screen name={strings.PROFILE_SCREEN} component={ProfileScreen} />
                            <Stack.Screen name={strings.KYC_SCREEN} component={KYCScreen} />
                            <Stack.Screen name={strings.DAMAGE_QRCODE} component={DamageQRCode} />
                            <Stack.Screen name={strings.PDF_VIEW} component={PdfView} />
                            <Stack.Screen name={strings.GIFT_PRODUCT_DETAILS} component={GiftProductDetails} />
                        </>

                )
            }

        </Stack.Navigator>
    )
}

export default AuthStack