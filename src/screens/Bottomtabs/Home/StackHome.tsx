import { createNativeStackNavigator } from '@react-navigation/native-stack'
import * as React from 'react'
import HomeScreen from '.'
import CouponHistoryScreen from '../../CouponHistory'
import GiftRewardsScreen from '../../Gift&Rewards'
import RedemptionHistoryScreen from '../../RedemptionHistory'
import { strings } from '../../../utils/strings'
import NEFTScreen from '../../Gift&Rewards/NEFTScreen/NEFTScreen'
import NEFTNextScreen from '../../Gift&Rewards/NEFTScreen/NEFTNextScreen'
import GiftCatalogueScreen from '../../GiftCatalogue'

const Stack = createNativeStackNavigator()

const StackHome = () => {

    return (
        <Stack.Navigator
            initialRouteName={strings.HOME}
            screenOptions={{
                headerShown: false
            }}>
            <Stack.Screen
                name={strings.HOME}
                component={HomeScreen}
            />
            <Stack.Screen name={strings.COUPON_HISTORY} component={CouponHistoryScreen} />
            <Stack.Screen name={strings.GIFT_REWARDS} component={GiftRewardsScreen} />
            <Stack.Screen name={strings.REDEMPTION_HISTORY} component={RedemptionHistoryScreen} />
            <Stack.Screen name={strings.NEFT} component={NEFTScreen} />
            <Stack.Screen name={strings.NEFTNEXT} component={NEFTNextScreen} />
            <Stack.Screen name={strings.GIFT_CATALOGUE} component={GiftCatalogueScreen} />
        </Stack.Navigator>
    )
}

export default StackHome;
