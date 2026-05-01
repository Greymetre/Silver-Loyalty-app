import { View, Text, Image, ScrollView, KeyboardAvoidingView, Platform, TextInput, TouchableOpacity, Dimensions, StatusBar, RefreshControl, Modal, Linking, Alert } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { styles } from './styles'
import { ArrowLeft, CancelIcon, MenuIcon, UserIcon } from '../../../component/svgImg'
import { strings } from '../../../utils/strings'
import Slider from '../../../component/slider/Slider'
import { COLORS, ms } from '../../../style'
import PrivacyContainer from '../../../component/privacyContainer/PrivacyContainer'
import HomeScreenData from '../../../component/homeScreenData/HomeScreenData'
import UserHeader from '../../../component/userHeader/UserHeader'
import { AuthContext } from '../../../component/auth/AuthContext'
import { useTranslation } from 'react-i18next'
import { requestGetPoint, requestGetSettings } from '../../../services/backend_helper'
import LinearGradient from 'react-native-linear-gradient'
import LottieView from 'lottie-react-native'
type HomeScreenProps = {
  navigation: any
}

const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const { t } = useTranslation();
  const { userDetails,logoutPress }: any = useContext(AuthContext)
  const [sliderData, setSliderData] = useState<any>('')
  const [getPoints, setGetPoints] = useState<any>('')
  const [refreshing, setRefreshing] = useState(false);
  const [compulsaryModal, setcompulsaryModal] = useState(false);
  const [currentVersion, setCurrentVersion] = useState(20.6);
  const [latestVersion, setLatestVersion] = useState('');
  useEffect(() => {
    GetPointsData()
    GetSliderData()
  }, [])


  const GetPointsData = async () => {
    const apiId = userDetails?.id
    try {
      const res = await requestGetPoint(apiId);
      setGetPoints(res?.data)
    } catch (error) {
      console.log('Get Points Data Response >>>>  ', error);
      if (error?.response?.status === 401) {
        Alert.alert('Session is expired', 'Please login again')
       logoutPress()
      }
    }
  };

  const GetSliderData = async () => {
    try {
      const res = await requestGetSettings()
      setSliderData(res?.data?.media)
      setLatestVersion(res?.data?.app_version)
      // console.log("res?.data?.app_version",res?.data?.app_version)
      if (res?.data?.app_version != currentVersion) {
        setcompulsaryModal(true)
      } else {
        setcompulsaryModal(false)
      }
    } catch (error) {
      console.log('Slider Data Response >>>>  ', error);
    }
  };
  const sliderImages = sliderData ? sliderData.filter(item => item.collection_name === 'slider_image') : [];
  const onclose = () => {
    setcompulsaryModal(false)
  }
  return (
    <View style={styles.mainview}>
      <ScrollView contentContainerStyle={styles.scrollContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              GetPointsData();
            }} tintColor={COLORS.white}
          />
        }>
        <StatusBar barStyle={'light-content'} backgroundColor={COLORS.darkBlue} />
        <UserHeader navigation={navigation}
          title={t('SILVER_TEXT')}
          caption={t('SILVER_SAARTHI')}
          rishtaName={t('RISHTA_KHUSHIYON_KA')}
          image={require('../../../../assets/image/dummyImg.png')}
          onBackPress={() => {
            navigation.navigate(strings.MENU_SCREEN)
          }} />
        <View style={styles.contain}>
          <View style={styles.pointContainer}>
            <View style={styles.borderView}>
              <View style={styles.activePointContainer}>
                <View style={styles.view}>
                  <View style={[styles.moneyBagContainer, { backgroundColor: 'rgba(34, 196, 220, 0.2)' }]}>
                    <Image source={require('../../../../assets/image/moneybag.png')} style={styles.moneyBag} resizeMode='contain' />
                  </View>
                  <Text style={styles.activetext}>{t('ACTIVE_POINT')}</Text>
                </View>
                <Text style={styles.point}>{getPoints?.total_balance}</Text>
              </View>
            </View>
            <View style={styles.borderView}>
              <View style={styles.activePointContainer}>
                <View style={styles.view}>
                  <View style={[styles.moneyBagContainer, { backgroundColor: 'rgba(25, 88, 176, 0.2)' }]}>
                    <Image source={require('../../../../assets/image/discount.png')} style={styles.discount} resizeMode='contain' />
                  </View>
                  <Text style={styles.activetext}>{t('PROVISIONAL_POINT')}</Text>
                </View>
                <Text style={styles.point}>{getPoints?.provision_points}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.viewDetails} onPress={() => {
              navigation.navigate(strings.COUPON_HISTORY)
            }}>
              <Text style={styles.viewDetailsText}>{t('VIEW_DETAILS')}</Text>
              <ArrowLeft />
            </TouchableOpacity>
          </View>
          <View style={styles.slider}>
            <Slider navigation={navigation} data={sliderImages} />
          </View>
          <HomeScreenData navigation={navigation} />
          <View style={styles.privacy} />
          <PrivacyContainer number={'+919990828928'} />
          <View style={styles.footer} />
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
                style={styles.alertImage}
                source={require('../../../../assets/image/alert.json')}
                autoPlay
                loop
              />
              <Text style={styles.modalText}>
                {"Update Now"}
              </Text>
              <Text style={styles.modalText2}>
                {`You are using ${currentVersion} version of app. Update to latest ${latestVersion} version.`}
              </Text>
              <LinearGradient colors={['#15417E', '#195BB6']} style={[styles.buttonContainer, { width: "49%", }]}>
                <TouchableOpacity style={[styles.buttonContainer, { width: "49%", }]}
                  onPress={() => {
                    Linking.openURL(
                      'https://play.google.com/store/apps/details?id=com.silverproject',
                    );
                  }}
                >
                  <Text style={styles.text}>
                    {"Update Now"}
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </View>
        </Modal>
      </ScrollView >
    </View>
  )
}

export default HomeScreen