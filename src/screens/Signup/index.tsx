import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Platform, KeyboardAvoidingView, Keyboard, Image, FlatList, ActivityIndicator, Animated } from 'react-native'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { styles } from './styles'
import Header from '../../component/header/Header'
import { strings } from '../../utils/strings'
import { COLORS, ms } from '../../style'
import { CloseIcon, CrossIcon, EditIcon, UserIcon } from '../../component/svgImg'
import SubmitButton from '../../component/ButtonCotainer/SubmitButton'
import PrivacyContainer from '../../component/privacyContainer/PrivacyContainer'
import InputField from '../../component/customInput/InputField'
import { Formik } from 'formik'
import { SignupValidationSchema } from '../../utils/Schema'
import SingleDropDown from '../../component/SingleSelectDropDown/SingleSelectDropDown'
import { requestCustomerType, requestDistrict, requestGetPincode, requestPincode, requestSignup, requestState, requestTehsil, requestgetRetailerList } from '../../services/backend_helper'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { useTranslation } from 'react-i18next'
import emitter from '../../component/emitter/emitter'
import { useFocusEffect } from '@react-navigation/native'
import MultiselectDropdown from '../../component/MultiselectDropdown/MultiselectDropdown'
import { API_URL } from '../../services/api_helper'
import AsyncStorage from '@react-native-async-storage/async-storage'
import DeviceInfo from 'react-native-device-info';

import Modal from 'react-native-modal';

type SignupScreenProps = {
  navigation: any
  route: any
}
const data = [
  { label: 'Item 1', value: '1' },
  { label: 'Item 2', value: '2' },
  { label: 'Item 3', value: '3' },
  { label: 'Item 4', value: '4' },
  { label: 'Item 5', value: '5' },
  { label: 'Item 6', value: '6' },
  { label: 'Item 7', value: '7' },
  { label: 'Item 8', value: '8' },
];
const SignupScreen = ({ navigation, route }: SignupScreenProps) => {
  const { t } = useTranslation();
  const rightHeaderIcon = () => {
    return (
      <View style={styles.siginContainer}>
        <View style={styles.userContainer}>
          <UserIcon />
        </View>
        <Text style={styles.signinText}>{t('SIGN_IN')}</Text>
      </View>
    )
  }

  const [loader, setLoader] = useState(false);
  const [stateData, setStateData] = useState<any>([]);
  const [customerTypeData, setCustomerTypeData] = useState<any>([]);
  const [distributorData, setDistributorData] = useState<any>([]);
  const [selectedState, setSelectedState] = useState<any>([]);
  const [districtData, setDistrictData] = useState<any>([]);
  const [selectedDistrict, setSelectedDistrict] = useState<any>([]);
  const [tehsilData, setTehsilData] = useState<any>([]);
  const [selectedTehsil, setSelectedTehsil] = useState<any>([]);
  const [selectedCustomerType, setSelectedCustomerType] = useState<any>([]);
  const [selectedDistributorName, setSelectedDistributorName] = useState<any[]>([]);
  const [appName, setAppname] = useState<any>()
  const [pincodeData, setPincodeData] = useState<any>([]);
  const [selectedPincodeValue, setSelectedPincodeValue] = useState<any>();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [search, setSearch] = useState<any>('');
  const [isFetching, setIsFetching] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedDistributor, setSelectedDistributor] = useState<any>(null);
  const [keyboardOffset, setKeyboardOffset] = useState(0);
  const animatedModalPosition = useRef(new Animated.Value(0)).current;
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMoreData, setHasMoreData] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedUsers, setSelectedUsers] = useState<any[]>([]);
  const [selectedTagUsers, setSelectedTagUsers] = useState<any[]>([]);

  useEffect(() => {
    stateGet()
    districtGet()
    tehsilGet()
    CutomerTypeData()
    GetPincode()
  }, [])
  useFocusEffect(
    useCallback(() => {
      if (selectedCustomerType == 2 || selectedCustomerType == 5) {
        GetRetailerData()
      }
    }, [selectedCustomerType])
  )

  const pinCodeGet = async (values: any, handleChange: any) => {
    console.log(values)
    await requestPincode(values)
      .then(res => {
        console.log(res, 'jkk')
        setSelectedState(res?.data?.state_id);
        setSelectedDistrict(res?.data?.district_id);
        setSelectedTehsil(res?.data?.city_id);
        // if (res?.dis_data) {
        //   setDistributorData(res?.dis_data);
        // }
        // Update formik values directly
        handleChange('state')(res?.data?.state_name);
        handleChange('district')(res?.data?.district_name);
        handleChange('tehsil')(res?.data?.city_name);
      })
      .catch(error => {
        console.log('Pin code Response >>>>  ', error);
      });
  };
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
  const CutomerTypeData = async () => {
    try {
      const res = await requestCustomerType();
      setCustomerTypeData(res?.data)
    } catch (error) {
      console.log('Customer Type List Data Response >>>>  ', error);
    }
  };
  // const GetRetailerData = async () => {
  //   try {
  //     await fetch(`${API_URL}/api/getRetailerList`, {
  //       method: "GET",
  //       headers: {
  //         'Accept': "application/json",
  //         'Content-Type': "application/json",
  //       },
  //     }).then(res => res.json())
  //       .then(async (resData) => {
  //         setDistributorData(resData?.data)
  //       })
  //   } catch (error) {
  //     console.log("err", error)
  //   }
  // }
  const GetRetailerData = async (page = 1) => {
    if (page === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }
    try {
      const response = await fetch(`${API_URL}/api/getRetailerList?pageSize=${pageSize}&page=${page}&search=${search}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });
      const resData = await response.json();
      if (resData?.data?.length > 0) {
        // console.log('00000000', resData);
        setDistributorData(prevData =>
          page === 1 ? resData.data : [...prevData, ...resData.data],
        );
        setHasMoreData(resData.data.length === 10);
      } else {
        setHasMoreData(false);
      }
      // Append new data to existing distributor data for pagination
      // setDistributorData((prevData) => page === 1 ? resData?.data || [] : [...prevData, ...resData?.data]);
    } catch (error) {
      console.error('Error fetching retailer data:', error);
    } finally {
      setLoading(false);  // Hide loading indicator when data is fetched
    }
  };
  useEffect(() => {
    GetRetailerData()
  }, [currentPage])
  useEffect(() => {
    GetRetailerData()
  }, [search])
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

  const handleCustomerTypeList = (selected: any) => {
    if (selected && selected.label && selected.value) {
      setSelectedCustomerType(selected.value);
    }
  }
  const handleStateList = (selected: any) => {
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
  const appVersion = DeviceInfo.getVersion();
  DeviceInfo.getDeviceName().then((deviceName) => {
    setAppname(deviceName)
  });

  // console.log('********',selectedDistributor?.id)
  const tagUserIds = selectedTagUsers.map((user: any) => user.id);
  // console.log('********', tagUserIds)

  const device_type = DeviceInfo.getSystemName();
  const onSubmitData = async (values: any) => {
    const fcmToken = await AsyncStorage.getItem('fcmToken');
    const data = {
      name: values?.name,
      mobile: values?.mobilenumber,
      zipcode: values?.pincode,
      city_id: selectedTehsil,
      district_id: selectedDistrict,
      state_id: selectedState,
      shop_name: values?.shopname,
      address1: values?.address,
      customertype: selectedCustomerType,
      // parent_id: selectedDistributorName,
      parent_id: tagUserIds,
      fcm_token: fcmToken,
      app_version: appVersion,
      device_type: device_type,
      device_name: appName
    }
    console.log(data, '444')
    try {
      await requestSignup(data)
        .then(async (res: any) => {
          console.log(res, '44')
          if (res?.status == 'success') {
            navigation.navigate(strings.OTP, {
              mobileno: values?.mobilenumber,
              data: res?.userinfo
            })
          } else {
            const data = { heading: "failed", message: res?.message?.mobile }
            emitter.emit("alert", data)
          }
          setLoader(false)
        })
    } catch (error) {
      setLoader(false)
      const data = { heading: "failed", message: error?.message }
      emitter.emit("alert", data)
    }
  };
  const renderItem = (item, selected) => {
    return (
      <View style={[styles.item, { backgroundColor: selected == true ? '#15417E' : 'white' }]}>
        <Text style={[styles.selectedTextStyle, { color: selected == true ? '#fff' : '#0D3E51', }]}>{item.label}</Text>
      </View>
    );
  };


  // console.log(')()()()', selectedTagUsers)

  const renderItem1 = (item: any, index: any) => {
    // const selected = selectedDistributor?.id === item?.item?.id; 
    const selected = selectedTagUsers.some(user => user.id === item?.item?.id);
    return (
      <TouchableOpacity
        // onPress={() => handleSelectItem(item?.item)}
        onPress={() => { selected ? null : handleSelectUser(item?.item, index) }}
        style={[styles.item, { backgroundColor: selected == true ? '#15417E' : 'white', marginTop: 1 }]}>
        <Text style={[styles.selectedTextStyle, { color: selected == true ? '#fff' : '#0D3E51', }]}>{item?.item?.name}</Text>
      </TouchableOpacity>
    );
  };
  const renderSelectedUser = ({ item, index }: { item: any; index: any }) => {
    return (
      <TouchableOpacity activeOpacity={1}
        onPress={() => handleRemoveUser(item.id)}>
        <View style={styles.mentionContainer}>
          <Text style={styles.selectedTextStyle}>{`${item?.name}`}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const handleSelectUser = (user: any, index: any) => {
    console.log('000', user);
    const updatedUsers = [...distributorData];
    if (index < 0 || index >= updatedUsers.length) {
      console.error(`Index ${index} is out of bounds for distributorData array.`);
      return;
    }
    setSelectedTagUsers(prev => {
      return [...prev, user];
    });
    setSelectedDistributorName(prev => {
      return [...prev, user];
    });
  };

  const handleRemoveUser = (userId: any) => {
    const updatedTagUsers = selectedTagUsers.filter(user => user.id !== userId);
    setSelectedTagUsers(updatedTagUsers);
    const updatedSelectedUsers = selectedUsers.map(user =>
      user.id === userId ? { ...user, status: false } : user
    );
    setSelectedUsers(updatedSelectedUsers);
  };

  const handleSelectItem = (item) => {
    setSelectedDistributor(item);
    setSelectedDistributorName(item?.id)
    setIsDropdownOpen(false);
    setSearch('')
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
    setKeyboardOffset(0)
  };

  const handleEndReached = () => {
    console.log('LOAD MORE');
    if (!loader && hasMoreData) {
      setLoadingMore(true);
      const nextPage = page + 1;
      setPage(nextPage);
      GetRetailerData(nextPage);
      setTimeout(() => {
        setLoadingMore(false);
      }, 3000);
    }
  };



  // ----------KEYBOARD----------
  // useEffect(() => {
  //   const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', keyboardDidShow);
  //   const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', keyboardDidHide);
  //   return () => {
  //     keyboardDidShowListener.remove();
  //     keyboardDidHideListener.remove();
  //   };
  // }, []);

  // const keyboardDidShow = (event: any) => {
  //   console.log("KEY  SHOW")
  //   setKeyboardOffset(1);
  // };
  // const keyboardDidHide = () => {
  //   setKeyboardOffset(0)
  // };

  return (
    <View style={styles.Wholecontainer}>
      <SafeAreaView />
      <Header
        navigation={navigation}
        centerView={false}
        rightView={true}
        rightHeaderButton={rightHeaderIcon}
        onBackPress={() => {
          navigation.goBack()
        }}
        leftView={true} />

      <KeyboardAwareScrollView
        onKeyboardWillShow={(frames: Object) => {
          console.log('Keyboard event', frames)
        }}>
        <Formik
          validationSchema={SignupValidationSchema}
          enableReinitialize={true}
          initialValues={{
            name: '',
            shopname: '',
            mobilenumber: route?.params?.mobileno,
            address: '',
            // pincode: '',
            state: '',
            district: '',
            tehsil: '',
            role: ''
          }}
          onSubmit={async values => {
            console.log('ddjdj', values)
            // setLoader(true)
            console.log(selectedDistributorName)
            {
              if (selectedCustomerType == 2 || selectedCustomerType == 5) {
                if (selectedDistributorName.length == 0) {
                  const data = { heading: "failed", message: `Please select Distributor name` }
                  emitter.emit("alert", data)
                  setLoader(false)
                } else {
                  onSubmitData(values)
                  console.log('djj')
                }
              } else {
                onSubmitData(values)
                console.log('djj', values)
              }

            }

          }}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, }) => {
            return (
              <>
                <View style={styles.container}>
                  <View style={styles.mainContainer}>
                    <Text style={styles.shopnameText}>{t('SIGN_UP')}</Text>
                    <InputField
                      value={values.shopname}
                      name={t('SHOP_NAME')}
                      setValue={handleChange('shopname')}
                      secure={false}
                      placeHolder={t('ENTER_HERE')}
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
                      placeHolder={t('ENTER_HERE')}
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
                      // maxLength={}
                      placeHolder={t('ENTER_HERE')}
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
                      placeHolder={t('ENTER_HERE')}
                      formikValue={touched.address}
                      formikError={errors.address}
                    />
                    {errors.address && touched.address &&
                      <Text style={styles.errorText}>
                        {errors.address}*</Text>
                    }
                    <SingleDropDown
                      label={'Role'}
                      data={customerTypeData && customerTypeData.map((item) => ({
                        value: item.customertype,
                        label: item.customertype_name,
                      }))}
                      value={selectedCustomerType}
                      onChange={item => {
                        handleCustomerTypeList(item)
                        handleChange('role')(item.label);
                      }}
                      maxHeight={300}
                      placeholder={'Roles Type'}
                      name={'Role'}
                      renderItem={renderItem}
                      searchPlaceholder='Search...'
                      formikValue={touched.role}
                      formikError={errors.role}
                    />
                    {errors.role && touched.role &&
                      <Text style={styles.errorText}>
                        {errors.role}*</Text>
                    }
                    {/* <InputField
                      value={values.pincode}
                      name={t('PIN_CODE')}
                      setValue={handleChange('pincode')}
                      secure={false}
                      maxLength={6}
                      keyboard='numeric'
                      returnKeyType='done'
                      onSubmit={() => {
                        pinCodeGet(values.pincode, handleChange);
                        Keyboard.dismiss();
                      }}
                      placeHolder={t('ENTER_HERE')}
                      formikValue={touched.pincode}
                      formikError={errors.pincode}
                    /> */}
                    <SingleDropDown
                      label={t('PIN_CODE')}
                      data={pincodeData && pincodeData.map((item) => ({
                        value: item.pincode_id,
                        label: item.pincode,
                      }))}
                      value={selectedPincodeValue}
                      onChange={(item) => {
                        handlepincodeData(item)
                        if (item.label) {
                          console.log('kk')
                          handleChange('pincode')(item.label);
                          pinCodeGet(item.label, handleChange);
                          Keyboard.dismiss();
                        } else {
                          console.log('fnf')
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
                    // formikValue={touched.tehsil}
                    // formikError={errors.tehsil}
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
                      placeHolder={t('ENTER_HERE')}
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
                      placeHolder={t('ENTER_HERE')}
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
                      placeHolder={t('ENTER_HERE')}
                      name={t('TEHSIL')}
                      renderItem={renderItem}

                      searchPlaceholder='Search...'
                      formikValue={touched.tehsil}
                      formikError={errors.tehsil}
                    />
                    {errors.tehsil && touched.tehsil &&
                      <Text style={styles.errorText}>
                        {errors.tehsil}*</Text>
                    }
                    {selectedCustomerType == 2 || selectedCustomerType == 5 ? (
                      // <SingleDropDown
                      //   label={'Distributor Name'}
                      //   data={distributorData && distributorData.map((item) => ({
                      //     value: item.id,
                      //     label: item.name,
                      //   }))}
                      //   value={selectedDistributorName}
                      //   onChange={item => {
                      //     handleDistributorData(item)
                      //   }}
                      //   maxHeight={300}
                      //   placeholder={'MANOHAR ELECTRONICS'}
                      //   name={'Distributor Name'}
                      //   searchPlaceholder='Search...'
                      // />
                      <>
                        {/* <MultiselectDropdown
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
                        /> */}

                        <View style={[styles.item1, { backgroundColor: 'white', borderRadius: 8, marginTop: 14 }]}>
                          <Text style={[{ fontSize: 13, color: '#556b73', paddingBottom: 2 }]}>{'Distributor Name'}</Text>
                          <TouchableOpacity style={[styles.item, { padding: 0 }]} onPress={toggleDropdown}>
                            <Text
                              style={[styles.selectedTextStyle,
                              selectedDistributor ? styles.selectedTextStyle1 : styles.placeholderStyle, { width: '90%' }]
                              }
                            >
                              {selectedDistributor ? selectedDistributor.name : 'Select Distributor Name'}
                            </Text>

                            <Image
                              source={require('../../../assets/image/down.png')}
                              style={[styles.arrow, isDropdownOpen ? styles.arrowUp : styles.arrowDown]}
                            />
                          </TouchableOpacity>

                          {selectedTagUsers.length > 0 && (
                          <ScrollView
                            horizontal={true}
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={[styles.stateContainer,{}]}
                          >
                            {selectedTagUsers.map((item, index) => (
                              <TouchableOpacity activeOpacity={1}
                                onPress={() => handleRemoveUser(item.id)}>
                                <View key={String(item.id)}
                                  style={styles.stateBox}>
                                  <View>
                                    <Text style={{
                                      marginRight: 8,
                                      color: COLORS.lightGreen,
                                      fontSize: 14,
                                      fontFamily: 'Roboto-Bold',
                                    }}>{`${item?.name}`}</Text>
                                  </View>
                                  <TouchableOpacity
                                    style={{ alignSelf: "center" }}
                                    onPress={() => handleRemoveUser(item.id)}
                                  >
                                    <CloseIcon />
                                  </TouchableOpacity>
                                </View>
                              </TouchableOpacity>
                            ))}
                          </ScrollView>
                        )}
                        </View>
                       

                      </>
                    ) : null}
                    <View style={styles.footer}>
                      <SubmitButton title={t('SUBMIT')} pressing={handleSubmit} width={"100%"} loaderWidthh={55} loader={loader} />
                    </View>
                  </View>
                </View>
              </>
            )
          }}
        </Formik>
      </KeyboardAwareScrollView>


      <Modal
        isVisible={isDropdownOpen}
        backdropOpacity={0.6}
        onBackdropPress={() => { GetRetailerData(1), setIsDropdownOpen(false) }}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={[
            styles.modalBackground,
            {
              transform: [{ translateY: animatedModalPosition }]
            },
          ]}>
          <Animated.View
            style={[
              styles.modalWrapper,
              { paddingHorizontal: 0 },
            ]}>
            <TouchableOpacity activeOpacity={0.5} style={{
              position: 'absolute', top: -5, right: -5,
              backgroundColor: COLORS.borderBlue, padding: 1, borderRadius: 20
            }}
            onPress={()=>{ setIsDropdownOpen(false),GetRetailerData(1),setSearch('')}}>
              <CloseIcon height={20} width={20} active={COLORS.white} />
            </TouchableOpacity>
            <TextInput
              style={{
                height: 40,
                borderColor: '#ddd',
                borderWidth: 1,
                borderRadius: 5,
                paddingLeft: 10,
                width: '90%',
                alignSelf: 'center'
              }}
              placeholder="Search..."
              value={search}
              onChangeText={setSearch}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <FlatList
              data={distributorData}
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderItem1}
              onEndReached={handleEndReached}
              onEndReachedThreshold={3}
              ListFooterComponent={() => (loading ?
                <ActivityIndicator
                  size="small" color="#000000" /> :
                null)}
              ListEmptyComponent={<Text>No distributors found</Text>}
              contentContainerStyle={{ marginTop: 14 }}
              showsVerticalScrollIndicator={false}
            />
          </Animated.View>
        </TouchableOpacity>
      </Modal>
    </View>
  )
}

export default SignupScreen
