import { View, Text, Image, TouchableOpacity, ScrollView, Linking, SafeAreaView, Modal, ActivityIndicator } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { shadowStyle } from '../../../style/typography'

import { CancelIcon, DeleteIcon, LogoutIcon } from '../../../component/svgImg'
import { strings } from '../../../utils/strings'
import { AuthContext } from '../../../component/auth/AuthContext'
import { COLORS, ms } from '../../../style'
import { useTranslation } from 'react-i18next'
import { requestDeleteAcdount, requestGetSettings, requestGetSliderImages, requestLogout } from '../../../services/backend_helper'
import emitter from '../../../component/emitter/emitter'
import { styles } from './styles'
import AsyncStorage from '@react-native-async-storage/async-storage'

import messaging from '@react-native-firebase/messaging';
import Slider from '../../../component/slider/Slider'
import SliderEmp from '../../../component/slider/SliderEmp'
import { width } from '../../../utils/misc'

type MenuScreenEmpProps = {
    navigation: any
    route: any
}
const MenuScreenEmp = ({ navigation, route }: MenuScreenEmpProps) => {
    const { t } = useTranslation();
    const { logoutPress, userToken,setUserToken, userDetails,setUserDetails }: any = useContext(AuthContext)
    const [sliderData, setSliderData] = useState<any>('')
    const [sliderData1, setSliderData1] = useState<any>()
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
        GetSliderData()
        GetSliderData1()
    }, [])
    const GetSliderData = async () => {
        try {
            const res = await requestGetSettings()
            setSliderData(res?.data?.media)
        } catch (error) {
            console.log('Slider Data Response >>>>  ', error);
        }
    };
    const Logout = async () => {
        await AsyncStorage.clear();
        setUserToken(null);
        setUserDetails(null);
    
        await AsyncStorage.removeItem('FCMTOKEN');
        const fcmTokenDelete = await messaging().deleteToken();
            console.log(fcmTokenDelete, 'Removed Token')
        // try {
        //     const res = await requestLogout(userToken);
        // console.log('+++++res+++++', res)
        //     if (res?.status == 'success') {
        //         logoutPress()
        //     }
        // } catch (error) {
        //     console.log('Customer Type List Data Response >>>>  ', error);
        // }
    };
    const Deleteaccountapi = async () => {
        const data: any = {
            id: userDetails?.id,
            token: userToken,
            active: "N",
        }
        try {
            await requestDeleteAcdount(data)
                .then(async (res: any) => {
                    console.log(res, '44')
                    if (res?.status == 'success') {
                        logoutPress()
                    }
                    setModalVisible(false)
                })
        } catch (error) {
            const data = { heading: "failed", message: 'Something went wrong' }
            emitter.emit("alert", data)
        }
    }




    const GetSliderData1 = async () => {
        try {
          const res = await requestGetSliderImages()
          setSliderData1(res?.data?.loyalty_side_menu_image)
        } catch (error) {
          console.log('Slider Data Response >>>>  ', error);
        }
      };

    return (
        <View style={styles.container}>
            <SafeAreaView />
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <LinearGradient colors={['#0B2850', '#195BB6']} style={[styles.linearContainer, shadowStyle]}>
                    <TouchableOpacity style={styles.cancelView} onPress={() => navigation.goBack()}>
                        <CancelIcon />
                    </TouchableOpacity>
                    <View style={styles.menuView}>
                        <Text style={styles.menuText}>{t('MENU')}</Text>
                    </View>
                </LinearGradient>
                <View style={styles.mainContainer}>
                {sliderData1 ?
                        <Image source={{ uri: sliderData1 }}
                            resizeMode='stretch'
                            style={styles.image} />
                        :
                        <View style={{
                            height: 150,
                            width: width / 1.1, backgroundColor: '#B0B0B0',
                            borderRadius: 12,
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}>
                            <ActivityIndicator size={'large'} color={COLORS.white} />
                        </View>
                    }

                   
                    <View style={styles.view}>
                        <TouchableOpacity style={styles.buttonContainer} onPress={() => navigation.navigate(strings.PROFILE_EMP)}>
                            <Text style={styles.buttonText}>{t('PROFILE')}</Text>
                        </TouchableOpacity>
                        {/* <TouchableOpacity style={styles.buttonContainer} onPress={() => navigation.navigate(strings.KYC_SCREEN)}>
                            <Text style={styles.buttonText}>{t('KYC')}</Text>
                        </TouchableOpacity> */}
                      
                        <TouchableOpacity style={styles.buttonContainer} onPress={() => {
                            const sliderImages = sliderData ? sliderData.filter(item => item.collection_name === 'terms_condition') : [];
                            if (sliderImages.length > 0) {
                                navigation.navigate(strings.PDF_VIEW, {
                                    data: sliderImages[0].original_url,
                                    title: t('TERMS_CONDITION')
                                })
                            }
                        }}>
                            <Text style={styles.buttonText}>{t('TERMS_CONDITION')}</Text>
                        </TouchableOpacity>
                        <View style={styles.borderView} />
                    </View>
                </View>
                <View style={styles.logout}>
                    <TouchableOpacity style={styles.logoutView} onPress={() => {
                        Logout()
                    }}>
                        <LogoutIcon />
                        <Text style={styles.logoutText}>{t('LOGOUT')}</Text>
                    </TouchableOpacity>
                   
                </View>
                <LinearGradient colors={['#0B2850', '#195BB6']} style={[styles.bottomContainer, shadowStyle]}>
                    <View style={styles.helpView}>
                        <Text style={styles.helpdeshText}>{"Service Helpdesk"}</Text>
                        <View style={{ flexDirection: 'row' }}>
                            <TouchableOpacity style={styles.imageContainer} onPress={() => Linking.openURL(`tel:${+919077718777}`)}>
                                <Image source={require('../../../..//assets/image/phone.png')} resizeMode='contain' style={styles.phone} />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.imageContainer} onPress={() => {
                                Linking.openURL(`mailto:${'customercare@silverpumps.com'}`);
                            }}>
                                <Image source={require('../../../..//assets/image/email.png')} resizeMode='contain' style={styles.phone} />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.imageContainer} onPress={() => {
                                Linking.openURL(
                                    `https://api.whatsapp.com/send?phone=${+919077718777}`,
                                );
                            }}
                            >
                                <Image source={require('../../../..//assets/image/whatsapp.png')} resizeMode='contain' style={styles.phone} />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.menuView}>
                    </View>
                </LinearGradient>
                <LinearGradient colors={['#0B2850', '#195BB6']} style={[styles.bottomContainer2, shadowStyle]}>
                    <View style={styles.helpViewoverlay}>
                        <Text style={styles.helpdeshText}>{"Sales Inquiry Helpdesk"}</Text>
                        <View style={{ flexDirection: 'row' }}>
                            <TouchableOpacity style={styles.imageContainer} onPress={() => Linking.openURL(`tel:${+919925015610}`)}>
                                <Image source={require('../../../..//assets/image/phone.png')} resizeMode='contain' style={styles.phone} />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.imageContainer} onPress={() => {
                                Linking.openURL(`mailto:${'sales@silverpumps.com'}`);
                            }}>
                                <Image source={require('../../../..//assets/image/email.png')} resizeMode='contain' style={styles.phone} />
                            </TouchableOpacity>
                            {/* <TouchableOpacity style={styles.imageContainer} onPress={() => {
                                Linking.openURL(
                                    `https://api.whatsapp.com/send?phone=${+919925015610}`,
                                );
                            }}
                            >
                                <Image source={require('../../../..//assets/image/whatsapp.png')} resizeMode='contain' style={styles.phone} />
                            </TouchableOpacity> */}
                        </View>
                    </View>
                    <View style={styles.menuView}>
                    </View>
                </LinearGradient>
                <LinearGradient colors={['#0B2850', '#195BB6']} style={[styles.bottomContainer, shadowStyle]}>
                    <View style={styles.helpView}>
                        <Text style={styles.helpdeshText}>{'Saarthi Helpdesk'}</Text>
                        <View style={{ flexDirection: 'row' }}>
                            <TouchableOpacity style={styles.imageContainer} onPress={() => Linking.openURL(`tel:${+919990828928}`)}>
                                <Image source={require('../../../..//assets/image/phone.png')} resizeMode='contain' style={styles.phone} />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.imageContainer} onPress={() => {
                                Linking.openURL(`mailto:${'saarthi.support@silverpumps.com'}`);
                            }}>
                                <Image source={require('../../../..//assets/image/email.png')} resizeMode='contain' style={styles.phone} />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.imageContainer} onPress={() => {
                                Linking.openURL(
                                    `https://api.whatsapp.com/send?phone=${+919990828928}`,
                                );
                            }}
                            >
                                <Image source={require('../../../..//assets/image/whatsapp.png')} resizeMode='contain' style={styles.phone} />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.menuView}>
                    </View>
                </LinearGradient>
            </ScrollView>
            <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                    setModalVisible(false);
                }}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalDataContainer}>
                        <DeleteIcon width={50} height={50} />
                        <View style={{ marginTop: 20 }} />
                        <Text style={styles.modalView}>{t('ARE_YOU')}</Text>
                        <View style={styles.modalBtnContainer}>
                            <TouchableOpacity
                                onPress={() => {
                                    Deleteaccountapi()

                                }}
                                style={styles.yesButton}
                            >
                                <Text style={styles.yesText}>{t('YES')}</Text>

                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.noButton}
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={styles.noText}>{t('NO')}</Text>

                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

export default MenuScreenEmp