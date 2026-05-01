import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Image, ImageBackground, KeyboardAvoidingView, Platform, Dimensions, RefreshControl } from 'react-native'
import React, { useContext, useRef, useState } from 'react'
import { styles } from './styles'
import Header from '../../../component/header/Header'
import { strings } from '../../../utils/strings'
import { COLORS, ms } from '../../../style'
import { fonts } from '../../../utils/misc'
import SubmitButton from '../../../component/ButtonCotainer/SubmitButton'
import PrivacyContainer from '../../../component/privacyContainer/PrivacyContainer'
import { requestAddNeftRedemption } from '../../../services/backend_helper'
import { AuthContext } from '../../../component/auth/AuthContext'
import emitter from '../../../component/emitter/emitter'


type NEFTSNEXTScreenProps = {
    navigation: any
    route: any
}

const WIDTH = Dimensions.get('window').width / 1.15
const NEFTNextScreen = ({ navigation, route }: NEFTSNEXTScreenProps) => {
    const [loader, setLoader] = useState(false)
    const { userDetails }: any = useContext(AuthContext)
    const [redeemPoint, setRedeemPoint] = useState('')
    const [refreshing, setRefreshing] = useState(false);

    const rightHeaderIcon = () => {
        return (
            <View style={{ paddingLeft: 40 }} />
        )
    }
    const originalDate = route.params.data?.last_redemption?.created_at;
    const dateObj = new Date(originalDate);
    const formattedDate = dateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const onRedeemPoint = async () => {
        if (parseFloat(redeemPoint) < 500) {
            const data = { heading: "failed", message: 'Minimum 500 points required for redemption' }
            emitter.emit("alert", data)
            setLoader(false)
            return
        }
        const apiData = {
            customer_id: userDetails?.id,
            redeem_amount: redeemPoint,
            account_holder: route.params.data?.bank_details?.account_holder,
            bank_name: route.params.data?.bank_details?.bank_name,
            account_number: route.params.data?.bank_details?.account_number,
            ifsc_code: route.params.data?.bank_details?.ifsc_code,
        }
        await requestAddNeftRedemption(apiData)
            .then(res => {
                console.log(res, '8845')
                if (res.status == 'success') {
                    const data = { heading: "login", message: `Your Redemption of ${res?.data?.redeem_amount} points has been sent successful.` }
                    emitter.emit("alert", data)
                    navigation.goBack()
                    navigation.goBack()
                }
                setLoader(false)
            })
            .catch(error => {
                setLoader(false)
                const data = { heading: "failed", message: 'Something Went Wrong' }
                emitter.emit("alert", data)
                console.log('Login Response >>>>  ', error);
            });
    };
    return (
        <View style={styles.container}>
            <SafeAreaView />
            <Header
                navigation={navigation}
                centerView={true}
                rightHeaderButton={rightHeaderIcon}
                title={strings.NEFT_REDEMPTION}
                rightView={true} onBackPress={() => {
                    navigation.goBack()
                }} leftView={true} />
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={35}>
                <ScrollView refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        tintColor={COLORS.black}
                    />
                }
                    contentContainerStyle={{ flexGrow: 1, backgroundColor: COLORS.offwhite }} keyboardDismissMode='on-drag'>
                    <View style={styles.innercontainer}>

                        <View style={styles.mainnextContainer}>
                            <ImageBackground source={require('../../../../assets/image/bgImage.png')} style={styles.bgImg}
                                resizeMode='stretch'>
                                <View style={styles.viewBox}>
                                    <View style={styles.width}>
                                        <Text style={styles.activeText}>Available Active Balance Point</Text>
                                        <Text style={styles.activepoint}>{route.params.data?.active_balance_points}</Text>
                                        {
                                            route.params.data?.last_redemption?.redeem_amount == undefined ? null : (
                                                <>
                                                    <Text style={styles.lastText}>Your Last Redemption Point {route.params.data?.last_redemption?.redeem_amount}</Text>
                                                    <Text style={styles.date}>Date - {formattedDate}</Text>
                                                </>

                                            )
                                        }
                                    </View>
                                    <Image source={require('../../../../assets/image/twomoneybag.png')} style={styles.money}
                                        resizeMode='stretch' />
                                </View>
                            </ImageBackground>
                            <View style={[styles.redeemView, { paddingVertical: ms(2) }]}>
                                <Text style={styles.redeemText}>Redeem The Point</Text>
                                <View style={{ justifyContent: 'center', alignItems: 'center', width: '80%', alignSelf: 'center' }}>
                                    <View style={styles.pointcontainer}>
                                        <View style={styles.textinputView}>
                                            <TextInput
                                                placeholderTextColor={'grey'}
                                                // placeholder='120'
                                                style={styles.amount}
                                                onChangeText={(text) => setRedeemPoint(text)}
                                                value={redeemPoint}
                                                keyboardType='decimal-pad'
                                            />
                                            <Text style={styles.pointText}>Point</Text>
                                        </View>
                                    </View>
                                    {parseFloat(redeemPoint) < 500 && (
                                        <Text style={styles.errorText}>Minimum 500 points required for redemption</Text>
                                    )}
                                </View>
                            </View>
                            <ImageBackground source={require('../../../../assets/image/accountbg.png')}
                                style={styles.account} resizeMode='stretch'>
                                <View style={styles.accountDetails}>
                                    <View style={[styles.borderView, { paddingTop: 10 }]}>
                                        <Text style={[styles.activeText]}>You are redeeming via</Text>
                                        <View style={styles.modeView}>
                                            <Text style={styles.modetext}>Mode - NEFT</Text>
                                        </View>
                                    </View>
                                    <View style={{
                                        flexDirection: 'row', width: '100%', flexWrap: 'wrap', justifyContent: 'space-between'
                                    }}>
                                        <View style={[styles.nameContainer, { width: '55%' }]}>
                                            <Text style={styles.name}>{strings.ACCOUNT_HOLDER_NAME}</Text>
                                            <Text style={styles.accountname}>{route.params.data?.bank_details?.account_holder}</Text>
                                        </View>
                                        <View style={[styles.nameContainer, { width: '40%' }]}>
                                            <Text style={styles.name}>{strings.ACCOUNT_NUMBER}</Text>
                                            <Text style={styles.accountname}>{route.params.data?.bank_details?.account_number}</Text>
                                        </View>
                                    </View>
                                    <View style={{
                                        flexDirection: 'row', width: '100%', flexWrap: 'wrap', justifyContent: 'space-between'
                                    }}>
                                        <View style={{ width: '55%' }}>
                                            <Text style={styles.name}>{strings.IFSC_CODE}</Text>
                                            <Text style={styles.accountname}>{route.params.data?.bank_details?.account_number}</Text>
                                        </View>
                                        <View style={{ width: '40%' }}>
                                            <Text style={styles.name}>{strings.BANK_NAME}</Text>
                                            <Text style={styles.accountname}>{route.params.data?.bank_details?.bank_name}</Text>
                                        </View>
                                    </View>

                                </View>
                            </ImageBackground>
                            <SubmitButton title={strings.REDEEM_POINT} pressing={() => {
                                setLoader(true)
                                setTimeout(() => {
                                    onRedeemPoint()
                                }, 2000);
                            }} width={WIDTH} loaderWidthh={50} loader={loader} />

                            <PrivacyContainer number={'+919990828928'} />
                        </View>
                    </View>
                    <View style={{ height: 50 }} />
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    )
}

export default NEFTNextScreen