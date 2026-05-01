import { View, Text, SafeAreaView,  TouchableOpacity, ScrollView, StatusBar, Animated, Vibration, Platform, Dimensions, Keyboard } from 'react-native'
import React, { useContext,  useState } from 'react'
import { styles } from './styles'
import Header from '../../component/header/Header'
import { strings } from '../../utils/strings'
import { COLORS, ms } from '../../style'
import { EditIcon } from '../../component/svgImg'
import SubmitButton from '../../component/ButtonCotainer/SubmitButton'
import PrivacyContainer from '../../component/privacyContainer/PrivacyContainer'
import { requestLoginOTP, requestVerifyOTP } from '../../services/backend_helper'
import { setUserData } from '../../services/auth_helper'
import { AuthContext } from '../../component/auth/AuthContext'
import { Formik } from 'formik'
import * as Yup from 'yup';
import emitter from '../../component/emitter/emitter'
import { useTranslation } from 'react-i18next'
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
type VerifyOtpProps = {
  navigation: any
  route: any
}
const windowWidth = Dimensions.get('window').width;

const OtpScreen = ({ navigation, route }: VerifyOtpProps) => {
  const { t } = useTranslation();
  const { loginPress }: any = useContext(AuthContext)
  const [mobileNumber, setMobileNumber] = useState<any>(route.params.mobileno)
  let id = route.params.data?.id
  const [loader, setLoader] = useState(false)
  const [shakeAnimation] = useState(new Animated.Value(0));
  const [time, setTime] = React.useState(60);
  const [resendOtp, setResendOtp] = useState<any>(false)
  const [sending, setSending] = useState<any>(false)
  const [value, setValue] = useState<any>('');
  const CELL_COUNT = 4;
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  React.useEffect(() => {

    let interval = setInterval(() => {
      setTime(lastTimerCount => {
        lastTimerCount <= 1 && clearInterval(interval)
        if (lastTimerCount == 1) {
          setResendOtp(true)
        }
        return lastTimerCount - 1
      })

    }, 1000) 
    return () => clearInterval(interval)

  }, [sending]);

  const onSubmitOTP = async (values:any) => {

    await requestVerifyOTP(id, values)
      .then(async res => {
        if (res?.status == "success") {
          const data = { heading: "login", message: 'Login Successfully' }
          emitter.emit("alert", data)
          await setUserData(res?.userinfo)
          loginPress(res)
          console.log("res?.userinfores?.userinfores?.userinfo",res?.userinfo)
        } else {
          console.log(res?.message)
          const data = { heading: "failed", message: res?.message }
          emitter.emit("alert", data)
        }
        setLoader(false)
      })
      .catch(error => {
        console.log('OTP Response >>>>  ', error);
        setLoader(false)
      });
  };

  const handleShakeError = () => {
    Animated.sequence([
      Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 0, duration: 50, useNativeDriver: true })
    ]).start();
    Vibration.vibrate([100, 200, 300, 400]); 
  };
  const resendOtpPress = async () => {
    const apiId = { mobile_number: mobileNumber }
    await requestLoginOTP(apiId)
      .then(async res => {
        setLoader(false)
      })
      .catch(error => {
        console.log('Login Response >>>>  ', error);
        setLoader(false)
      });
  };
  return (
    <View style={styles.safeContainer}>
      <SafeAreaView />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardDismissMode='on-drag' keyboardShouldPersistTaps='handled' > 
        <View style={styles.container}>
          <Header
            navigation={navigation}
            centerView={false}
            title={strings.OTP}
            rightView={false} onBackPress={() => {
              navigation.goBack()
            }} leftView={true} />
          <View style={styles.verificationConatiner}>
            <View style={styles.otpSubHeading}>
              <Text style={styles.verficationText}>{t('VERIFICATION_CODE')}</Text>
              <Text style={styles.enterCodeText}>{t('PLEASE_ENTER_CODE')}</Text>
              <View style={styles.textinputContainer}>
                <View style={styles.textView}>
                  <Text style={styles.innerBox}>{mobileNumber}</Text>
                </View>
                <TouchableOpacity style={styles.editContainer} onPress={() => { navigation.goBack() }}>
                  <EditIcon textColor={COLORS.lightBlue} />
                </TouchableOpacity>
              </View>
            </View>
            <Formik
            validationSchema={Yup.object().shape({
              otp: Yup.string()
                .trim()
                .required('OTP is required')
                .matches(/^\d+$/, 'OTP must contain only digits')
                .length(CELL_COUNT, `Enter ${CELL_COUNT} digits`),
            })}
              enableReinitialize={true}
              initialValues={{ otp: '' }}
              onSubmit={async values => {
                setLoader(true)
                setTimeout(() => {
                  onSubmitOTP(values?.otp)
                }, 1000);
              }}
              
            >
              {({ values, handleChange, handleBlur, handleSubmit, errors, touched }) => (
                <View style={styles.otpTextContainer}>
                  <View style={{ width: windowWidth / 1.4 }}>
                    <CodeField
                      ref={ref}
                      {...props}
                      value={values.otp}
                      onChangeText={(text)=>{
                        if(text?.length == 4){
                          handleChange('otp')(text)
                          Keyboard.dismiss()
                          if (errors?.otp) {
                            handleShakeError()
                          }
                         
                        }else{
                          handleChange('otp')(text)
                        }
                      }}
                      cellCount={CELL_COUNT}
                      rootStyle={styles.codeFieldRoot}
                      keyboardType="number-pad"
                    
                      textContentType="oneTimeCode"
                      renderCell={({ index, symbol, isFocused }) => (
                        <Text
                          key={index}
                          style={[styles.otpTextInput, errors.otp && styles.focusCell]}
                          onLayout={getCellOnLayoutHandler(index)}
                        >
                          {symbol || (isFocused ? <Cursor /> : null)}
                        </Text>
                      )}
                    />
                    {errors.otp &&
                      <Text style={styles.errorText2}>
                        {errors.otp}*
                      </Text>
                    }
                  </View>
                  <View >
                    {
                      resendOtp == true ? (
                        <TouchableOpacity onPress={() => {
                          setTime(60)
                          setResendOtp(false)
                          setSending(true)
                          resendOtpPress()
                        }} style={styles.resendContainer}
                          disabled={values.otp ? true : false}>
                          <Text style={styles.resendCode}>{t('RECEIVE_CODE')} </Text>
                          <Text style={[styles.resendCode, {
                            textDecorationLine: 'underline'
                          }]}>{t('RESEND_CODE')}</Text>
                        </TouchableOpacity>
                      ) : (
                        <Text style={styles.resendCode}>{"Resend-:"} <Text style={styles.resendCode}>{`00:${time}`}</Text> {"seconds"}</Text>
                      )
                    }
                  </View>
                  <View style={styles.bottomView}>
                    <SubmitButton title={t('SUBMIT')} pressing={() => {
                      if (errors?.otp || values?.otp.length == 0) {
                        handleShakeError()
                      }else{
                        handleSubmit()
                      }
                      
                    }} loaderWidthh={50} loader={loader} />
                    <View style={styles.footer} />
                    <PrivacyContainer number={'+919990828928'} navigation={navigation}
                      title={t('ACCEPT_TERMS')} sliderData={route.params.sliderData} />
                  </View>
                </View>
              )}
            </Formik>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

export default OtpScreen