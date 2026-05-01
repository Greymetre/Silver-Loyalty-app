import { View, Text, SafeAreaView, Image, ScrollView, TextInput, Platform, KeyboardAvoidingView, Modal, TouchableOpacity, Alert, Linking } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import PrivacyContainer from '../../component/privacyContainer/PrivacyContainer'
import SubmitButton from '../../component/ButtonCotainer/SubmitButton'
import { styles } from './styles'
import UserHeader from '../../component/userHeader/UserHeader'
import { Formik } from 'formik'
import { complainValidation } from '../../utils/Schema'
import { AttactmentIcon, CancelIcon, SelectCross } from '../../component/svgImg'
import { useTranslation } from 'react-i18next'
import { COLORS } from '../../style'
import { requestAddComplaint, requestComplaintType, requestGetProductByCoupon } from '../../services/backend_helper'
import SingleDropDown from '../../component/SingleSelectDropDown/SingleSelectDropDown'
import { AuthContext } from '../../component/auth/AuthContext'
import emitter from '../../component/emitter/emitter'
import LottieView from 'lottie-react-native'
import LinearGradient from 'react-native-linear-gradient'
import { strings } from '../../utils/strings'
import DocumentPicker from 'react-native-document-picker';
type ComplaintScreenProps = {
  navigation: any
}

const ComplaintScreen = ({ navigation }: ComplaintScreenProps) => {
  const { t } = useTranslation();
  const [complaintData, setComplaintData] = useState<any>([]);
  const [productData, setproductData] = useState<any>([]);
  const [productName, setproductName] = useState<any>([]);
  const [selectedComplaintType, setSelectedComplaintType] = useState<any>([]);
  const [email, setEmail] = useState<any>()
  const [remark, setRemark] = useState<any>()
  const [loading, setLoading] = useState(false);

  const [compulsaryModal, setcompulsaryModal] = useState(false);
  const [singleFile, setSingleFile] = useState<any>(null)
  const [attact, setAttact] = useState<any>(null)
  const { userToken, userDetails }: any = useContext(AuthContext)
  const [endUserId, setEndUserId] = useState<any>()
  const onclose = () => {
    setcompulsaryModal(false)
    navigation.goBack()
  }
  useEffect(() => {
    ComplaintTypeData()
  }, [])
  const ComplaintTypeData = async () => {
    try {
      const res = await requestComplaintType();
      console.log(res)
      setComplaintData(res?.data)
    } catch (error) {
      console.log('Customer Type List Data Response >>>>  ', error);
    }
  };

  const ProductByCoupon = async (data, setFieldValue) => {
    const apiId = { serial_no: data }
    try {
      const res = await requestGetProductByCoupon(apiId);
      console.log(res, 'fk')
      if (res?.status == 'success') {
        if (res?.warranty?.status == true) {
          setFieldValue('productDescription', res?.products[0]?.name);
          setproductData(res?.products[0]?.id)
          console.log(res?.warranty?.details, 'uu')
          setEndUserId(res?.warranty?.details?.customer?.id)
          setFieldValue('serialNumber', res?.warranty?.details?.product_serail_number);
          setFieldValue('name', res?.warranty?.details?.customer?.customer_name);
          setFieldValue('contactNo', res?.warranty?.details?.customer?.customer_number);
          setFieldValue('email', res?.warranty?.details?.customer?.customer_email);
          setFieldValue('address', res?.warranty?.details?.customer?.customer_address);
          setFieldValue('pincode', res?.warranty?.details?.customer?.customer_pindcode);
          setFieldValue('customerBillDate', res?.warranty?.details?.sale_bill_date);
          setFieldValue('customerBillNumber', res?.warranty?.details?.sale_bill_no);
          setFieldValue('warrantyEndDate', res?.warranty?.details?.warranty_date);
          setAttact(res?.warranty?.details?.media[0]?.name)
          setFieldValue('invoiceAttachment', res?.warranty?.details?.media[0]?.name);
        } else {
          setcompulsaryModal(true)
        }
      }
    } catch (error) {
      console.log('Product By Coupon Data Response >>>>  ', error?.message);
    }
  };
  const handleComplaintList = (selected: any) => {
    if (selected && selected.label && selected.value) {
      setSelectedComplaintType(selected.value);
    }
  };
  const renderItem = (item, selected) => {
    return (
      <View style={[styles.item, { backgroundColor: selected == true ? '#15417E' : 'white' }]}>
        <Text style={[styles.selectedTextStyle, { color: selected == true ? '#fff' : '#0D3E51', }]}>{item.label}</Text>
      </View>
    );
  };

  const submitComplaintData = async (values: any) => {
    const data: any = {
      customer_id: userDetails?.id,
      product_serail_number: values?.serialNumber,
      product_id: productData,
      product_name:values?.productDescription,
      end_user_id: endUserId,
      customer_bill_no: values?.customerBillNumber,
      customer_bill_date: values?.customerBillDate,
      token: userToken,
      complaint_type: selectedComplaintType,
      remark: remark,
      images:singleFile
    }
    console.log(data, 'data')
    try {
      await requestAddComplaint(data)
        .then(async (res: any) => {
          console.log(res, 'hh')
          if (res?.status == 'success') {
            const data = { heading: "login", message: res?.message }
            emitter.emit("alert", data)
            navigation.goBack()
          }
          setLoading(false)
        })
    } catch (error) {
      setLoading(false)
      const data = { heading: "failed", message: error?.message }
      emitter.emit("alert", data)
    }
  }
  const selectFile = async () => {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
        allowMultiSelection: true
      });
      console.log(res, 'd')
      setSingleFile(res);
    } catch (err) {
      setSingleFile(null);
      if (DocumentPicker.isCancel(err)) {
        Alert.alert('Canceled');
      } else {
        Alert.alert('Unknown Error: ' + JSON.stringify(err));
        throw err;
      }
    }
  };
  const handleRemoveItem = (itemId) => {
    const updatedItems = singleFile.filter((item) => item.name !== itemId);
    setSingleFile(updatedItems);
  };
  return (
    <View style={styles.container}>
      <SafeAreaView />
      <KeyboardAvoidingView style={{ flex: 1, backgroundColor: COLORS.offwhite }} behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={35}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardDismissMode='on-drag'>
          <Formik
            validationSchema={complainValidation}
            enableReinitialize={true}
            initialValues={{
              serialNumber: '',
              productDescription: '',
              complaintType: '',
              contactNo: '',
              name: '',
              // email: '',
              // sellerName: '',
              customerBillDate: '',
              warrantyEndDate: '',
              customerBillNumber: '',
              address: '',
              pincode: '',
              invoiceAttachment: '',
              // productImage: '',
            }}
            onSubmit={async values => {
              console.log('ddjdj', values)
              setLoading(true)
              submitComplaintData(values)
            }}
          >
            {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldValue }) => {
              return (
                <>
                  <UserHeader navigation={navigation}
                    title={t('SERVICE_DASHBOARD')}
                    caption={t('SILVER_SAARTHI')}
                    rishtaName={t('RISHTA_KHUSHIYON_KA')}
                    image={require('./../../../assets/image/dummy.png')}
                    onBackPress={() => {
                      navigation.goBack()
                    }} />
                  <View style={styles.mainContainer}>
                    <View style={styles.pointContainer}>
                      <View style={[styles.inputBox, touched.serialNumber && errors.serialNumber && styles.errorTextInput]}>
                        <View style={[styles.inputView]}>
                          <Text style={styles.textGuide}>{t('ENTERSERIALNUMBER')}</Text>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            value={values.serialNumber}
                            maxLength={8}
                            onChangeText={(text) => {
                              handleChange('serialNumber')(text);
                              if (text.length == 8) {
                                ProductByCoupon(text, setFieldValue);
                              }
                            }}
                            onBlur={handleBlur('serialNumber')}
                            placeholder={t('ENTER_HERE')}
                          />
                        </View>
                      </View>
                      {errors.serialNumber && touched.serialNumber &&
                        <Text style={styles.errorText}>
                          {errors.serialNumber}*</Text>
                      }
                      <View style={[styles.inputBox, touched.productDescription && errors.productDescription && styles.errorTextInput]}>
                        <View style={[styles.inputView]}>
                          <Text style={styles.textGuide}>{t('ENTERPRODUCTDESCRIPTION')}</Text>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            value={values?.productDescription}
                            onChangeText={handleChange('productDescription')}
                            onBlur={handleBlur('productDescription')}
                            placeholder={t('ENTER_HERE')}
                          />
                        </View>
                      </View>
                      {errors.productDescription && touched.productDescription &&
                        <Text style={styles.errorText}>
                          {errors.productDescription}*</Text>
                      }


                      <View style={[styles.inputBox, touched.contactNo && errors.contactNo && styles.errorTextInput]}>
                        <View style={[styles.inputView]}>
                          <Text style={styles.textGuide}>{t('ENTERCONTACTNO')}</Text>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            value={values.contactNo}
                            editable={false}
                            onChangeText={handleChange('contactNo')}
                            onBlur={handleBlur('contactNo')}
                            placeholder={t('ENTER_HERE')}
                          />
                        </View>
                      </View>
                      {errors.contactNo && touched.contactNo &&
                        <Text style={styles.errorText}>
                          {errors.contactNo}*</Text>
                      }
                      <View style={[styles.inputBox, touched.name && errors.name && styles.errorTextInput]}>
                        <View style={[styles.inputView]}>
                          <Text style={styles.textGuide}>{t('ENTERNAME')}</Text>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            value={values.name}
                            editable={false}
                            onChangeText={handleChange('name')}
                            onBlur={handleBlur('name')}
                            placeholder={t('ENTER_HERE')}
                          />
                        </View>
                      </View>
                      {errors.name && touched.name &&
                        <Text style={styles.errorText}>
                          {errors.name}*</Text>
                      }
                      <View style={[styles.inputBox]}>
                        <View style={[styles.inputView]}>
                          <Text style={styles.textGuide}>{t('EMAIL')}</Text>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            editable={false}
                            // value={values.email}
                            // onChangeText={handleChange('email')}
                            // onBlur={handleBlur('email')}
                            value={email}
                            onChangeText={(text) => { setEmail(text) }}
                            placeholder={t('ENTER_HERE')}
                          />
                        </View>
                      </View>
                      {/* {errors.email && touched.email &&
                        <Text style={styles.errorText}>
                          {errors.email}*</Text>
                      } */}
                      {/* <View style={[styles.inputBox, touched.sellerName && errors.sellerName && styles.errorTextInput]}>
                        <View style={[styles.inputView]}>
                          <Text style={styles.textGuide}>{t('SELLERNAME')}</Text>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            value={values.sellerName}
                            onChangeText={handleChange('sellerName')}
                            onBlur={handleBlur('sellerName')}
                            placeholder={t('ENTER_HERE')}
                          />
                        </View>
                      </View>
                      {errors.sellerName && touched.sellerName &&
                        <Text style={styles.errorText}>
                          {errors.sellerName}*</Text>
                      } */}
                      <View style={[styles.inputBox, touched.pincode && errors.pincode && styles.errorTextInput]}>
                        <View style={[styles.inputView]}>
                          <Text style={styles.textGuide}>{t('PIN_CODE')}</Text>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            value={values.pincode}
                            editable={false}
                            onChangeText={handleChange('pincode')}
                            onBlur={handleBlur('pincode')}
                            placeholder={t('ENTER_HERE')}
                          />
                        </View>
                      </View>
                      {errors.pincode && touched.pincode &&
                        <Text style={styles.errorText}>
                          {errors.pincode}*</Text>
                      }
                      <View style={[styles.inputBox, touched.address && errors.address && styles.errorTextInput]}>
                        <View style={[styles.inputView]}>
                          <Text style={styles.textGuide}>{t('ADDRESS')}</Text>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            value={values.address}
                            editable={false}
                            onChangeText={handleChange('address')}
                            onBlur={handleBlur('address')}
                            placeholder={t('ENTER_HERE')}
                          />
                        </View>
                      </View>
                      {errors.address && touched.address &&
                        <Text style={styles.errorText}>
                          {errors.address}*</Text>
                      }
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <View style={{ width: '49%' }}>
                          <View style={[styles.inputBox2, touched.customerBillDate && errors.customerBillDate && styles.errorTextInput]}>
                            <View style={[styles.inputView]}>
                              <Text style={[styles.textGuide, { height: 40 }]}>{t('CUSTOMERBILLDATE')}</Text>
                              <TextInput
                                style={styles.innerBox}
                                autoCapitalize='none'
                                placeholderTextColor={'grey'}
                                editable={false}
                                value={values.customerBillDate}
                                onChangeText={handleChange('customerBillDate')}
                                onBlur={handleBlur('customerBillDate')}
                                placeholder={t('ENTER_HERE')}
                              />
                            </View>
                          </View>
                          {errors.customerBillDate && touched.customerBillDate &&
                            <Text style={styles.errorText}>
                              {errors.customerBillDate}*</Text>
                          }
                        </View>
                        <View style={{ width: '49%' }}>
                          <View style={[styles.inputBox2, touched.warrantyEndDate && errors.warrantyEndDate && styles.errorTextInput]}>
                            <View style={[styles.inputView]}>
                              <Text style={[styles.textGuide, { height: 40 }]}>{t('WARRANTYENDDATE')}</Text>
                              <TextInput
                                style={styles.innerBox}
                                autoCapitalize='none'
                                placeholderTextColor={'grey'}
                                value={values.warrantyEndDate}
                                editable={false}
                                onChangeText={handleChange('warrantyEndDate')}
                                onBlur={handleBlur('warrantyEndDate')}
                                placeholder={t('ENTER_HERE')}
                              />
                            </View>
                          </View>
                          {errors.warrantyEndDate && touched.warrantyEndDate &&
                            <Text style={styles.errorText}>
                              {errors.warrantyEndDate}*</Text>
                          }
                        </View>
                      </View>
                      <View style={[styles.inputBox, touched.customerBillNumber && errors.customerBillNumber && styles.errorTextInput]}>
                        <View style={[styles.inputView]}>
                          <Text style={styles.textGuide}>{t('CUSTOMER_BILL_NUMBER')}</Text>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            value={values.customerBillNumber}
                            editable={false}
                            onChangeText={handleChange('customerBillNumber')}
                            onBlur={handleBlur('customerBillNumber')}
                            placeholder={t('ENTER_HERE')}
                          />
                        </View>
                      </View>
                      {errors.customerBillNumber && touched.customerBillNumber &&
                        <Text style={styles.errorText}>
                          {errors.customerBillNumber}*</Text>
                      }
                      <View style={[styles.inputBox, touched.invoiceAttachment && errors.invoiceAttachment && styles.errorTextInput]}>
                        <View style={[styles.view]}>
                          <Text style={[styles.textGuide, { paddingTop: attact != null ? -20 : 15 }]}>{t('INVOICEATTACTHMENT')}</Text>
                          <AttactmentIcon style={{ left: 12 }} />
                        </View>
                      </View>
                      {errors.invoiceAttachment && touched.invoiceAttachment &&
                        <Text style={styles.errorText}>
                          {errors.invoiceAttachment}*</Text>
                      }
                      {
                        attact && (
                          <View style={styles.attactmentView}>
                            <Text numberOfLines={1} ellipsizeMode='middle' style={styles.attactText}>
                              {attact}</Text>
                          </View>
                        )
                      }
                      <TouchableOpacity style={[styles.inputBox,
                        // touched.productImage && errors.productImage && styles.errorTextInput
                      ]} onPress={() => selectFile()}>
                        <View style={[styles.inputView, {
                          flexDirection:
                            'row', alignItems: 'center', justifyContent: 'space-between'
                        }]}>
                          <Text style={styles.textGuide}>{"Name plate Image"}</Text>
                          <AttactmentIcon style={{ left: 12 }} />
                        </View>
                      </TouchableOpacity>
                      {/* {errors.productImage && touched.productImage &&
                        <Text style={styles.errorText}>
                          {errors.productImage}*</Text>
                      } */}
                      {
                        singleFile && singleFile.length > 0 && (
                          <>
                            {
                              singleFile.map((item: any) => {
                                return (
                            <View style={{
                              marginVertical: 5, width: '90%', flexDirection: 'row',
                              backgroundColor: 'white', borderRadius: 12, paddingHorizontal: 18, paddingVertical: 12,
                              borderWidth: 1, borderColor: '#15417E'
                            }}>
                              <View style={{ width: '90%', }}>
                                <Text style={styles.attactText2} numberOfLines={2} ellipsizeMode='middle' >
                                  {singleFile[0]?.name}</Text>
                              </View>
                              <TouchableOpacity onPress={() => handleRemoveItem(singleFile[0]?.name)} style={{ width: '10%', paddingTop: 5 }}>
                                <SelectCross
                                  style={{ left: 15 }} />
                              </TouchableOpacity>
                            </View>
                             )
                              })
                            } 
                          </>
                        )
                      }
                      {/* <View style={[styles.inputBox, touched.complaintType && errors.complaintType && styles.errorTextInput]}>
                        <View style={[styles.inputView]}>
                          <Text style={styles.textGuide}>{t('ENTERCOMPLAINTTYPE')}</Text>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            value={values.complaintType}
                            onChangeText={handleChange('complaintType')}
                            onBlur={handleBlur('complaintType')}
                            placeholder={t('ENTER_HERE')}
                          />
                        </View>
                      </View> */}
                      <SingleDropDown
                        label={t('ENTERCOMPLAINTTYPE')}
                        data={complaintData && complaintData.map((item) => ({
                          value: item.id,
                          label: item.name,
                        }))}
                        value={selectedComplaintType}
                        onChange={item => {
                          handleComplaintList(item)
                          handleChange('complaintType')(item.label);
                        }}
                        maxHeight={300}
                        placeHolder={t('ENTER_HERE')}
                        name={t('ENTERCOMPLAINTTYPE')}
                        renderItem={renderItem}
                        searchPlaceholder='Search...'
                        complaintColour={COLORS.offwhite}
                        formikValue={touched.complaintType}
                        formikError={errors.complaintType}
                      />
                      {errors.complaintType && touched.complaintType &&
                        <Text style={styles.errorText}>
                          {errors.complaintType}*</Text>
                      }
                      <View style={[styles.inputBox]}>
                        <View style={[styles.inputView]}>
                          <Text style={styles.textGuide}>{t('REMARK')}</Text>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            value={remark}
                            onChangeText={(text) => setRemark(text)}
                            placeholder={t('ENTER_HERE')}
                          />
                        </View>
                      </View>
                    </View>
                    <View style={{ marginTop: 20 }}>
                      <SubmitButton title={t('SUBMIT')} pressing={handleSubmit}
                        width={"100%"} loaderWidthh={50} loader={loading} />
                    </View>
                    <PrivacyContainer number={'+919990828928'} />
                  </View>
                </>
              )
            }}
          </Formik>
        </ScrollView >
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
                style={{
                  height: 200,
                  width: 200,
                }}
                source={require('../../../assets/image/alert.json')}
                autoPlay
                loop
              />
              {/* <Text style={styles.modalText}>
                {"Upload KYC details"}
              </Text> */}
              <Text style={styles.modalText2}>
                {' '}

                {'Your warranty is not yet activated. Please activate your warranty or call on our helpline number to get support 9990828928'}
              </Text>
              <LinearGradient colors={['#15417E', '#195BB6']} style={[styles.buttonContainer, {}]}>
                <TouchableOpacity style={[styles.buttonContainer, {}]} onPress={() => {
                  navigation.navigate(strings.STACKWA)
                  setcompulsaryModal(false);
                }}>
                  <Text style={styles.text}>
                    {'WARRANTY ACTIVE'}
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
              <TouchableOpacity style={styles.imageContainer} onPress={() => Linking.openURL(`tel:${+919990828928}`)}>
                <Image source={require('../../../assets/image/phone.png')} resizeMode='contain' style={styles.phone} />
                <Text style={styles.text}>
                  {'Call'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </KeyboardAvoidingView>
    </View>

  )
}

export default ComplaintScreen