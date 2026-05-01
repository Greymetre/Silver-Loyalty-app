import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Image, Platform, PermissionsAndroid, Modal, Linking, Pressable } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { styles } from './styles'
import { strings } from '../../../utils/strings'
import Header from '../../../component/header/Header'
import PrivacyContainer from '../../../component/privacyContainer/PrivacyContainer'
import LinearGradientButton from '../../../component/ButtonCotainer/LinearGradientButton'
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions'
import { useTranslation } from 'react-i18next'
import { COLORS } from '../../../style'
import { requestGetSettings } from '../../../services/backend_helper'
import { height, width } from '../../../utils/misc'
import { CrossIcon } from '../../../component/svgImg'

type QrScanScreenProps = {
  navigation: any
  route: any
}

const QrScanScreen = ({ navigation, route }: QrScanScreenProps) => {
  const [scanStatus, setScanStatus] = useState<any>(1)
  const [scanStatusVisible, setScanStatusVisible] = useState<any>(false)

  const { t } = useTranslation();
  const rightHeaderIcon = () => {
    return (
      <View style={{ paddingLeft: 45 }} />
    )
  }
  const [show1, setShow1] = useState(false)
  const getCamera = async () => {
    if (Platform.OS === 'ios') {
      try {
        const result = await request(PERMISSIONS.IOS.CAMERA);
        console.log(result);

        const res = await check(PERMISSIONS.IOS.CAMERA);
        console.log("Permission status:", res);

        if (res === RESULTS.GRANTED || res === RESULTS.LIMITED) {
          navigation.navigate(strings.QRSCANCOUPON, {
            screen: "qrcode"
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
          navigation.navigate(strings.QRSCANCOUPON, {
            screen: "qrcode"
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
    // setTimeout(() => {
    //   navigation.goBack()
    // }, 5000);
  }

  return (
    <View style={styles.Wholecontainer}>
      <SafeAreaView />
      <Header
        navigation={navigation}
        centerView={true}
        rightHeaderButton={rightHeaderIcon}
        title={t('QR_SCANSCREEN')}
        rightView={true} onBackPress={() => {
          navigation.goBack()
        }} leftView={true} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>
          <View style={styles.mainContainer}>
            <View style={styles.scanContainer}>
              <Text style={styles.scanText}>{t('SCAN_QR_CODE')}</Text>
              <Text style={styles.cameraCode}>{t('CLICK_CAMERA')}</Text>
              <Image source={require('../../../../assets/image/scanner.png')} style={styles.img1} resizeMode='contain' />
            </View>
            <View style={{ marginVertical: 20 }}>
              <LinearGradientButton title={t('QR_SCANSCREEN')} pressing={() => {
                scanStatus == 0 ?
                  onScanExpire()
                  :
                  getCamera()
              }
              } width={"100%"} width2={"100%"} />
            </View>
            <TouchableOpacity style={styles.damageContainer} onPress={() => {
              scanStatus == 0 ?
                onScanExpire()
                :
                navigation.navigate(strings.DAMAGE_QRCODE)
              //  navigation.navigate(strings.DAMAGE_QRCODE)
            }}>
              <Text style={styles.buttonText}>{t('DAMAGE_SCAN')}</Text>
            </TouchableOpacity>

            <View style={styles.privacy} />
            <PrivacyContainer number={'+919990828928'} />
          </View>
        </View>
      </ScrollView>
      <Modal
        animationType='fade'
        transparent={true}
        visible={show1}>
        <View style={styles.modalView}>
          <View style={styles.permissionContainer}>
            <View style={styles.centerBox1}>
              <Text style={styles.permissionHeading}>Please give Camera access</Text>
              <Text style={styles.permissionTextDesc}>Allow Silver app access to your Camera for photo. Tap settings > Permissions, and Camera on </Text>
              <View style={styles.actionBox}>
                <TouchableOpacity onPress={() => setShow1(false)}>
                  <Text style={styles.actionText}>Not now</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {
                  setShow1(false)
                  Linking.openSettings()
                }}>
                  <Text style={styles.actionText}>Settings</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>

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

export default QrScanScreen