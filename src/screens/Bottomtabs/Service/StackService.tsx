import { createNativeStackNavigator } from '@react-navigation/native-stack'
import * as React from 'react'
import { strings } from '../../../utils/strings'
import ServiceScreen from '.'
import ComplaintScreen from '../../complaintScreen/ComplaintScreen'
import ComplaintStatusScreen from '../../complaintStatusScreen'
import Complaint from '../../Employee/Complaint'
import ServiceBillListEmp from '../../Employee/ServiceBillList'
import ServiceBillDetail from '../../Employee/ServiceBillDetail'
import ComplaintEmp from '../../Employee/Complaint'
import ComplaintDetail from '../../Employee/ComplaintDetail'
import CreateServiceBill from '../../Employee/CreateServiceBill'

const Stack = createNativeStackNavigator()

const StackService = () => {

    return (
        <Stack.Navigator
            initialRouteName={strings.SERVICE}
            screenOptions={{
                headerShown: false
            }}>
            <Stack.Screen
                name={strings.SERVICE}
                component={ServiceScreen}
            />
            <Stack.Screen name={'ComplaintStatusScreen'} component={ComplaintStatusScreen} />
            <Stack.Screen name={strings.COMPLAINT_SCREEN} component={ComplaintScreen} />
            <Stack.Screen name={strings.COMPLAINT_SCREEN_NEW} component={ComplaintEmp} />
            <Stack.Screen name={strings.COMPLAINT_DETAIL} component={ComplaintDetail} />
            <Stack.Screen name={strings.SERVICE_BILL_EMP} component={ServiceBillListEmp} />
            <Stack.Screen name={strings.SERVICE_BILL_DETAIL} component={ServiceBillDetail} />
            <Stack.Screen name={strings.CREATE_SERVICE_BILL} component={CreateServiceBill} />
        </Stack.Navigator>
    )
}

export default StackService;
