import {
  View,
  Text,
  SafeAreaView,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  Dimensions,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { styles } from './styles';
import LinearGradient from 'react-native-linear-gradient';
import { UserIcon } from '../../component/svgImg';
import { strings } from '../../utils/strings';
import Slider from '../../component/slider/Slider';
import InputField from '../../component/customInput/InputField';
import { COLORS, ms } from '../../style';
import SubmitButton from '../../component/ButtonCotainer/SubmitButton';
import PrivacyContainer from '../../component/privacyContainer/PrivacyContainer';
import { Formik } from 'formik';
import { LoginValidationSchema } from '../../utils/Schema';
import Language from '../../component/language/LanguageDropdown';
import {
  requestGetSettings,
  requestLoginOTP,
} from '../../services/backend_helper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { requestUserPermission } from '../../services/pushnotification_helper';
import DeviceInfo from 'react-native-device-info';
import emitter from '../../component/emitter/emitter';
import { fonts } from '../../utils/misc';

type loginScreenProps = {
  navigation: any;
};

const WIDTH = Dimensions.get('window').width / 1.15;
const Login = ({ navigation }: loginScreenProps) => {
  const { t } = useTranslation();
  const [loader, setLoader] = useState(false);
  const [sliderData, setSliderData] = useState<any>('');
  const [appName, setAppname] = useState<any>();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    GetSliderData();
    requestUserPermission();
  }, []);
  const appVersion = DeviceInfo.getVersion();
  DeviceInfo.getDeviceName().then(deviceName => {
    setAppname(deviceName);
  });

  const device_type = DeviceInfo.getSystemName();
  const GetSliderData = async () => {
    try {
      const res = await requestGetSettings();
      setSliderData(res?.data?.media);
    } catch (error) {
      console.log('Slider Data Response >>>>  ', error);
    }
  };

  const sliderImages = sliderData
    ? sliderData.filter(item => item.collection_name === 'slider_image')
    : [];
  const onSubmitData = async (values: any) => {
    const fcmToken = await AsyncStorage.getItem('fcmToken');
    const apiId = {
      mobile_number: values,
      fcm_token: fcmToken,
      app_version: appVersion,
      device_type: device_type,
      device_name: appName,
    };
    await requestLoginOTP(apiId)
      .then(res => {
        console.log(res, 'red');
        if (res?.status == 'success') {
          navigation.navigate(strings.OTP, {
            mobileno: values,
            data: res?.info,
            sliderData: sliderData,
          });
        } else if (res?.message == 'User not found') {
          navigation.navigate(strings.SIGNUP, {
            mobileno: values,
          });
        } else if (
          res?.message ==
          "Your account is deactivated don't hesitate to get in touch with admin."
        ) {
          const data = {
            heading: 'failed',
            message: 'Your account is inactive please call on helpline no.',
          };
          emitter.emit('alert', data);
        }
        setLoader(false);
      })
      .catch(error => {
        console.log('Login Response >>>>  ', error);
        setLoader(false);
      });
  };
  return (
    <View style={styles.outerloginSafeContain}>
      <SafeAreaView />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardDismissMode="on-drag"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              GetSliderData();
            }}
            tintColor={COLORS.white}
          />
        }>
        <KeyboardAwareScrollView>
          <Formik
            validationSchema={LoginValidationSchema}
            initialValues={{ mobilenumber: '' }}
            onSubmit={async values => {
              setLoader(true);
              setTimeout(() => {
                onSubmitData(values?.mobilenumber);
              }, 2000);
            }}>
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              errors,
              isValid,
              touched,
            }) => {
              return (
                <>
                  <View style={styles.loginSafeContain}>
                    <LinearGradient
                      colors={['#0B2850', '#195BB6']}
                      style={styles.linearContainer}>
                      <SafeAreaView />
                      <View style={styles.mainContainer}>
                        <View style={styles.siginContainer}>
                          <View style={styles.userContainer}>
                            <UserIcon />
                          </View>
                          <Text style={styles.signinText}>{t('SIGN_IN')}</Text>
                        </View>
                        <Language />
                      </View>
                    </LinearGradient>
                    <View>
                      <View style={styles.slider}>
                        <Slider navigation={navigation} data={sliderImages} />
                      </View>
                    </View>
                    <View style={styles.welcomeView}>
                      <View style={styles.textview}>
                        <Text style={styles.welcomeText}>{t('WELCOME')}</Text>
                        <Text style={styles.loginText}>
                          {t('LOGINCONTINUE')}
                        </Text>
                      </View>
                      <View style={styles.textinputBox}>
                        <InputField
                          value={values.mobilenumber}
                          name={t('MOBILE_NUMBER')}
                          setValue={handleChange('mobilenumber')}
                          secure={false}
                          keyboard="numeric"
                          maxLength={30}
                          placeHolder={t('MOBILE_PLACEHOLDER')}
                          formikValue={touched.mobilenumber}
                          formikError={errors.mobilenumber}
                        />
                        {errors.mobilenumber && touched.mobilenumber && (
                          <Text style={styles.errorText}>
                            {errors.mobilenumber}*
                          </Text>
                        )}
                      </View>
                      <SubmitButton
                        title={t('GET_OTP')}
                        pressing={handleSubmit}
                        width={WIDTH}
                        loaderWidthh={50}
                        loader={loader}
                      />
                      <TouchableOpacity onPress={() => { navigation.navigate(strings.LOGIN_EMP)}}
                        style={{alignSelf:'center',marginVertical:14}}>
                        <Text style={{
                          color: COLORS.darkgreen,
                          fontSize: 16,
                          fontFamily: fonts.PoppinsRegular
                        }}>{"Emp & ASC Login"}</Text>
                      </TouchableOpacity>

                      {/* <View style={styles.footer} /> */}
                      <PrivacyContainer
                        number={'+919990828928'}
                        navigation={navigation}
                        title={t('ACCEPT_TERMS')}
                        sliderData={sliderData}
                      />
                    </View>
                  </View>
                </>
              );
            }}
          </Formik>
        </KeyboardAwareScrollView>
      </ScrollView>
    </View>
  );
};

export default Login;
