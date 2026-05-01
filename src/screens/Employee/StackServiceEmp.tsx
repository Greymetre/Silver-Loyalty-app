import { createNativeStackNavigator } from '@react-navigation/native-stack'
import * as React from 'react'
import { strings } from '../../utils/strings'
import ServiceScreen from '../Bottomtabs/Service'
import ComplaintScreen from '../complaintScreen/ComplaintScreen'
import ComplaintStatusScreen from '../complaintStatusScreen'
import Complaint from './Complaint'
import ServiceEmp from './ServiceEmp'
import MenuScreenEmp from './MenuEmp'
import ComplaintDetail from './ComplaintDetail'
import CreateServiceBill from './CreateServiceBill'
import ProfileScreen from '../ProfileScreen/ProfileScreen'
import KYCScreen from '../KYCScreen'
import ComplaintEmp from './Complaint'
import ProfileEmp from './ProfileEmp'
import PdfView from '../PdfView/PdfView'
import ServiceBillListEmp from './ServiceBillList'
import ServiceBillDetail from './ServiceBillDetail'

const Stack = createNativeStackNavigator()

const StackServiceEmp = () => {

    return (
        <Stack.Navigator
            initialRouteName={strings.SERVICE}
            screenOptions={{
                headerShown: false
            }}>
            <Stack.Screen
                name={strings.SERVICE_EMP}
                component={ServiceEmp}
            />
            {/* <Stack.Screen name={'ComplaintStatusScreen'} component={ComplaintStatusScreen} /> */}
            {/* <Stack.Screen name={strings.COMPLAINT_SCREEN} component={ComplaintScreen} /> */}
            <Stack.Screen name={strings.COMPLAINT_SCREEN_NEW} component={ComplaintEmp} />
            <Stack.Screen name={strings.COMPLAINT_DETAIL} component={ComplaintDetail} />
            <Stack.Screen name={strings.MENU_SCREEN_EMP} component={MenuScreenEmp} />
            <Stack.Screen name={strings.CREATE_SERVICE_BILL} component={CreateServiceBill} />
            <Stack.Screen name={strings.PROFILE_SCREEN} component={ProfileScreen} />
                            <Stack.Screen name={strings.KYC_SCREEN} component={KYCScreen} />
                            <Stack.Screen name={strings.PROFILE_EMP} component={ProfileEmp} />
                            <Stack.Screen name={strings.PDF_VIEW} component={PdfView} />
                            <Stack.Screen name={strings.SERVICE_BILL_EMP} component={ServiceBillListEmp} />
                            <Stack.Screen name={strings.SERVICE_BILL_DETAIL} component={ServiceBillDetail} />
                            
        </Stack.Navigator>
    )
}

export default StackServiceEmp;
