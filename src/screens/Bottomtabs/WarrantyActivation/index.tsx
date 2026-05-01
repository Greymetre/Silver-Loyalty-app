import { View, Text, SafeAreaView, Image, ScrollView, KeyboardAvoidingView, Platform, TextInput, TouchableOpacity, Dimensions, PermissionsAndroid, Modal, Pressable } from 'react-native'
import React, { useEffect, useState } from 'react'
import { styles } from './styles'
import { strings } from '../../../utils/strings'
import { COLORS, ms } from '../../../style'
import PrivacyContainer from '../../../component/privacyContainer/PrivacyContainer'
import UserHeader from '../../../component/userHeader/UserHeader'
import SubmitButton from '../../../component/ButtonCotainer/SubmitButton'
import LinearGradientButton from '../../../component/ButtonCotainer/LinearGradientButton'
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions'
import { useTranslation } from 'react-i18next'
import { requestGetSettings } from '../../../services/backend_helper'
import { height, width } from '../../../utils/misc'
import { CrossIcon } from '../../../component/svgImg'
type WarrantyActivationScreenProps = {
  navigation: any
}

const WarrantyActivationScreen = ({ navigation }: WarrantyActivationScreenProps) => {
  const { t } = useTranslation();
  const [show1, setShow1] = useState(false)

  const [scanStatus, setScanStatus] = useState<any>(1)
  const [scanStatusVisible, setScanStatusVisible] = useState<any>(false)



  const getCamera = async () => {
    if (Platform.OS === 'ios') {
      try {
        const result = await request(PERMISSIONS.IOS.CAMERA);
        console.log(result);

        const res = await check(PERMISSIONS.IOS.CAMERA);
        console.log("Permission status:", res);

        if (res === RESULTS.GRANTED || res === RESULTS.LIMITED) {
          navigation.navigate(strings.QRSCANCOUPON,{
            screen:"warranty"
          })
        } else if (res === RESULTS.DENIED || res === RESULTS.BLOCKED) {
          console.log("Permission denied or blocked");
          setShow1(true);
        }
      } catch (error) {
        console.error("Error requesting iOS camera permission:", error);
      }
    } else {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Access Camera',
            message: 'Can we access your camera?',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );
        console.log('Android camera permission result:', granted);

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          navigation.navigate(strings.QRSCANCOUPON,{
            screen:"warranty"
          })
        } else {
          console.log('Android camera permission denied');
          setShow1(true);
        }
      } catch (error) {
        console.error("Error requesting Android camera permission:", error);
      }
    }
  };




  useEffect(() => {
    GetSliderData()
  }, [])
  const GetSliderData = async () => {
    try {
      const res = await requestGetSettings()
      console.log('setSettingsData', res?.data?.copen_scan)
      setScanStatus(res?.data?.copen_scan)
      // if(res?.data?.copen_scan==0){
      // setScanStatusVisible(true)
      // }
    } catch (error) {
      console.log('Settings Data Response >>>>  ', error);
    }
  };

  const onScanExpire = async () => {
    setScanStatusVisible(true)
  }
  return (
    <View style={styles.container}>
      <SafeAreaView />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <UserHeader navigation={navigation}
          title={t('WARRANTY_SCREEN')}
          caption={t('SILVER_SAARTHI')}
          rishtaName={t('RISHTA_KHUSHIYON_KA')}
          image={require('../../../../assets/image/dummy.png')}
          onBackPress={() => {
            navigation.navigate(strings.MENU_SCREEN)
          }} />
        <View style={styles.mainContainer}>
          <View style={styles.pointContainer}>
            <Image source={require('../../../../assets/image/scanner.png')} style={styles.img1} resizeMode='contain' />
            <View style={{marginTop:30}}/>
            <TouchableOpacity style={styles.damageContainer} onPress={() => {
               scanStatus == 0 ?
               onScanExpire()
               :
               getCamera()
              // getCamera() 
              }}>
              <Text style={styles.buttonText}>{t('QR_SERIAL')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.damageContainer} onPress={() => {navigation.navigate(strings.PRODUCT_WARRANTY_SCREEN) }}>
              <Text style={styles.buttonText}>{t('MANUAL_WARRANTY')}</Text>
            </TouchableOpacity>
            <View style={styles.cameraview}>
              <LinearGradientButton title={t('WARRANTY_HISTORY')} pressing={() => {
                navigation.navigate('WarrantyHistory')
              }} width={"85%"} width2={"100%"} />
            </View>
          </View>
          <View style={styles.submitView}>
            {/* <SubmitButton title={t('SUBMIT')} pressing={() => {  }} width={"100%"} /> */}
          </View>
          <PrivacyContainer number={'+919990828928'} />
        </View>
        <View style={styles.footer} />
      </ScrollView >

      <Modal
        animationType='fade'
        transparent={true}
        visible={scanStatusVisible}>
        <Pressable style={{
          flex: 1,
          backgroundColor: '#00000088',
        }} onPress={() => { setScanStatusVisible(false) }} />
        <View style={[styles.centerBox1, {
          position: 'absolute',
          top: height * 0.4,
          alignSelf: 'center',
          paddingVertical: height*0.06,borderRadius: 14,
          backgroundColor: COLORS.offwhite
        }]}>
          <TouchableOpacity style={{ position: 'absolute', top: 0, right: 0 }}
            onPress={() => setScanStatusVisible(false)}>
            <CrossIcon height={width * 0.07} width={width * 0.07} />
          </TouchableOpacity>
          <Text style={styles.permissionTextDesc}>QR code scanning has been  disabled for this service.</Text>
        </View>
      </Modal>

    </View>

  )
}
export default WarrantyActivationScreen

