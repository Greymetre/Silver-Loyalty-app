import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Image, ImageBackground, Platform, Dimensions, Modal, TouchableWithoutFeedback, ActivityIndicator, RefreshControl } from 'react-native'
import React, { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { strings } from '../../utils/strings'
import Header from '../../component/header/Header'
import { COLORS, ms } from '../../style'
import { styles } from './styles'
import LinearGradient from 'react-native-linear-gradient'
import { requestAddRedeem, requestGiftDescription, requestUpdateProfile } from '../../services/backend_helper'
import emitter from '../../component/emitter/emitter'
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { CancelIcon, EditIcon } from '../../component/svgImg'
import { shadowStyle } from '../../style/typography'
import { AuthContext } from '../../component/auth/AuthContext'
import { setUserData } from '../../services/auth_helper'
import LottieView from 'lottie-react-native'

type GiftProductScreenProps = {
  navigation: any
  route: any
}
const windowHeight = Dimensions.get('window').height;

const GiftProductDetails = ({ navigation, route }: GiftProductScreenProps) => {
  console.log(route.params.id, '44')
  const rightHeaderIcon = () => {
    return (
      <View style={{ paddingLeft: 40 }} />
    )
  }
  const { userToken, userDetails, setUserDetails }: any = useContext(AuthContext)
  const [loader, setLoader] = useState(false);
  const [editable, setEditable] = useState(false);
  const [address, setAddress] = useState<any>(userDetails?.customeraddress?.address1)
  const actionSheetRef = useRef<ActionSheetRef>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [getProducts, setGetProducts] = useState<any>('')
  const [giftImage, setGiftImage] = useState<any>('')
  const [redeemData, setRedeemData] = useState<any>(null)
  const [compulsaryModal, setcompulsaryModal] = useState(false);
  const [dateData, setDateData] = useState<any>('')
  const [compulsaryModalAlert, setcompulsaryModalAlert] = useState(false);
  const [popUpStatus, setPopUpStatus] = useState<any>();

  const onclose = () => {
    setcompulsaryModalAlert(false)
    navigation.goBack()
  }

  useEffect(() => {
    GetProductsData()
  }, [])


  const GetProductsData = async () => {
    const apiId = {
      gift_id: route.params.id
    }
    try {
      const res = await requestGiftDescription(apiId);
      if (res?.status == "success") {
        setGetProducts(res?.data)
        setGiftImage(res?.image_base_url);
      }
    } catch (error) {
      console.log('Get Points Data Response >>>>  ', error);
    }
  };
  const handleRedeem = async (id: any) => {
    const apidata = {
      customer_id: userDetails?.id, gift_id: id, token: userToken,
    }
    try {
      setLoader(true)
      const res = await requestAddRedeem(apidata);
      const dateString = res?.data?.updated_at;
      const dateObject = new Date(dateString);

      const ISTDateTimeString = dateObject.toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });

      console.log(ISTDateTimeString);
      if (res?.status == 'success') {
        setDateData(ISTDateTimeString)
        setcompulsaryModal(true)
      } else {
        const data = { heading: "failed", message: res?.message }
        emitter.emit("alert", data)
      }
      setLoader(false)
      actionSheetRef.current?.hide()
    } catch (error) {
      setLoader(false)
      console.log('Add Redeem Data Response >>>>  ', error);
    }
  };
  const submitProfile = async () => {
    const data: any = {
      id: userDetails?.id,
      first_name: userDetails?.first_name,
      name: userDetails?.name,
      zipcode: userDetails?.customeraddress?.zipcode,
      address1: address,
      state_id: userDetails?.customeraddress?.state_id,
      district_id: userDetails?.customeraddress?.district_id,
      city_id: userDetails?.customeraddress?.city_id,
      token: userToken,
    }
    try {
      await requestUpdateProfile(data)
        .then(async (res: any) => {
          console.log(res, 'res')
          if (res?.status == 'success') {
            await setUserData(res?.data)
            setUserDetails(res?.data)
          }
        }
        )
    } catch (error: any) {
      const data = { heading: "failed", message: error?.message }
      emitter.emit("alert", data)
      console.log("Address error response: ", error);
    }
  }
  return (
    <View style={styles.Wholecontainer}>
      <SafeAreaView />
      <Header
        navigation={navigation}
        centerView={true}
        title={strings.GIFT_PRODUCT}
        rightHeaderButton={rightHeaderIcon}
        rightView={true} onBackPress={() => {
          navigation.goBack()
        }} leftView={true} />
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardDismissMode='on-drag'
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
            }}
          />
        }>
        <View style={styles.container}>
          <View style={styles.mainContainer}>
            <View style={styles.productImageCOntainer}>
              <Image source={
                {
                  uri: `${giftImage}/${getProducts?.product_image}`
                }}
                style={styles.productImage} resizeMode='contain' />
            </View>
            <View style={styles.productView}>
              <View style={styles.widthView}>
                <Text style={styles.productName}>{getProducts?.display_name}</Text>
                <Text style={styles.brandName}>Brand :- {getProducts?.brands?.brand_name}</Text>
              </View>
              <View style={styles.pointContainer}>
                <Text style={styles.pointText}>{getProducts?.points}</Text>
              </View>
            </View>
            <View>
              <Text style={styles.productDescription}>{getProducts?.description}</Text>
            </View>
            <View style={styles.productDataView}>
              <ScrollView horizontal contentContainerStyle={{ flexGrow: 1 }} showsHorizontalScrollIndicator={false}>
                {
                  getProducts?.related_products && getProducts?.related_products.map((item: any, index: number) => {
                    return (
                      <View key={item.id}
                        //  onPress={() => {
                        //   navigation.navigate(strings.GIFT_PRODUCT_DETAILS, {
                        //     id: item.id
                        //   })
                        // }}
                        style={[styles.mainView]}>
                        <View style={styles.imageContainer}>
                          <Image source={
                            {
                              uri: `${giftImage}/${item?.product_image}`
                            }}
                            style={styles.image} />
                        </View>
                        <View style={styles.productViews}>
                          <Text style={styles.titleText} numberOfLines={3}>{item?.display_name}</Text>
                          <Text style={styles.brandText}>Brand :- {item?.brands?.brand_name}</Text>
                          <View style={styles.redeemView}>
                            <Text style={styles.point}>Point - {item.points}</Text>
                            <LinearGradient
                              colors={['#15417E', '#195BB6']}
                              style={[styles.buttonContainer,
                              item.points >
                              route.params.total && { opacity: 0.5 }
                              ]}
                            >
                              <TouchableOpacity
                                style={[styles.buttonContainer]}
                                onPress={() => {
                                  if (route.params.userCheckData?.aadhar?.status == 1) {
                                    if (userDetails?.profile_image && userDetails?.shop_image) {
                                      if (item.points > route.params.total) {
                                        console.log('mkkj')
                                        const data = {
                                          heading: "failed", message:
                                            'The redeem amount not be greater than to total point.'
                                        }
                                        emitter.emit("alert", data)
                                      } else {
                                        actionSheetRef.current?.show()
                                        setRedeemData(item)
                                      }
                                    } else {
                                      setPopUpStatus(2)
                                      setcompulsaryModalAlert(true)
                                    }
                                  } else {
                                    setPopUpStatus(1)
                                    setcompulsaryModalAlert(true)
                                  }

                                }}
                              >
                                {loader ? (
                                  <ActivityIndicator color={COLORS.white} size={25} />
                                ) : (
                                  <Text style={styles.text}>{'Redeem'}</Text>
                                )}
                              </TouchableOpacity>
                            </LinearGradient>
                          </View>
                        </View>
                      </View>
                    )
                  })
                }
              </ScrollView>
            </View>
          </View>
        </View>
      </ScrollView>
      <Modal
        animationType="slide"
        transparent={true}
        visible={compulsaryModal}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <TouchableOpacity activeOpacity={0.8}
              style={styles.cancelContainer}
              onPress={() => setcompulsaryModal(false)}>
              <CancelIcon />
            </TouchableOpacity>
            <Text style={styles.modalText}>
              Successful!
            </Text>
            <View style={{ marginVertical: 10 }}>
              <Image source={Platform.OS == 'ios' ? require('../../../assets/image/right.gif') : {
                uri: redeemData?.product_image ? `${giftImage}/${redeemData.product_image}`
                  : ''
              }} style={{ width: 95, height: 95, borderRadius: 50 }} />
            </View>
            <Text style={styles.pointText}>
              {redeemData?.points} Point
            </Text>
            <Text style={styles.productName}>
              {redeemData?.display_name} is
              <Text style={styles.modalText2}>
                {' '}Redeem Successfully
              </Text>
            </Text>
            <Text style={styles.dateText}>
              {dateData}
            </Text>
          </View>
        </View>
      </Modal>
      <ActionSheet ref={actionSheetRef} containerStyle={{
        borderTopLeftRadius: 32, borderTopRightRadius: 32,
        marginBottom: ms(0), backgroundColor: COLORS.offwhite

      }}>
        <KeyboardAwareScrollView
          onKeyboardWillShow={(frames: Object) => {
            console.log('Keyboard event', frames)
          }}>
          <View style={{ marginVertical: ms(2) }}>
            <View
              style={styles.actionView}>
              <Text style={styles.modalText}>Gift Redeem</Text>
              <View style={styles.giftContainer}>
                <View style={[styles.imageContainer1, shadowStyle]}>
                  <Image source={{
                    uri: redeemData?.product_image ? `${giftImage}/${redeemData.product_image}`
                      : ''
                  }} style={styles.image1} />
                </View>
                <Text style={[styles.titleText, { width: '80%', marginHorizontal: 20 }]}
                  numberOfLines={2}>{redeemData?.display_name || 'Default Name'}</Text>
              </View>
              <View style={[{
                backgroundColor: 'white', borderRadius: 25, paddingHorizontal: 18, paddingVertical: 12,
                borderWidth: 1, borderColor: '#15417E'
              }, shadowStyle]}>
                <Text style={styles.brandText}>Shipping Address</Text>
                <TextInput
                  style={styles.innerBox}
                  placeholder={strings.ADDRESS_PLACEHOLDER}
                  value={address}
                  multiline
                  editable={editable == true ? true : false}
                  onChangeText={(text) => setAddress(text)}
                />
                <TouchableOpacity style={styles.editContainer} onPress={() => { setEditable(true) }}>
                  <EditIcon textColor={COLORS.lightBlue} />
                </TouchableOpacity>
              </View>
              <View style={styles.redeemContainer}>
                <LinearGradient colors={['#15417E', '#195BB6']}
                  style={[styles.redeemButton]}>
                  <TouchableOpacity style={[styles.redeemButton]}
                    onPress={() => {
                      handleRedeem(redeemData?.id)
                      submitProfile()
                    }}>
                    {
                      loader ? (
                        <ActivityIndicator color={COLORS.white} size={25} />) :
                        <Text style={styles.text}>{'Redeeem'}</Text>
                    }
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            </View>
          </View>
        </KeyboardAwareScrollView>
      </ActionSheet>
      <Modal
        animationType="slide"
        transparent={true}
        visible={compulsaryModalAlert}
        onRequestClose={onclose}>
        <View style={styles.centeredViewAlert}>
          <View style={styles.modalView}>
            <TouchableOpacity activeOpacity={0.8}
              style={styles.cancelContainer}
              onPress={() => setcompulsaryModalAlert(false)}>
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
            <Text style={styles.modalTextAlert}>

              {popUpStatus == 1 ? "Upload KYC details" : "Update profile details"}
            </Text>
            <Text style={styles.modalText2Alert}>
              {' '}

              {popUpStatus == 1 ? 'Please upload your KYC Information on the KYC Page' : 'Please upload your Profile Information on the Profile Page'}
            </Text>
            <LinearGradient colors={['#15417E', '#195BB6']} style={[styles.buttonContainerAlert, { width: "49%", }]}>
              <TouchableOpacity style={[styles.buttonContainerAlert, { width: "49%", }]} onPress={() => {
                if (popUpStatus == 1) {
                  navigation.navigate(strings.KYC_SCREEN)
                } else {
                  navigation.navigate(strings.PROFILE_SCREEN)
                }
                setcompulsaryModalAlert(false);
              }}>
                <Text style={styles.text}>
                  {popUpStatus == 1 ? "KYC" : 'PROFILE'}
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </Modal>
    </View>
  )
}

export default GiftProductDetails