import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Image, StyleSheet, PermissionsAndroid, Platform, ActivityIndicator, Alert, Modal } from 'react-native'
import React, { useContext, useEffect, useRef, useState } from 'react'
import { styles } from './styles'
import Header from '../../component/header/Header'
import { strings } from '../../utils/strings'
import QRCodeScanner from 'react-native-qrcode-scanner'
import { COLORS, ms } from '../../style'
import SubmitButton from '../../component/ButtonCotainer/SubmitButton'
import { AuthContext } from '../../component/auth/AuthContext'
import { requestDamangeQrcode, requestGetProductByCoupon, requestQRCODE } from '../../services/backend_helper'
import emitter from '../../component/emitter/emitter'


type QrScanScreenProps = {
  navigation: any
  route: any
}

const Qrscancoupon = ({ navigation, route }: QrScanScreenProps) => {
  const rightHeaderIcon = () => {
    return (
      <View style={{ paddingLeft: 45 }} />
    )
  }
  const [scannedData, setScannedData] = useState<string[]>([]);
  const [successscannedData, setsuccessScannedData] = useState<string[]>([]);
  const [statusData, setStatusData] = useState<any>('');
  const { userToken, userDetails }: any = useContext(AuthContext)
  const [showLoader, setShowLoader] = useState(false);
  const [cameraActive, setCameraActive] = useState(true);
  const [pointGain, setPointGain] = useState(0);
  const [dateData, setDateData] = useState<any>('')

  const onSuccess = (e: any) => {
    if (cameraActive) {
      const data = e.data;
      // const data = 'test12323456789';
      console.log(data, 'data')
      // const match = data?.match(/[a-zA-Z0-9_]+\s*\b([a-zA-Z0-9_]+\s*)*$/);
      // const lastSequence = match ? match[0] : '';
      // const trimmedLastSequence = lastSequence.replace(/\s+/g, ''); // Remove all spaces
      // console.log(trimmedLastSequence, 'trimmedLastSequence');
      const parts = data.split('|').map(p => p.trim()).filter(Boolean);
      const trimmedLastSequence = parts[parts.length - 1];
      console.log(trimmedLastSequence, 'trimmedLastSequence');
      setShowLoader(true);
      setCameraActive(false);
      setTimeout(() => {
        const isCodeAvailable = scannedData.some((item: any) => item.code == trimmedLastSequence);
        if (!isCodeAvailable) {

          if (route.params.screen === 'warranty') {
            navigation.navigate(strings.PRODUCT_WARRANTY_SCREEN, {
              serialNo: trimmedLastSequence,
            });
          } else {
            submitQRcode(trimmedLastSequence, data)
          }
        } else {
          console.log("QR code already scanned");
          const data = { heading: "failed", message: "QR code already scanned" }
          emitter.emit("alert", data)
        }
        setShowLoader(false);
        setCameraActive(true);
      }, 2000);
    }
  };

  const submitQRcode = async (data: any, fullData: any) => {

    const apidata = {
      customer_id: userDetails?.id, coupen_code: data, token: userToken,
    }

    try {
      const res = await requestQRCODE(apidata);
      console.log(res, 'QR')
      if (res?.status == 'success') {
        console.log(scannedData, 'sd')
        console.log('5445')
        setDateData(res?.data?.updated_at)
        const arrData: any = {
          code: data,
          point: res?.point_earn,
          message: res?.message,
          status: res?.status
        }
        console.log(arrData, 'arrdata')
        setScannedData([arrData, ...scannedData]);
        setsuccessScannedData([arrData, ...scannedData]);
        setPointGain(parseFloat(res?.point_earn) + pointGain)
        setStatusData(res)
      } else {
        console.log(scannedData, 'scannedData')
        const arrData: any = {
          code: data,
          point: res?.point_earn,
          message: res?.message,
          status: res?.status
        }
        setScannedData([arrData, ...scannedData]);
        setStatusData(res)
        if (res?.message.includes('is sent for approval')) {
          submitDamageQRCODE(fullData, arrData)
        }
      }
    } catch (error) {
      console.log('QR Code Data Response >>>>  ', error);
    }
  };

  const submitDamageQRCODE = async (value: any, resData: any) => {
    const data: any = {
      customer_id: userDetails?.id,
      token: userToken,
      coupon_code: value,
    }
    console.log(data, 'da')
    try {
      // await requestDamangeQrcode(data)
      //   .then(async (res: any) => {
      //     console.log(res?.message, '44+++++++')
      //     const arrData: any = {
      //       code: data,
      //       point: res?.point_earn,
      //       message: res?.message,
      //       status: res?.status
      //     }
      //     arrData.map((m: any) =>
      //       m? {...m, message: res?.message}
      //         : m,
      //     ),
      //     setScannedData([arrData]);
      //     console.log("arrDataarrDataarrData",res?.message)
      //   })
      await requestDamangeQrcode(data)
        .then(async (res: any) => {
          console.log(res?.message, '44+++++++');
          const arrData = {
            code: resData?.code,
            point: resData?.point,
            message: resData?.message,
            status: resData?.status
          };
          arrData.message = res?.message;
          setScannedData([arrData]);

          console.log("arrDataarrDataarrData", arrData, res?.message);

          if (res?.message.includes('Damage')) {
            setScannedData([])
            navigation.push(strings.DAMAGE_QRCODE);
          }
        });

    } catch (error) {
      const data = { heading: "failed", message: 'Something went wrong' }
      emitter.emit("alert", data)
    }
  }

  return (
    <View style={styles.Wholecontainer}>
      <SafeAreaView />
      <Header
        navigation={navigation}
        centerView={true}
        rightHeaderButton={rightHeaderIcon}
        title={strings.QR_SCANSCREEN}
        rightView={true} onBackPress={() => {
          navigation.goBack()
        }} leftView={true} />
      <SafeAreaView style={styles.container}>
        {/* <TouchableOpacity onPress={onSuccess}>
          <Text>dfjklfjl</Text>
        </TouchableOpacity> */}
        <View style={styles.view}>
          <View style={{ flex: 1 }}>
            <QRCodeScanner
              reactivate={true}
              reactivateTimeout={5000}
              onRead={onSuccess}
              showMarker={false}
              cameraContainerStyle={styles.qrcodeContainer}
              cameraStyle={{
                width: ms(15),
                height: ms(15),
                overflow: 'hidden',
                borderRadius: 50
              }}
              containerStyle={{}}
              bottomContent={
                route.params.screen == 'warranty' ? null : (
                  <>
                    {
                      scannedData.length > 0 ? (
                        <View style={styles.qrData}>
                          <Text style={styles.welcomeText}>{'Coupon Codes'}</Text>
                          <ScrollView contentContainerStyle={{
                            flexGrow: 1
                          }}>
                            {scannedData.map((item: any, index) => (
                              <>
                                <View key={index} style={styles.scanContainer}>
                                  <Text style={styles.scanText}>{item?.code}</Text>
                                  {
                                    item?.status === 'success' ? (
                                      <Image source={require('../../../assets/image/checked.png')} style={styles.img1} resizeMode='contain' />
                                    ) : item?.status === 'error' ? (
                                      <Image source={require('../../../assets/image/cross.png')}
                                        style={styles.img1} resizeMode='contain' />
                                    ) : null
                                  }
                                </View>
                                {
                                  item?.status == 'success' ? (
                                    <Text style={styles.successtext}>{item?.message}</Text>
                                  ) : item?.status == 'error' ? (
                                    <Text style={styles.errortext}>{item?.message}</Text>
                                  ) : null
                                }
                              </>
                            ))}
                          </ScrollView>
                          <View style={styles.footer} />
                          {
                            pointGain > 0 && (
                              <SubmitButton title={'Done'}
                                pressing={() => {
                                  if (pointGain <= 0) {
                                    Alert.alert('Please scan atleast 1 valid QR CODE')
                                  } else {
                                    navigation.navigate('QrSuccess', {
                                      points: pointGain,
                                      date: dateData,
                                      length: successscannedData.length
                                    })
                                  }
                                }} />
                            )
                          }
                        </View>
                      ) : <View />
                    }
                  </>
                )
              }
            />
            {showLoader && (
              <View style={styles.loaderView}>
                <ActivityIndicator size={50} color={COLORS.bluish} />
              </View>
            )}
            <Image source={require('../../../assets/image/subtract.png')}
              style={styles.subtractImage} />
          </View>
        </View>
      </SafeAreaView>
    </View>
  )
}

export default Qrscancoupon