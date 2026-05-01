import {
  View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Platform,
  KeyboardAvoidingView, Image, Keyboard, Modal, PermissionsAndroid, Linking
} from 'react-native'
import React, { useCallback, useContext, useEffect, useRef, useState } from 'react'
import Header from '../../component/header/Header'
import { strings } from '../../utils/strings'
import SubmitButton from '../../component/ButtonCotainer/SubmitButton'
import InputField from '../../component/customInput/InputField'
import { Formik } from 'formik'
import { ProfileValidationSchema, SignupValidationSchema } from '../../utils/Schema'
import { styles } from './styles'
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


type ProfileScreenProps = {
  navigation: any
  route: any
}

const ProfileScreen = ({ navigation, route }: ProfileScreenProps) => {
  const { t } = useTranslation();
  const { userToken, userDetails, setUserDetails }: any = useContext(AuthContext)
  const [pic, setPic] = useState<any>();
  const [loading, setLoading] = useState(false);
  const [profileImage, setProfileImage] = useState<any>();
  // console.log(userDetails,'userDetails')
  const [stateData, setStateData] = useState<any>([]);
  const [selectedState, setSelectedState] = useState<any>(userDetails?.customeraddress?.state_id);
  const [districtData, setDistrictData] = useState<any>([]);
  const [selectedDistrict, setSelectedDistrict] = useState<any>(userDetails?.customeraddress?.district_id);
  const [tehsilData, setTehsilData] = useState<any>([]);
  const [selectedTehsil, setSelectedTehsil] = useState<any>(userDetails?.customeraddress?.city_id);
  const [modalVisible, setModalVisible] = useState(false);
  const [imageData, setImageData] = useState<any>()
  const [distributorData, setDistributorData] = useState<any>([]);
  const [pincodeData, setPincodeData] = useState<any>([]);
  const matchingPincode = pincodeData.find(item => item.pincode == userDetails?.customeraddress?.zipcode);
  if (matchingPincode) {
    // setSelectedPincodeValue(matchingPincode?.pincode_id)
    // handleChange('pincode')(matchingPincode?.pincode);
  } else {
    console.log('No matching pincode found');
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
          setModalVisible(false)
          takePhotoFromCamera(imageData)
        } else if (res === RESULTS.DENIED || res === RESULTS.BLOCKED) {
          console.log("Permission denied or blocked");
          setModalVisible(false)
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
          takePhotoFromCamera(imageData)
          setModalVisible(false)
        } else {
          console.log('Android camera permission denied');
          setShow1(true);
        }
      } catch (error) {
        console.error("Error requesting Android camera permission:", error);
      }
    }
  };
  const [selectedPincodeValue, setSelectedPincodeValue] = useState<any>();
  useEffect(() => {
    console.log(matchingPincode?.pincode_id, '77')
    setSelectedPincodeValue(matchingPincode?.pincode_id)
  }, [])

  const [selectedDistributorName, setSelectedDistributorName] = useState<any>(
    userDetails?.getparentdetail?.map((item: any) => item.parent_id) || []
  );

  const renderItem = (item, selected) => {
    return (
      <View style={[styles.item, { backgroundColor: selected == true ? '#15417E' : 'white' }]}>
        <Text style={[styles.selectedTextStyle, { color: selected == true ? '#fff' : '#0D3E51', }]}>{item.label}</Text>
      </View>
    );
  };

  
  const rightHeaderIcon = () => {
    return (
      <TouchableOpacity style={{ paddingLeft: 20 }} onPress={() => {
        setModalVisible(true)
        setImageData({ type: 1, width: 44, height: 44 });
      }}>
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
                // uri: mediaImage(userDetails?.profile_image)
                uri:userDetails?.profile_image.includes('silver.fieldkonnect.io') ? userDetails?.profile_image : mediaImage(userDetails?.profile_image)
              }}
              style={styles.profileImage}
            /> : (
              <Image source={require('../../../assets/image/image.png')}
                style={styles.profileImage} />
            )
          )
        }

        <View style={[styles.editContainer, shadowStyle]}>
          <Image source={require('../../../assets/image/Edit.png')}
            style={styles.editImage} />
        </View>
      </TouchableOpacity>
    )
  }
  const takePhotoFromLibray = (imageData: any) => {
    const { type, width, height, imageValue } = imageData;
    setTimeout(() => {
      ImagePicker.openPicker({
        cropping: false,
      }).then(image => {
        if (type == 1) {
          setProfileImage(image?.path)
        } else if (type == 2) {
          setPic(image?.path)
          imageValue('profile', `${image.path}`)
        }
      });
    }, 500);
  }
  const takePhotoFromCamera = (imageData: any) => {
    const { type, width, height, imageValue } = imageData;
    setTimeout(() => {
      ImagePicker.openCamera({
        cropping: false
      }).then(image => {
        if (type == 1) {
          setProfileImage(image?.path)
        } else if (type == 2) {
          setPic(image?.path)
          imageValue('profile', `${image.path}`)
        }
      });
    }, 500);
  }

  useEffect(() => {
    stateGet()
    districtGet()
    tehsilGet()
    GetPincode()
  }, [])
  useFocusEffect(
    useCallback(() => {
      if (userDetails?.customertype == 2 || userDetails?.customertype == 5) {
        GetRetailerData()
      }
    }, [userDetails?.customertype])
  )
  useFocusEffect(
    useCallback(() => {
      if (userDetails?.customeraddress?.zipcode) {
        pinCodeGet(userDetails?.customeraddress?.zipcode)
      }
    }, [userDetails?.customertype])
  )
  const GetPincode = async () => {
    try {
      const res = await requestGetPincode();
      if (res?.status == 'success') {
        setPincodeData(res?.data)
      }
    } catch (error) {
      console.log('Pin code Data Response >>>>  ', error?.message);
    }
  };
  const GetRetailerData = async () => {
    try {
      await fetch(`${API_URL}/api/getRetailerList`, {
        method: "GET",
        headers: {
          'Accept': "application/json",
          'Content-Type': "application/json",
          'Authorization': userToken
        },
      }).then(res => res.json())
        .then(async (resData) => {
          // console.log(resData, 'kk')
          setDistributorData(resData?.data)
        })
    } catch (error) {
      console.log("err", error)
    }
  }
  console.log(selectedState, 'kk')
  const pinCodeGet = async (values: any, handleChange?: any) => {
    await requestPincode(values)
      .then(res => {
        // console.log(res, 'jkk')
        setSelectedState(res?.data?.state_id);
        setSelectedDistrict(res?.data?.district_id);
        setSelectedTehsil(res?.data?.city_id);
        // if (res?.dis_data) {
        //   setDistributorData(res?.dis_data);
        // }
        // Update formik values directly
        if (handleChange) {
          handleChange('state')(res?.data?.state_name);
          handleChange('district')(res?.data?.district_name);
          handleChange('tehsil')(res?.data?.city_name);
        }
      })
      .catch(error => {
        console.log('Pin code Response >>>>  ', error);
      });
  };
  const stateGet = async () => {
    await requestState()
      .then(res => {
        setStateData(res.data)

      })
      .catch(error => {
        console.log('State Response >>>>  ', error);
      });
  };
  const districtGet = async (value?: any) => {
    const stateId = value === undefined ? '' : value;
    await requestDistrict(stateId)
      .then(res => {
        setDistrictData(res.data)
        console.log(res, 'disss')
        if (res?.dis_data) {
          setDistributorData(res?.dis_data);
        }
      })
      .catch(error => {
        console.log('District Response >>>>  ', error);
      });
  };
  const tehsilGet = async (value?: any) => {
    const districtID = value === undefined ? '' : value;
    await requestTehsil(districtID)
      .then(res => {
        setTehsilData(res.data)
      })
      .catch(error => {
        console.log('District Response >>>>  ', error);
      });
  };
  const handleStateList = (selected: any) => {
    console.log('selected', selected)
    if (selected && selected.label && selected.value) {
      setSelectedState(selected.value);
      districtGet(selected.value)
    }
  };
  const handleDistrictList = (selected: any) => {
    if (selected && selected.label && selected.value) {
      setSelectedDistrict(selected.value);
      tehsilGet(selected.value)
    }
  };
  const handleTehsilList = (selected: any) => {
    if (selected && selected.label && selected.value) {
      setSelectedTehsil(selected.value);
    }
  };
  const handlepincodeData = (selected: any) => {
    if (selected && selected.label && selected.value) {
      setSelectedPincodeValue(selected?.value);
    }
  };
  const submitProfile = async (values: any) => {
    if (profileImage == undefined && userDetails?.profile_image == null) {
      const data = { heading: "failed", message: 'Profile image is mandatory' }
      emitter.emit("alert", data)
      setLoading(false)
    } else {
      const data: any = {
        id: userDetails?.id,
        first_name: values.name,
        name: values.shopname,
        // zipcode: values.pincode,
        address1: values.address,
        state_id: selectedState,
        district_id: selectedDistrict,
        city_id: selectedTehsil,
        image: pic,
        token: userToken,
        profileImage: profileImage,
        parent_id: selectedDistributorName,
      }

      try {

        setLoading(true)
        await requestUpdateProfile(data)
          .then(async (res: any) => {
            console.log(res, 'res')
            setLoading(false)
            if (res?.status == 'success') {
              const data = { heading: "login", message: res?.message }
              emitter.emit("alert", data)
              await setUserData(res?.data)
              setUserDetails(res?.data)
            }
            navigation.goBack()
          }
          )
      } catch (error) {
        setLoading(false)
        const data = { heading: "failed", message: error?.message }
        emitter.emit("alert", data)
        console.log("Login response: ", error?.message);
      }
    }
  }
  const qrCodeData = userDetails?.mobile
  const lastFourCharacters = qrCodeData.substring(qrCodeData.length - 10)
  let lastTenCharacters = qrCodeData.length != 10 ? lastFourCharacters : qrCodeData;
  console.log(userDetails?.shop_image, 'userDetails?.shop_image')
  return (
    <View style={styles.Wholecontainer}>
      <SafeAreaView />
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
              // profile: userDetails?.shop_image ? userDetails?.shop_image.include('silverfieldkonnect.io') ? userDetails?.shop_image :
              //   mediaImage(userDetails?.shop_image) : '',
              profile: userDetails?.shop_image
                ? userDetails.shop_image.includes('silver.fieldkonnect.io')
                  ? userDetails.shop_image
                  : mediaImage(userDetails.shop_image)
                : ''

            }}
            onSubmit={async values => {
              console.log('red', values)
              setLoading(true)
              submitProfile(values)
              // navigation.navigate(strings.BOTTOMTAB)
            }}
          >
            {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldValue }) => {
              return (
                <>
                  <View style={styles.container}>
                    <View style={styles.mainContainer}>
                      <TouchableOpacity onPress={() => {
                        setModalVisible(true)
                        setImageData({ type: 2, width: 340, height: 180, imageValue: setFieldValue, });
                      }}>
                        {
                          userDetails?.shop_image ? (
                            <Image
                              source={{
                                uri: pic ? pic : values?.profile
                              }}
                              style={styles.image}
                              resizeMode='contain'
                            />
                          ) : (
                            <Image source={pic ?
                              { uri: pic } : require('../../../assets/image/profileImage.png')}
                              style={styles.image} />
                          )
                        }
                        <TouchableOpacity style={[styles.editContainer2, shadowStyle]} onPress={() => {
                          setModalVisible(true)
                          setImageData({ type: 2, width: 340, height: 180, imageValue: setFieldValue, });
                        }}>
                          <Image source={require('../../../assets/image/Edit.png')}
                            style={styles.editImage2} />
                        </TouchableOpacity>
                      </TouchableOpacity>
                      {errors.profile && touched.profile && (
                        <Text style={styles.errorText2}>{errors.profile}</Text>
                      )}
                      <InputField
                        value={values.shopname}
                        name={t('SHOP_NAME')}
                        setValue={handleChange('shopname')}
                        secure={false}
                        placeHolder={strings.ENTER_HERE}
                        formikValue={touched.shopname}
                        formikError={errors.shopname}
                      />
                      {errors.shopname && touched.shopname &&
                        <Text style={styles.errorText}>
                          {errors.shopname}*</Text>
                      }
                      <InputField
                        value={values.name}
                        name={t('NAME')}
                        setValue={handleChange('name')}
                        secure={false}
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
                      <InputField
                        value={values.address}
                        name={t('ADDRESS')}
                        setValue={handleChange('address')}
                        secure={false}
                        placeHolder={strings.ENTER_HERE}
                        formikValue={touched.address}
                        formikError={errors.address}
                      />
                      {errors.address && touched.address &&
                        <Text style={styles.errorText}>
                          {errors.address}*</Text>
                      }
                      <SingleDropDown
                        label={t('PIN_CODE')}
                        data={pincodeData && pincodeData.map((item) => ({
                          value: item.pincode_id,
                          label: item.pincode,


                        }))}
                        value={selectedPincodeValue ? selectedPincodeValue : matchingPincode?.pincode_id}
                        onChange={(item) => {
                          handlepincodeData(item)
                          if (item.label) {
                            handleChange('pincode')(item.label);
                            pinCodeGet(item.label, handleChange);
                            Keyboard.dismiss();
                          } else {
                            setSelectedState('');
                            setSelectedDistrict('');
                            setSelectedTehsil('');
                            handleChange('state')('');
                            handleChange('district')('');
                            handleChange('tehsil')('');
                          }
                        }}
                        maxHeight={300}
                        placeHolder={t('ENTER_HERE')}
                        name={t('PIN_CODE')}
                        renderItem={renderItem}
                        searchPlaceholder='Search...'
                        formikValue={touched.tehsil}
                        formikError={errors.tehsil}
                        manualPincode={'Select Pin Code'}
                      />
                      {errors.pincode && touched.pincode &&
                        <Text style={styles.errorText}>
                          {errors.pincode}*</Text>
                      }
                      <SingleDropDown
                        label={t('STATE')}
                        data={stateData && stateData.map((item) => ({
                          value: item.state_id,
                          label: item.state_name,
                        }))}
                        value={selectedState}
                        onChange={item => {
                          handleStateList(item)
                          handleChange('state')(item.label);
                        }}
                        maxHeight={300}
                        placeHolder={strings.ENTER_HERE}
                        name={t('STATE')}
                        renderItem={renderItem}
                        searchPlaceholder='Search...'
                        formikValue={touched.state}
                        formikError={errors.state}
                      />

                      {errors.state && touched.state &&
                        <Text style={styles.errorText}>
                          {errors.state}*</Text>
                      }
                      <SingleDropDown
                        data={districtData && districtData.map((item) => ({
                          value: item.district_id,
                          label: item.district_name,
                        }))}
                        value={selectedDistrict}
                        onChange={item => {

                          handleDistrictList(item)
                          handleChange('district')(item.label);
                        }}
                        label={t('DISTRICT')}
                        maxHeight={300}
                        renderItem={renderItem}
                        placeHolder={strings.ENTER_HERE}
                        name={t('DISTRICT')}
                        searchPlaceholder='Search...'
                        formikValue={touched.district}
                        formikError={errors.district}
                      />
                      {errors.district && touched.district &&
                        <Text style={styles.errorText}>
                          {errors.district}*</Text>
                      }
                      <SingleDropDown
                        label={t('TEHSIL')}
                        data={tehsilData && tehsilData.map((item) => ({
                          value: item.city_id,
                          label: item.city_name,
                        }))}
                        value={selectedTehsil}
                        onChange={item => {
                          handleTehsilList(item)
                          handleChange('tehsil')(item.label);
                        }}
                        maxHeight={300}
                        renderItem={renderItem}
                        placeholder={t('TEHSIL_PLACEHOLDER')}
                        name={t('TEHSIL')}
                        searchPlaceholder='Search...'
                        formikValue={touched.tehsil}
                        formikError={errors.tehsil}
                      />

                      {errors.tehsil && touched.tehsil &&
                        <Text style={styles.errorText}>
                          {errors.tehsil}*</Text>
                      }
                      {userDetails?.customertype == 2 || userDetails?.customertype == 5 ? (
                        <>
                          <View style={{ paddingVertical: 16, }}>
                            <MultiselectDropdown
                              label={'Distributor Name'}
                              data={distributorData && distributorData.map((item) => ({
                                value: item.id,
                                label: item.name,
                              }))}
                              value={selectedDistributorName}
                              onChange={(selectedIds: any) => {
                                setSelectedDistributorName(selectedIds);
                              }}
                              renderItem={renderItem}
                              name={'Distributor Name'}
                              searchPlaceholder='Search...'
                              placeholder={'Select Distributor name'}
                            />
                          </View>
                        </>
                      ) : null}
                      <View style={styles.footer} >
                        <SubmitButton
                          title={t('SUBMIT')} pressing={handleSubmit} width={"100%"} loaderWidthh={50} loader={loading} />
                      </View>
                    </View>
                  </View>
                </>
              )
            }}
          </Formik>
          <Modal
            visible={modalVisible}
            // animationType="slide"
            transparent={true}
          >
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                <TouchableOpacity onPress={() => {
                  getCamera()

                }} style={styles.camera}>
                  <CameraIcon />
                  <Text style={styles.optionText}>Camera</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {
                  setModalVisible(false)
                  takePhotoFromLibray(imageData)

                }} style={styles.camera}>
                  <PhotosIcon />
                  <Text style={styles.optionText}>Gallery</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setModalVisible(false)} style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
          <Modal
            animationType='fade'
            transparent={true}
            visible={show1}>
            <View style={styles.modal}>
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
        </KeyboardAwareScrollView>
      </ScrollView>
    </View>
  )
}

export default ProfileScreen