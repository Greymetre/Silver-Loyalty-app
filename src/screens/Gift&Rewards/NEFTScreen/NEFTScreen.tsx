import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Image, KeyboardAvoidingView, Platform, Dimensions, RefreshControl } from 'react-native'
import React, { useContext, useEffect, useRef, useState } from 'react'
import { styles } from './styles'
import Header from '../../../component/header/Header'
import { strings } from '../../../utils/strings'
import Textinput from '../../../component/customInput/Textinput'
import SubmitButton from '../../../component/ButtonCotainer/SubmitButton'
import { COLORS, ms } from '../../../style'
import { Formik } from 'formik'
import { accountValidation } from '../../../utils/Schema'
import PrivacyContainer from '../../../component/privacyContainer/PrivacyContainer'
import { AuthContext } from '../../../component/auth/AuthContext'
import { requestBankDetail } from '../../../services/backend_helper'

type NEFTScreenProps = {
  navigation: any
  route: any
}
const WIDTH = Dimensions.get('window').width / 1.15
const NEFTScreen = ({ navigation, route }: NEFTScreenProps) => {
  const rightHeaderIcon = () => {
    return (
      <View style={{ paddingLeft: 40 }} />
    )
  }
  const [loader, setLoader] = useState(false)
  const { userToken, userDetails }: any = useContext(AuthContext)
  const [bankDetail, setBankDetail] = useState<any>('')
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    BankDetailData()
  }, [])

  const BankDetailData = async () => {
    const apiId = { id: userDetails?.id }
    try {
      const res = await requestBankDetail(apiId);
      console.log(res, '11')
      if (res?.status == "success") {
        setBankDetail(res?.data)
      }
      setLoader(false)
    } catch (error) {
      setLoader(false)
      console.log('Bank Detail Data Response >>>>  ', error);
    }
  };
  console.log(bankDetail?.bank_details?.status, '55')
  return (
    <View style={styles.container}>
      <SafeAreaView />
      <Header
        navigation={navigation}
        centerView={true}
        title={strings.NEFT_REDEMPTION}
        rightHeaderButton={rightHeaderIcon}
        rightView={true} onBackPress={() => {
          navigation.goBack()
        }} leftView={true} />
      <KeyboardAvoidingView style={{ flex: 1, backgroundColor: COLORS.offwhite }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={35} >
        <ScrollView contentContainerStyle={{
          flexGrow: 1,
          backgroundColor: COLORS.offwhite
        }} keyboardDismissMode='on-drag'
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                BankDetailData();
              }} tintColor={COLORS.black}
            />
          }>
          <Formik
            validationSchema={accountValidation}
            enableReinitialize={true}
            initialValues={{
              holderName: bankDetail?.bank_details?.account_holder,
              accountNo: bankDetail?.bank_details?.account_number,
              ifsc: bankDetail?.bank_details?.ifsc_code,
              bankName: bankDetail?.bank_details?.bank_name,
            }}
            onSubmit={async values => {
              setLoader(true)
              setTimeout(() => {
                navigation.navigate(strings.NEFTNEXT, {
                  data: bankDetail
                })
                setLoader(false)
              }, 2000);

            }}
          >
            {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, }) => {
              return (
                <>
                  <View style={styles.innercontainer}>

                    <View style={styles.mainContainer}>
                      <View style={styles.textContainer}>
                        <Text style={styles.tagName}>{strings.ACCOUNT_HOLDER_NAME}</Text>
                        {
                          bankDetail?.bank_details?.status == 1 && <Text style={styles.verifiedText}>{strings.VERIFIED}</Text>
                        }
                      </View>
                      <Textinput
                        value={values.holderName}
                        setValue={handleChange('holderName')}
                        secure={false}
                        formikValue={touched.holderName}
                        formikError={errors.holderName}
                        placeHolder={strings.ENTER_HERE}
                      />
                      {errors.holderName && touched.holderName &&
                        <Text style={styles.errorText}>
                          {errors.holderName}*</Text>
                      }
                      <Text style={styles.tagName}>{strings.ACCOUNT_NUMBER}</Text>
                      <Textinput
                        value={values.accountNo}
                        setValue={handleChange('accountNo')}
                        secure={false}
                        keyboard='numeric'
                        formikValue={touched.accountNo}
                        formikError={errors.accountNo}
                        placeHolder={strings.ENTER_HERE}
                      />
                      {errors.accountNo && touched.accountNo &&
                        <Text style={styles.errorText}>
                          {errors.accountNo}*</Text>
                      }
                      <Text style={styles.tagName}>{strings.IFSC_CODE}</Text>
                      <Textinput
                        value={values.ifsc}
                        setValue={handleChange('ifsc')}
                        secure={false}
                        formikValue={touched.ifsc}
                        formikError={errors.ifsc}
                        placeHolder={strings.ENTER_HERE}
                      />
                      {errors.ifsc && touched.ifsc &&
                        <Text style={styles.errorText}>
                          {errors.ifsc}*</Text>
                      }
                      <Text style={styles.tagName}>{strings.BANK_NAME}</Text>
                      <Textinput
                        value={values.bankName}
                        setValue={handleChange('bankName')}
                        secure={false}
                        formikValue={touched.bankName}
                        formikError={errors.bankName}
                        placeHolder={strings.ENTER_HERE}
                      />
                      {errors.bankName && touched.bankName &&
                        <Text style={styles.errorText}>
                          {errors.bankName}*</Text>
                      }
                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 10 }}>
                        <Image source={require('../../../../assets/image/security.png')} style={styles.secureImage}
                          resizeMode='stretch' />
                        <Text style={styles.secureText}>This information is secure</Text>
                      </View>
                      <View style={{ marginVertical: 15 }}>
                        <SubmitButton title={strings.VERFIED_NEXT}
                          pressing={handleSubmit} width={WIDTH} loaderWidthh={50} loader={loader} />
                      </View>
                    </View>
                    <View style={{
                      justifyContent: 'flex-end', flex: 1, marginBottom: ms(8)
                    }}>
                      <PrivacyContainer number={'+919990828928'} />
                    </View>

                  </View>
                  <View style={{ height: 50 }} />
                </>
              )
            }}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}

export default NEFTScreen