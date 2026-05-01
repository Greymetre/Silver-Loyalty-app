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
  StyleSheet,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { styles } from '../Login/styles';
import LinearGradient from 'react-native-linear-gradient';
import { EyeIcon, EyeOpenIcon, UserIcon } from '../../component/svgImg';
import { strings } from '../../utils/strings';
import Slider from '../../component/slider/Slider';
import InputField from '../../component/customInput/InputField';
import { COLORS, ms } from '../../style';
import SubmitButton from '../../component/ButtonCotainer/SubmitButton';
import PrivacyContainer from '../../component/privacyContainer/PrivacyContainer';
import { Formik } from 'formik';
import { LoginValidationSchema, LoginValidationSchemaEmp } from '../../utils/Schema';
import Language from '../../component/language/LanguageDropdown';
import {
  requestGetSettings,
  requestLoginEmp,
  requestLoginOTP,
  requestLoginSvc,
} from '../../services/backend_helper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { requestUserPermission } from '../../services/pushnotification_helper';
import DeviceInfo from 'react-native-device-info';
import emitter from '../../component/emitter/emitter';
import { fonts, height } from '../../utils/misc';
import { setUserData } from '../../services/auth_helper';
import { AuthContext } from '../../component/auth/AuthContext';

type loginScreenProps = {
  navigation: any;
};

const WIDTH = Dimensions.get('window').width / 1.15;
const LoginEmp = ({ navigation }: loginScreenProps) => {
  const { t } = useTranslation();
  const [loader, setLoader] = useState(false);
  const [sliderData, setSliderData] = useState<any>('');
  const [appName, setAppname] = useState<any>();
  const [refreshing, setRefreshing] = useState(false);
  const { loginPress }: any = useContext(AuthContext)
  const [showPassword, setShowPassword] = useState(false);


  const [selectedOption, setSelectedOption] = useState<string>("Employee");

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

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
      username: values?.username,
      password: values?.password,
      fcm_token: fcmToken,
      app_version: appVersion,
      device_type: device_type,
      device_name: appName,
    };
    console.log("Value", apiId);
    await requestLoginEmp(apiId)
      .then(res => {
        console.log(res, 'res');
        if (res?.status == 'success') {
          const data = { heading: "login", message: 'Login Successfully' }
          emitter.emit("alert", data)
          setUserData(res?.userinfo)
          loginPress(res)
        } else if (
          res?.message ==
          "Your account is deactivated don't hesitate to get in touch with admin."
        ) {
          const data = {
            heading: 'failed',
            message: 'Your account is inactive please call on helpline no.',
          };
          emitter.emit('alert', data);
        } else if (res?.status == 'error') {
          console.log("ERROR",res?.message)
          const data = { heading: "failed", message: `${res?.message}` }
          emitter.emit("alert", data)
        }
        setLoader(false);
      })
      .catch(error => {
        console.log('Login Response >>>>  ', error);
        setLoader(false);
      });
  };



  const onSubmitServiceData = async (values: any) => {
    const fcmToken = await AsyncStorage.getItem('fcmToken');
    const apiId = {
      mobile_number: values?.username,
      password: values?.password,
    };
 
    console.log("Value", apiId);

    await requestLoginSvc(apiId)
      .then(res => {
        console.log(res, 'res');
        if (res?.status == 'success') {
          const data = { heading: "login", message: 'Login Successfully' }
          emitter.emit("alert", data)
          setUserData(res?.userinfo)
          loginPress(res)
        } else if (
          res?.message ==
          "Your account is deactivated don't hesitate to get in touch with admin."
        ) {
          const data = {
            heading: 'failed',
            message: 'Your account is inactive please call on helpline no.',
          };
          emitter.emit('alert', data);
        } else if (res?.status == 'error') {
          console.log("ERROR",res?.message)
          const data = { heading: "failed", message: `${res?.message}` }
          emitter.emit("alert", data)
        }
        console.log("res",res)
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
        <KeyboardAwareScrollView contentContainerStyle={{paddingBottom:'10%'}}>

          <Formik
            validationSchema={LoginValidationSchemaEmp}
            initialValues={{ mobilenumber: '', password: '' }}
            onSubmit={async values => {
              console.log(values, 'ss');
              // setLoader(true)
              const apiData = {
                username: values?.mobilenumber,
                password: values?.password,
              };
              console.log("SUBMIT", apiData)
              if(selectedOption=='Employee'){
                onSubmitData(apiData)
              }else{
                onSubmitServiceData(apiData)
              }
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
                    <View style={[styles.welcomeView, {
                      marginTop: 15
                    }]}>
                      <View style={styles.textview}>
                        <Text style={styles.welcomeText}>{t('WELCOME')}</Text>
                        <Text style={styles.loginText}>
                          {t('LOGINCONTINUE')}
                        </Text>
                      </View>


                      <View style={styles1.row}>
                        <TouchableOpacity onPress={() => setSelectedOption('Employee')}
                          style={[styles1.tabView, { backgroundColor: selectedOption === 'Employee' ?'#15417E': '#D8D8D8' }]}>
                          <Text style={[styles1.tabText, { color:selectedOption === 'Employee'?'#FFFFFF': '#15417E'}]}  >
                            Employee
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setSelectedOption('serviceCenter')}
                          style={[styles1.tabView, { backgroundColor: selectedOption === 'serviceCenter' ?'#15417E': '#D8D8D8' }]}>
                          <Text style={[styles1.tabText, { color: selectedOption === 'serviceCenter' ? '#FFFFFF': '#15417E'}]}  >
                            Service Center
                          </Text>
                        </TouchableOpacity>
                      </View>


                      <View style={[styles.textinputBox, { marginVertical: 0 }]}>
                        <InputField
                          value={values.mobilenumber}
                          name={t('ENTER_USRENAME')}
                          setValue={handleChange('mobilenumber')}
                          secure={false}
                          keyboard="numeric"
                          maxLength={30}
                          placeHolder={t('USRENAME_PLACEHOLDER')}
                          formikValue={touched.mobilenumber}
                          formikError={errors.mobilenumber}
                        />
                        {errors.mobilenumber && touched.mobilenumber && (
                          <Text style={styles.errorText}>
                            {errors.mobilenumber}*
                          </Text>
                        )}
                      </View>
                      <View style={[styles.textinputBox, { marginVertical: 0, marginBottom: 20 }]}>
                        <InputField
                          value={values.password}
                          name={t('ENTER_PASSWORD')}
                          setValue={handleChange('password')}
                          keyboard="default"
                          maxLength={20}
                          placeHolder={t('PASSWORD_PLACEHOLDER')}
                          formikValue={touched.password}
                          formikError={errors.password}
                          secure={!showPassword}
                        />

                        <TouchableOpacity
                          style={{
                            position: 'absolute',
                            right: 10,
                            top: 55
                          }}
                          onPress={togglePasswordVisibility}
                          accessibilityLabel={
                            showPassword ? 'Hide password' : 'Show password'
                          }>
                          {!showPassword ? <Image
                            source={require('../../../assets/image/showicon.png')}
                            style={{
                              width: 18,
                              height: 18,
                              marginLeft: 10
                            }}
                          /> : <Image
                            source={require('../../../assets/image/hideicon.png')}
                            style={{
                              width: 18,
                              height: 18,
                              marginLeft: 10
                            }}
                          />}
                        </TouchableOpacity>
                        {errors.password && (
                          <Text style={styles.errorText}>
                            {errors.password}*
                          </Text>
                        )}
                      </View>
                      <SubmitButton
                        title={t('LOGIN')}
                        pressing={handleSubmit}
                        width={WIDTH}
                        loaderWidthh={50}
                        loader={loader}
                      />
                      <TouchableOpacity onPress={() => { navigation.navigate(strings.LOGIN) }}
                        style={{ alignSelf: 'center', marginTop: 14 }}>
                        <Text style={{
                          color: COLORS.darkgreen,
                          fontSize: 16,
                          fontFamily: fonts.PoppinsRegular
                        }}>{"Customer Login"}</Text>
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


const styles1 = StyleSheet.create({
  row: {
    flexDirection: 'row',
    width: '92%',
    marginTop: 10,
    justifyContent: 'space-between',
    backgroundColor: '#D8D8D8',
    borderRadius: 100,
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: '2%'
  },
  tabView: {
    borderRadius: 30,
    paddingVertical: 6,
    marginVertical: 5,
    width: '50%'
  },
  tabText: {
    fontSize: 16,
    fontFamily: fonts.PoppinsMedium,
    textAlign: 'center',
  }
})

export default LoginEmp;
