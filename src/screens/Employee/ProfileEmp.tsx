import {
    View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Platform,
    KeyboardAvoidingView, Image, Keyboard, Modal, PermissionsAndroid, Linking,
    StatusBar
  } from 'react-native'
  import React, { useCallback, useContext, useEffect, useRef, useState } from 'react'
  import Header from '../../component/header/Header'
  import { strings } from '../../utils/strings'
  import SubmitButton from '../../component/ButtonCotainer/SubmitButton'
  import InputField from '../../component/customInput/InputField'
  import { Formik } from 'formik'
  import { ProfileValidationSchema, SignupValidationSchema } from '../../utils/Schema'
  import { styles } from '../ProfileScreen/styles'
  import ImagePicker from 'react-native-image-crop-picker';
  import { AuthContext } from '../../component/auth/AuthContext'
  import { requestDistrict, requestGetPincode, requestPincode, requestState, requestTehsil, requestUpdateProfile, requestgetRetailerList } from '../../services/backend_helper'
  import SingleDropDown from '../../component/SingleSelectDropDown/SingleSelectDropDown'
  import { setUserData } from '../../services/auth_helper'
  import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
  import { API_URL } from '../../services/api_helper'
  import { mediaImage } from '../../utils/misc'
  import emitter from '../../component/emitter/emitter'
  import { useTranslation } from 'react-i18next'
  import { CameraIcon, PhotosIcon } from '../../component/svgImg'
  import { shadowStyle } from '../../style/typography'
  import { useFocusEffect } from '@react-navigation/native'
  import MultiselectDropdown from '../../component/MultiselectDropdown/MultiselectDropdown'
  import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions'
import { COLORS } from '../../style'
  
  
  type ProfileEmpProps = {
    navigation: any
    route: any
  }
  
  const ProfileEmp = ({ navigation, route }: ProfileEmpProps) => {
    const { t } = useTranslation();
    const { userToken, userDetails, setUserDetails }: any = useContext(AuthContext)
    const [loading, setLoading] = useState(false);
    const [profileImage, setProfileImage] = useState<any>();

 
  
    const rightHeaderIcon = () => {
      return (
        <TouchableOpacity style={{ paddingLeft: 20 }} onPress={() => { }}>
          {
            profileImage ? (
              <Image
                source={{
                  uri: profileImage ? profileImage : mediaImage(userDetails?.profile_image)
                }}
                style={styles.profileImage}
              />
            ) : (
              userDetails?.profile_image ? <Image
                source={{
                  uri: mediaImage(userDetails?.profile_image)
                }}
                style={styles.profileImage}
              /> : (
                <Image source={require('../../../assets/image/image.png')}
                  style={styles.profileImage} />
              )
            )
          }
        </TouchableOpacity>
      )
    }
   

  
    
   
    const qrCodeData = userDetails?.mobile
    const lastFourCharacters = qrCodeData.substring(qrCodeData.length - 10)
    let lastTenCharacters = qrCodeData.length != 10 ? lastFourCharacters : qrCodeData;
    return (
      <View style={[styles.Wholecontainer,{backgroundColor:COLORS.offwhite}]}>
        <SafeAreaView style={{flex:1}}>

      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
        <Header
          navigation={navigation}
          centerView={true}
          rightView={true}
          title={t('PROFILE')}
          rightHeaderButton={rightHeaderIcon}
          onBackPress={() => {
            navigation.goBack()
          }}
          leftView={true} />
        <ScrollView style={styles.scrollContainer} keyboardDismissMode='on-drag'>
          <KeyboardAwareScrollView
            onKeyboardWillShow={(frames: Object) => {
            }}>
            <Formik
              validationSchema={ProfileValidationSchema}
              enableReinitialize={true}
              initialValues={{
                name: `${userDetails?.first_name} ${userDetails?.last_name}`,
                shopname: userDetails?.name,
                mobilenumber: lastTenCharacters,
                address: userDetails?.customeraddress?.address1,
                pincode: userDetails?.customeraddress?.zipcode,
                state: userDetails?.customeraddress?.state_id,
                district: userDetails?.customeraddress?.district_id,
                tehsil: userDetails?.customeraddress?.city_id,
                profile: userDetails?.shop_image ? mediaImage(userDetails?.shop_image) : '',
              }}
              onSubmit={async values => {
              }}
            >
              {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldValue }) => {
                return (
                  <>
                    <View style={styles.container}>
                      <View style={styles.mainContainer}>
                        <InputField
                          value={values.name}
                          name={t('NAME')}
                          setValue={handleChange('name')}
                          secure={false}
                          editable={false}
                          placeHolder={strings.ENTER_HERE}
                          formikValue={touched.name}
                          formikError={errors.name}
                        />
                        {errors.name && touched.name &&
                          <Text style={styles.errorText}>
                            {errors.name}*</Text>
                        }
                        <InputField
                          value={`+91 ${values.mobilenumber}`}
                          name={t('NUMBER')}
                          setValue={handleChange('mobilenumber')}
                          secure={false}
                          keyboard='numeric'
                          editable={false}
                          placeHolder={strings.ENTER_HERE}
                          formikValue={touched.mobilenumber}
                          formikError={errors.mobilenumber}
                        />
                        {errors.mobilenumber && touched.mobilenumber &&
                          <Text style={styles.errorText}>
                            {errors.mobilenumber}*</Text>
                        }
                      
                       
                       
                      </View>
                    </View>
                  </>
                )
              }}
            </Formik>
        
          </KeyboardAwareScrollView>
        </ScrollView>
        </SafeAreaView>
      </View>
    )
  }
  
  export default ProfileEmp