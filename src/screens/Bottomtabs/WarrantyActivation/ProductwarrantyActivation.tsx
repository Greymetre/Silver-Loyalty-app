import { View, Text, SafeAreaView, Image, ScrollView, TextInput, Platform, KeyboardAvoidingView, Keyboard, TouchableOpacity, Alert, RefreshControl, StatusBar, Modal, PermissionsAndroid } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import SubmitButton from '../../../component/ButtonCotainer/SubmitButton'
import { strings } from '../../../utils/strings'
import PrivacyContainer from '../../../component/privacyContainer/PrivacyContainer'
import UserHeader from '../../../component/userHeader/UserHeader'
import { styles } from './styles'
import { AttactmentIcon, BlackCalendarIcon, CameraIcon, PhotosIcon } from '../../../component/svgImg'
import { useTranslation } from 'react-i18next'
import { requestGetEndUserData, requestGetPincode, requestGetProductByCoupon, requestWarrantyactivitation } from '../../../services/backend_helper'
import { AuthContext } from '../../../component/auth/AuthContext'
import DateTimePicker from '@react-native-community/datetimepicker'
import emitter from '../../../component/emitter/emitter'
import { Formik } from 'formik'
import { warrantyValidation } from '../../../utils/Schema'
import { COLORS, ms } from '../../../style'
import DocumentPicker from 'react-native-document-picker';
import { Dropdown } from 'react-native-element-dropdown'
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions'
import ImagePicker from 'react-native-image-crop-picker';

type ProductwarrantyActivationProps = {
  navigation: any
  route: any
}

const ProductwarrantyActivation = ({ navigation, route }: ProductwarrantyActivationProps) => {
  const { t } = useTranslation();
  const [date, setDate] = useState(new Date())
  const [mode, setMode] = useState('date')
  const [show, setShow] = useState(false)
  const [imageData, setImageData] = useState<any>()
  const [modalVisible, setModalVisible] = useState(false);
  const { userToken, userDetails }: any = useContext(AuthContext)
  const [singleFile, setSingleFile] = useState<any>(null)
  const [attactment, setAttactment] = useState<any>(null)
  const [attactmentStatus, setAttactmentStatus] = useState<any>()
  const [email, setEmail] = useState<any>()
  const [mobileId, setMobileId] = useState<any>()
  const [selectedDateField, setSelectedDateField] = useState<string>('');
  const [selectedproductName, setSelectedproductName] = useState<any>([]);
  const [productData, setproductData] = useState<any>([]);
  const [selectedpincode, setSelectedpincode] = useState<any>([]);
  const [pincodeData, setPincodeData] = useState<any>([]);
  const [selectedPincodeValue, setSelectedPincodeValue] = useState<any>();
  const [productExpiryInterval, setProductExpiryInterval] = useState<any>();
  const [productExpiryIntervalType, setProductExpiryIntervalType] = useState<any>();
  const [warrantyDates, setWarrantyDates] = useState('');
  const [loading, setLoading] = useState(false);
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

  const takePhotoFromCamera = (imageData: any) => {
    const { type, width, height, imageValue } = imageData;
    setTimeout(() => {
      ImagePicker.openCamera({
        cropping: false
      }).then(image => {
        console.log(image)
        setSingleFile(image?.path)
        imageValue('invoiceAttachment', image?.path)
        setAttactmentStatus('camera')
      });
    }, 500);
  }


  const handlepincodeData = (selected: any) => {
    if (selected && selected.label && selected.value) {
      setSelectedPincodeValue(selected?.value);
      setSelectedpincode(selected.label)
    }
  };
  useEffect(() => {
    if (route?.params?.serialNo) {
      ProductByCoupon(route?.params?.serialNo);
    }
  }, [route?.params?.serialNo]);
  useEffect(() => {
    if (productData.length === 1) {
      setProductExpiryInterval(productData[0]?.expiry_interval_preiod);
      setProductExpiryIntervalType(productData[0]?.expiry_interval);
    }
  }, [productData]);

  useEffect(() => {
    GetPincode()
  }, [])


  const ProductByCoupon = async (data, setFieldValue?: any) => {
    const apiId = { serial_no: data }
    try {
      const res = await requestGetProductByCoupon(apiId);
      console.log(res, 'fk')
      if (res?.status == 'success') {
        // setproductData(res?.products)
        if (res?.products.length == 1) {
          console.log('dkkdk')
          setproductData(res?.products)
          if (!route?.params?.serialNo) {
            setFieldValue('productName', res?.products[0]?.name);
          }
          // setPincodeData(res?.data)
        } else {
          console.log('drop')
          setproductData(res?.products)
        }
      }
    } catch (error) {
      console.log('Product By Coupon Data Response >>>>  ', error?.message);
    }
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
  const HandleGetEndUserData = async (values, handleChange) => {
    const apiId = { customer_number: values }
    try {
      const res = await requestGetEndUserData(apiId, userToken);
      if (res?.status == 'success') {
        setMobileId(res?.data?.id);
        handleChange('name')(res?.data?.customer_name);
        setEmail(res?.data?.customer_email);
        handleChange('address')(res?.data?.customer_address);
        const matchingPincode = pincodeData.find(item => item.pincode == res?.data?.customer_pindcode);
        if (matchingPincode) {
          setSelectedPincodeValue(matchingPincode?.pincode_id)
          handleChange('pincode')(matchingPincode?.pincode);
        } else {
          // Handle case where no matching pincode is found
          console.log('No matching pincode found');
        }


      } else {
        console.log('554')
      }
    } catch (error) {
      console.log('GEt End User Data Response >>>>  ', error);
    }
  };
  const onChange = (event, selectedDate, setFieldValue) => {
    console.log(event, selectedDate, setFieldValue, 'kk')
    const currentDate = selectedDate || date;
    setShow(Platform.OS === 'ios');
    setDate(currentDate);
    let tempDate = new Date(currentDate);
    let formattedDate = tempDate.getFullYear() + '-' + ('0' + (tempDate.getMonth() + 1)).slice(-2) + '-' + ('0' + tempDate.getDate()).slice(-2);
    if (productExpiryInterval && productExpiryIntervalType) {
      const warrantyDate = new Date(currentDate);
      if (productExpiryIntervalType == 'Month') {
        warrantyDate.setMonth(warrantyDate.getMonth() + productExpiryInterval);
      } else if (productExpiryIntervalType == 'Year') {
        warrantyDate.setFullYear(warrantyDate.getFullYear() + productExpiryInterval);
      }
      const formattedWarrantyDate = warrantyDate.getFullYear() + '-' + ('0' + (warrantyDate.getMonth() + 1)).slice(-2) + '-' + ('0' + warrantyDate.getDate()).slice(-2);
      setWarrantyDates(formattedWarrantyDate);
      setFieldValue('warrantyDate', formattedWarrantyDate);
    } else {
      setWarrantyDates('');
      setFieldValue('warrantyDate', '');
    }

    setFieldValue('customerSaleBillDate', formattedDate);
  };
  const handleproductData = (selected: any, setFieldValue: any) => {
    if (selected && selected.label && selected.value) {
      setSelectedproductName(selected.value);
      setSelectedDateField('');
      setWarrantyDates('');
      setFieldValue('customerSaleBillDate', '');
      setFieldValue('warrantyDate', '');
    }
  };

  const submitWarrantyData = async (values: any) => {
    const data: any = {
      customer_id: userDetails?.id,
      product_serail_number: values?.serialNumber,
      product_id: productData[0]?.id || selectedproductName,
      sale_bill_no: values?.customerSaleBillNumber,
      sale_bill_date: values?.customerSaleBillDate,
      warranty_date: values?.warrantyDate,
      token: userToken,
      warranty_activation_attach: attactment == null ? singleFile : attactment,
      attactment_status: attactmentStatus
    }
    if (mobileId) {
      data.end_user_id = mobileId;
    } else {
      data.customer_name = values?.name;
      data.customer_number = values?.mobile;
      data.customer_email = email;
      data.customer_address = values?.address;
      data.customer_pindcode = selectedpincode;
    }
    try {
      await requestWarrantyactivitation(data)
        .then(async (res: any) => {
          console.log(res, 'sd')
          if (res?.status == 'success') {
            const data = { heading: "login", message: res?.message }
            emitter.emit("alert", data)
            navigation.goBack()
            navigation.goBack()
          } else {
            const data = { heading: 'failed', message: res?.message }
            emitter.emit("alert", data)
          }
          setLoading(false)
        })
    } catch (error) {
      setLoading(false)
      const data = { heading: "failed", message: error?.message }
      emitter.emit("alert", data)
    }
  }
  const handlePicker = async (imageData:any) => {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles], //ypes you want to pick here
      });
      setModalVisible(false)
      imageData('invoiceAttachment', res);
      console.log('res : ' + JSON.stringify(res));
      console.log(res);
      setAttactment(res);
      setAttactmentStatus('files');
      setSingleFile(res[0]?.name);
      
     
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('User cancelled the picker');
        setModalVisible(false)
      } else {
        console.log('Error : ' + JSON.stringify(err));
        setModalVisible(false)
      }
    }
  };
  
// const selectFile = async (imageData: any) => {
//     // If a file pick operation is already in progress, return early
//     if (isPickingFile) {
//         return;
//     }

//     isPickingFile = true;

//     const { imageValue } = imageData;
//     console.log('ddd');

//     try {
//         const res = await DocumentPicker?.pick({
//           type: [DocumentPicker.types.images],

//             allowMultiSelection: false,
//             presentationStyle: 'fullScreen'

//         });
        // console.log(res);
        // setAttactment(res);
        // setAttactmentStatus('files');
        // setSingleFile(res[0]?.name);
        // imageValue('invoiceAttachment', res);
//     } catch (err) {
//         setSingleFile(null);
//         if (DocumentPicker.isCancel(err)) {
//             Alert.alert('Canceled');
//         } else {
//           console.log(JSON.stringify(err))
//             // Alert.alert('Unknown Error: ' + JSON.stringify(err));
//             throw err;
//         }
//     } finally {
//         // Reset the flag after the operation completes
//         isPickingFile = false;
//     }
// };

  const renderItem = (item, selected) => {
    return (
      <View style={[styles.item, { backgroundColor: selected == true ? '#15417E' : 'white' }]}>
        <Text style={[styles.selectedTextStyle, { color: selected == true ? '#fff' : '#0D3E51', }]}>{item.label}</Text>
      </View>
    );
  };

  return (
    <View style={[styles.productContainer,{flex:1}]}>
        <SafeAreaView />
      <ScrollView contentContainerStyle={styles.productScrollContainer}>
        <StatusBar barStyle={'light-content'} backgroundColor={COLORS.darkBlue} />
        <UserHeader navigation={navigation}
          title={t('WARRANTY_SCREEN')}
          caption={t('SILVER_SAARTHI')}
          rishtaName={t('RISHTA_KHUSHIYON_KA')}
          image={require('../../../../assets/image/dummyImg.png')}
          onBackPress={() => {
            navigation.goBack()
          }}
          backPressStatus={true} />
          
        <View style={styles.bgCOntainer}>
          <Formik
            initialValues={{
              serialNumber: route?.params?.serialNo ? route?.params?.serialNo : '',
              productName: route?.params?.serialNo ? productData && productData.length == 1 ? productData[0]?.name : '' : '',
              mobile: '',
              name: '',
              address: '',
              pincode: '',
              customerSaleBillNumber: '',
              customerSaleBillDate: '',
              warrantyDate: '',
              invoiceAttachment: ''
            }}
            enableReinitialize={true}
            validationSchema={warrantyValidation}
            onSubmit={async values => {
              setLoading(true)
              submitWarrantyData(values)
            }}

          >
            {({ handleChange, handleBlur, handleSubmit, values, errors, touched, setFieldValue, resetForm }) => (
              <>
                <View style={styles.mainContainer}>
                  <View style={styles.textinputContainer}>
                    <View style={styles.borderView}>
                      <Text style={[styles.textGuide, {
                        color: touched.serialNumber && errors.serialNumber ? COLORS.fadeRrrorRed : COLORS.lightGreen,
                      }]}>{t('SERIALNUMBER')}</Text>
                      <TextInput
                        placeholder={strings.ENTER_HERE}
                        placeholderTextColor={'#d3d3d3'}
                        style={styles.innerBox}
                        value={values.serialNumber}
                        // maxLength={8}
                        onBlur={() => {
                          handleBlur('serialNumber');
                          ProductByCoupon(values.serialNumber, setFieldValue);
                        }}
                        onSubmitEditing={() => {
                          ProductByCoupon(values.serialNumber, setFieldValue);
                        }}
                        onChangeText={(text) => {
                          if (text) {
                            handleChange('serialNumber')(text);
                          } else {
                            handleChange('productName')('');
                            setSelectedproductName('');
                            handleChange('serialNumber')('');
                          }
                        }}
                        // onChangeText={handleChange('serialNumber')}
                        editable={route?.params?.serialNo ? false : true}
                      />
                      {touched.serialNumber && errors.serialNumber &&
                        <Text style={styles.errorText}>{errors.serialNumber}</Text>}
                    </View>
                    <View style={styles.borderView}>
                      <Text style={[styles.textGuide, {
                        color: touched.productName && errors.productName ? COLORS.fadeRrrorRed : COLORS.lightGreen,
                      }]}>{t('PRODUCTDESCRIPTION')}</Text>
                      {
                        productData && productData.length == 1 ? (
                          <TextInput
                            placeholder={strings.ENTER_HERE}
                            placeholderTextColor={'#d3d3d3'}
                            style={styles.innerBox}
                            value={values.productName}
                            onBlur={handleBlur('productName')}
                            onChangeText={handleChange('productName')}
                            editable={false}
                          />
                        ) : (
                          <Dropdown
                            style={[styles.dropdown,]}
                            placeholderStyle={styles.placeholderStyle}
                            selectedTextStyle={styles.selectedItemTextStyle}
                            inputSearchStyle={styles.inputSearchStyle}
                            iconStyle={styles.iconStyle}
                            data={productData && productData.map((item) => ({
                              value: item.id,
                              label: item.name,
                              month: item.expiry_interval,
                              periods: item.expiry_interval_preiod
                            }))}
                            search
                            maxHeight={300}
                            labelField="label"
                            valueField="value"
                            renderItem={renderItem}
                            // dropdownPosition='top'
                            placeholder={'Select item'}
                            searchPlaceholder="Search..."
                            value={selectedproductName}
                            onChange={item => {
                              handleproductData(item, setFieldValue)
                              handleChange('productName')(item.label);
                              setProductExpiryInterval(item?.periods)
                              setProductExpiryIntervalType(item?.month)
                            }}
                          />
                        )
                      }
                      {touched.productName && errors.productName &&
                        <Text style={styles.errorText}>{errors.productName}</Text>}
                    </View>

                    <View style={styles.borderView}>
                      <Text style={[styles.textGuide, {
                        color: touched.mobile && errors.mobile ? COLORS.fadeRrrorRed : COLORS.lightGreen,
                      }]}>{t('MOBILE_NUMBER')}</Text>
                      <TextInput
                        placeholder={strings.ENTER_HERE}
                        placeholderTextColor={'#d3d3d3'}
                        style={styles.innerBox}
                        keyboardType='numeric'
                        maxLength={10}
                        value={values.mobile}
                        onBlur={handleBlur('mobile')}
                        onChangeText={(text) => {
                          handleChange('mobile')(text); // Update the formik values
                          if (text.length === 10) {
                            HandleGetEndUserData(text, handleChange);
                          } else {
                            handleChange('name')('');
                            setEmail('');
                            handleChange('address')('');
                            handleChange('pincode')('');
                          }
                        }}
                      />

                      {touched.mobile && errors.mobile &&
                        <Text style={styles.errorText}>{errors.mobile}</Text>}
                    </View>
                    <View style={styles.borderView}>
                      <Text style={[styles.textGuide, {
                        color: touched.name && errors.name ? COLORS.fadeRrrorRed : COLORS.lightGreen,
                      }]}>{t('ENTERNAME')}</Text>
                      <TextInput
                        placeholder={strings.ENTER_HERE}
                        placeholderTextColor={'#d3d3d3'}
                        style={styles.innerBox}
                        value={values.name}
                        onBlur={handleBlur('name')}
                        onChangeText={handleChange('name')}
                        editable={mobileId ? false : true}
                      />
                      {touched.name && errors.name &&
                        <Text style={styles.errorText}>{errors.name}</Text>}
                    </View>
                    <View style={styles.borderView}>
                      <Text style={[styles.textGuide, {
                        color: COLORS.lightGreen,
                      }]}>{t('EMAIL')}</Text>
                      <TextInput
                        placeholder={strings.ENTER_HERE}
                        placeholderTextColor={'#d3d3d3'}
                        style={styles.innerBox}
                        value={email}
                        onChangeText={(text) => { setEmail(text) }}
                      />
                    </View>
                    <View style={styles.borderView}>
                      <Text style={[styles.textGuide, {
                        color: touched.address && errors.address ? COLORS.fadeRrrorRed : COLORS.lightGreen,
                      }]}>{t('ADDRESS')}</Text>
                      <TextInput
                        placeholder={strings.ENTER_HERE}
                        placeholderTextColor={'#d3d3d3'}
                        style={styles.innerBox}
                        value={values.address}
                        onBlur={handleBlur('address')}
                        onChangeText={handleChange('address')}
                        editable={mobileId ? false : true}
                      />
                      {touched.address && errors.address &&
                        <Text style={styles.errorText}>{errors.address}</Text>}
                    </View>
                    <View style={styles.borderView}>
                      <Text style={[styles.textGuide, {
                        color: touched.pincode && errors.pincode ? COLORS.fadeRrrorRed : COLORS.lightGreen,
                      }]}>{t('PIN_CODE')}</Text>
                      <Dropdown
                        style={[styles.dropdown,]}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        data={pincodeData && pincodeData.map((item) => ({
                          value: item.pincode_id,
                          label: item.pincode,
                        }))}
                        search
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={'Select pin code'}
                        searchPlaceholder="Search..."
                        value={selectedPincodeValue}
                        onChange={(item) => {
                          handlepincodeData(item)
                          handleChange('pincode')(item.label);
                        }}
                      />
                      {/* <TextInput
                                                placeholder={strings.PIN_CODE_PLACEHOLDER}
                                                placeholderTextColor={'#d3d3d3'}
                                                style={styles.innerBox}
                                                value={values.pincode}
                                                maxLength={6}
                                                onBlur={handleBlur('pincode')}
                                                onChangeText={handleChange('pincode')}
                                                editable={mobileId ? false : true}
                                            /> */}
                      {touched.pincode && errors.pincode &&
                        <Text style={styles.errorText}>{errors.pincode}</Text>}
                    </View>
                    {
                      Platform.OS == 'android' ? (
                        <>
                          <View style={styles.borderView}>
                            <Text style={[styles.textGuide, {
                              color: touched.customerSaleBillDate && errors.customerSaleBillDate ? COLORS.fadeRrrorRed : COLORS.lightGreen,
                            }]}>{t('CUSTOMERSALEBILLDATE')}</Text>
                            <TouchableOpacity style={{ flexDirection: 'row', justifyContent: 'space-between' }}
                              onPress={() => {
                                setSelectedDateField('customerSaleBillDate');
                                setShow(true)
                              }}>
                              <TextInput
                                placeholder={strings.ENTER_HERE}
                                placeholderTextColor={'#d3d3d3'}
                                style={[styles.innerBox, {
                                  flex: 1
                                }]}
                                editable={false}
                                value={values.customerSaleBillDate}
                                onBlur={handleBlur('customerSaleBillDate')}
                                onChangeText={handleChange('customerSaleBillDate')}
                              />
                              <View style={styles.calendar}>

                                {show && (
                                  <DateTimePicker
                                    testID='dateTimePicker'
                                    value={date}
                                    mode={mode}
                                    is24Hour={true}
                                    style={styles.dateView}
                                    display='default'
                                    onChange={(event, selectedDate) => onChange(event, selectedDate, setFieldValue)}

                                  />
                                )}
                                <BlackCalendarIcon />
                              </View>
                            </TouchableOpacity>
                            {touched.customerSaleBillDate && errors.customerSaleBillDate &&
                              <Text style={styles.errorText}>{errors.customerSaleBillDate}</Text>}
                          </View>
                        </>
                      ) : (
                        <>

                          <View style={styles.borderView}>
                            <Text style={[styles.textGuide, {
                              color: touched.customerSaleBillDate && errors.customerSaleBillDate ? COLORS.fadeRrrorRed : COLORS.lightGreen,
                            }]}>{t('CUSTOMERSALEBILLDATE')}</Text>
                            <TouchableOpacity style={{ flexDirection: 'row',
                             justifyContent: 'space-between' }}
                              onPress={() => {
                                setSelectedDateField('customerSaleBillDate');
                                setShow(true)
                              }}>
                              <View style={[styles.calendar,{marginTop:5}]}>

                                {show ? (
                                  <DateTimePicker
                                    testID='dateTimePicker'
                                    value={date}
                                    mode={mode}
                                    is24Hour={true}
                                    style={styles.dateView}
                                    display='default'
                                    onChange={(event, selectedDate) => onChange(event, selectedDate, setFieldValue)}

                                  />
                                ) : (
                                  <Text style={{color:'#d3d3d3',fontSize:16}}>{'2024-12-08'}</Text>
                                )}
                              </View>
                              <BlackCalendarIcon style={{ right: 10 }} />
                            </TouchableOpacity>

                          </View>

                        </>
                      )
                    }

                    <View style={styles.borderView}>
                      <Text style={[styles.textGuide, {
                        color: touched.customerSaleBillNumber && errors.customerSaleBillNumber ? COLORS.fadeRrrorRed : COLORS.lightGreen,
                      }]}>{t('CUSTOMER_SALE_BILL_NUMBER')}</Text>
                      <TextInput
                        placeholder={strings.ENTER_HERE}
                        placeholderTextColor={'#d3d3d3'}
                        style={styles.innerBox}
                        value={values.customerSaleBillNumber}
                        onBlur={handleBlur('customerSaleBillNumber')}
                        onChangeText={handleChange('customerSaleBillNumber')}
                      />
                      {touched.customerSaleBillNumber && errors.customerSaleBillNumber &&
                        <Text style={styles.errorText}>{errors.customerSaleBillNumber}</Text>}
                    </View>

                    <View style={styles.borderView}>
                      <Text style={[styles.textGuide, {
                        color: touched.warrantyDate && errors.warrantyDate ? COLORS.fadeRrrorRed : COLORS.lightGreen,
                      }]}>{'Warranty Date'}</Text>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}
                      >
                        <TextInput
                          placeholder={strings.ENTER_HERE}
                          placeholderTextColor={'#d3d3d3'}
                          value={values.warrantyDate}
                          style={[styles.innerBox, {
                            width: '80%',
                          }]}
                          editable={false}
                          onBlur={handleBlur('warrantyDate')}
                          onChangeText={handleChange('warrantyDate')}
                        />
                        <BlackCalendarIcon />
                      </View>
                      {touched.warrantyDate && errors.warrantyDate &&
                        <Text style={styles.errorText}>{errors.warrantyDate}</Text>}
                    </View>
                    <View style={[styles.view]}>
                      <Text style={[styles.textGuide, {
                        color: touched.invoiceAttachment &&
                          errors.invoiceAttachment ? COLORS.fadeRrrorRed : COLORS.lightGreen,
                        width: '85%'
                      }]}>{t('INVOICEATTACTHMENT')}</Text>
                      <TouchableOpacity onPress={() => {
                        setModalVisible(true)
                        setImageData({ imageValue: setFieldValue, type: 1 });
                        // selectFile(setFieldValue)
                      }}>
                        <AttactmentIcon style={{ left: 10 }} />
                      </TouchableOpacity>
                    </View>
                    {touched.invoiceAttachment && errors.invoiceAttachment &&
                      <Text style={[styles.errorText, { paddingBottom: 10 }]}>{errors.invoiceAttachment}</Text>}
                    {
                      singleFile && (
                        <View style={styles.attactmentView}>
                          <Text numberOfLines={1} ellipsizeMode='middle' style={styles.attactText}>
                            {singleFile && singleFile}</Text>
                        </View>
                      )
                    }
                  </View>
                  <View style={styles.productFooter}>
                    <SubmitButton title={t('SUBMIT')} pressing={handleSubmit}
                      width={"100%"} loaderWidthh={50} loader={loading} />
                  </View>
                  <PrivacyContainer number={'+919990828928'} />
                </View>

              </>
            )}
          </Formik>
        </View>
        <View style={{ height: 30 }} />
      </ScrollView >
      <Modal
        visible={modalVisible}
        // animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TouchableOpacity onPress={() => {
              getCamera()
              setAttactment(null)

            }} style={styles.camera}>
              <CameraIcon />
              <Text style={styles.optionText}>Camera</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
              // 
              // takePhotoFromLibray(imageData)
              handlePicker(imageData?.imageValue)

            }} style={styles.camera}>
              <PhotosIcon />
              <Text style={styles.optionText}>Files</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setModalVisible(false)} style={{ alignItems: 'flex-end' }}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  )
}

export default ProductwarrantyActivation