import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Image, ActivityIndicator, Modal, Button, StatusBar, RefreshControl, Platform, ImageBackground } from 'react-native'
import React, { useContext, useEffect, useRef, useState } from 'react'
import { styles } from './styles'
import { strings } from '../../utils/strings'
import Slider from '../../component/slider/Slider'
import PrivacyContainer from '../../component/privacyContainer/PrivacyContainer'
import LinearGradient from 'react-native-linear-gradient'
import { AuthContext } from '../../component/auth/AuthContext'
import LottieView from 'lottie-react-native'
import { requestCustomergetKYC, requestGetSettings, requestGetSliderImages } from '../../services/backend_helper'
import { COLORS, ms } from '../../style'
import { useTranslation } from 'react-i18next'
import { ArrowRightIcon, BackIcon, CancelIcon, GiftIcon, GiftsIcon, RupeeIcon } from '../../component/svgImg'

type GiftRewardsScreenProps = {
    navigation: any
    route: any
}

const GiftRewardsScreen = ({ navigation, route }: GiftRewardsScreenProps) => {
    const { userDetails }: any = useContext(AuthContext)
    const [compulsaryModal, setcompulsaryModal] = useState(false);
    const [kycData, setKycData] = useState<any>('')
    const [userCheckData, setUserCheckData] = useState<any>()
    const [sliderData, setSliderData] = useState<any>('')
    const [loading, setLoading] = useState(false);
    const [popUpStatus, setPopUpStatus] = useState<any>();
    const [refreshing, setRefreshing] = useState(false);
    const { t } = useTranslation();
    const onclose = () => {
        setcompulsaryModal(false)
        navigation.goBack()
    }
    useEffect(() => {
        GetSliderData()
        KYCData()
    }, [])

    const GetSliderData = async () => {
        try {
            const res = await requestGetSettings()
            setSliderData(res?.data?.media)
        } catch (error) {
            console.log('Slider Data Response >>>>  ', error);
        }
    };

    const KYCData = async () => {
        const apiId = { id: userDetails?.id }
        try {
            setLoading(true)
            const res = await requestCustomergetKYC(apiId)
            console.log('[5445')
            if (res?.status == "success") {
                setUserCheckData(res?.data)
            }
            setKycData(res?.data?.bank_details?.status)
            console.log(res, '11')
            setLoading(false)
        } catch (error) {
            console.log('KYC Data Response >>>>  ', error);
            setLoading(false)

        }
    };
    const sliderImages = sliderData ? sliderData.filter(item => item.collection_name === 'gift_slider_image') : [];
    return (
        <LinearGradient colors={['#0B2850', '#0B2850', '#195BB6']} style={styles.linearcontainer}>
            <ScrollView contentContainerStyle={{
                flexGrow: 1,
            }}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => {
                            GetSliderData();
                            KYCData()
                        }} tintColor={COLORS.white}
                    />
                }>
                <StatusBar barStyle={'light-content'} backgroundColor={COLORS.darkBlue} />
                <View style={{}}>
                    <View style={styles.giftnrewardContainer}>
                        <ImageBackground source={require('../../../assets/image/rays.png')} style={{ height: 260, paddingHorizontal: 15, paddingVertical: ms(1), }}>
                            
                            <TouchableOpacity 
                            onPress={() => navigation.goBack()}>
                                <BackIcon textColor={COLORS.white} style={[styles.right,{ marginTop : Platform.OS == 'ios' ? 40:0 }]} />
                            </TouchableOpacity>
                            <View style={styles.topView}>
                                <View style={styles.giftContainer}>
                                    <Text style={styles.gift}>Gift & <Text style={styles.rewards}>Rewards</Text></Text>
                                </View>
                                <GiftsIcon />
                            </View>
                        </ImageBackground>
                        <View style={{marginHorizontal: 15}}>
                            <Slider navigation={navigation} data={sliderImages} />
                        </View>
                        <View style={{
                            marginTop:ms(6)
                        }}>
                            <ImageBackground source={require('../../../assets/image/ray2.png')} style={{ height: 260, }}>
                                <TouchableOpacity style={[styles.giftbuttonContainer, { backgroundColor: COLORS.giftColour }]} onPress={() => {
                                    if (userCheckData?.aadhar?.status == 1 && userCheckData?.bank_details?.status == 1 && userCheckData?.pan?.status == 1) {
                                        if (userDetails?.profile_image && userDetails?.shop_image) {
                                            navigation.navigate(strings.NEFT)
                                        } else {
                                            setPopUpStatus(2)
                                            setcompulsaryModal(true)
                                        }
                                    } else {
                                        setPopUpStatus(1)
                                        setcompulsaryModal(true)
                                    }
                                }}>
                                    <View style={styles.view}>
                                        <RupeeIcon />
                                        <Text style={styles.text}>{strings.NEFT}</Text>
                                    </View>
                                    <View style={styles.icon}>
                                        <ArrowRightIcon />
                                    </View>
                                </TouchableOpacity>
                                <TouchableOpacity style={[styles.giftbuttonContainer, { backgroundColor: COLORS.bluish }]} onPress={() => {
                                    navigation.navigate(strings.GIFT_CATALOGUE, {
                                        userCheckData: userCheckData
                                    })
                                }}>
                                    <View style={styles.view}>
                                        <GiftIcon />
                                        <Text style={styles.text}>{strings.GIFT_CATALOGUE}</Text>
                                    </View>
                                    <View style={styles.icon}>
                                        <ArrowRightIcon />
                                    </View>
                                </TouchableOpacity>
                                <PrivacyContainer number={'+919990828928'} color={COLORS.white} />
                            </ImageBackground>
                        </View>
                    </View>

                </View>
                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={compulsaryModal}
                    onRequestClose={onclose}>
                    <View style={styles.centeredView}>
                        <View style={styles.modalView}>
                        <TouchableOpacity activeOpacity={0.8}
                            style={styles.modelTouch}
                            onPress={() => {
                                setcompulsaryModal(false)
                            }}>
                            <CancelIcon />
                        </TouchableOpacity>
                            <LottieView
                                style={{
                                    height: 200,
                                    width: 200,
                                }}
                                source={require('../../../assets/image/alert.json')}
                                autoPlay
                                loop
                            />
                            <Text style={styles.modalText}>

                                {popUpStatus == 1 ? "Upload KYC details" : "Update profile details"}
                            </Text>
                            <Text style={styles.modalText2}>
                                {' '}

                                {popUpStatus == 1 ? 'Please upload your KYC Information on the KYC Page' : 'Please upload your Profile Information on the Profile Page'}
                            </Text>
                            {/* <Text style={styles.alert}>
                                {' '}

                                {popUpStatus == 1 ? 'Please upload your aadhar details, pan card details and bank details' : 'Please upload your profile image and shop image'}
                            </Text> */}
                            <LinearGradient colors={['#15417E', '#195BB6']} style={[styles.buttonContainer, { width: "49%", }]}>
                                <TouchableOpacity style={[styles.buttonContainer,]} onPress={() => {
                                    if (popUpStatus == 1) {
                                        navigation.navigate(strings.KYC_SCREEN)
                                    }else {
                                        navigation.navigate(strings.PROFILE_SCREEN)
                                      }
                                    setcompulsaryModal(false);
                                }}>
                                    <Text style={styles.text}>
                                        {popUpStatus == 1 ? "KYC" : 'PROFILE'}
                                    </Text>
                                </TouchableOpacity>
                            </LinearGradient>
                        </View>
                    </View>
                </Modal>
            </ScrollView>
        </LinearGradient>
    )
}

export default GiftRewardsScreen