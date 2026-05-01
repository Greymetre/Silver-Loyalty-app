import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Platform, KeyboardAvoidingView, Image, Alert, Modal } from 'react-native'
import React, { useContext, useEffect, useRef, useState } from 'react'
import Header from '../../component/header/Header'
import { strings } from '../../utils/strings'
import SubmitButton from '../../component/ButtonCotainer/SubmitButton'
import { Formik, useFormik } from 'formik'
import { KYCValidation, SignupValidationSchema } from '../../utils/Schema'
import { styles } from './styles'
import { AttactmentIcon, CameraIcon, PhotosIcon } from '../../component/svgImg'
import PrivacyContainer from '../../component/privacyContainer/PrivacyContainer'
import { AuthContext } from '../../component/auth/AuthContext'
import { requestCustomergetKYC, requestUpdateKYC } from '../../services/backend_helper'
import { COLORS } from '../../style'
import { API_URL } from '../../services/api_helper'
import ImagePicker from 'react-native-image-crop-picker';
import emitter from '../../component/emitter/emitter'
import { useTranslation } from 'react-i18next'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'

type KYCScreenProps = {
  navigation: any
  route: any
}

const KYCScreen = ({ navigation, route }: KYCScreenProps) => {
  const { userToken, userDetails }: any = useContext(AuthContext)
  const [kycData, setKycData] = useState<any>('')
  const [imageData, setImageData] = useState<any>()
  const [aadharImage, setAadharImage] = useState<any>();
  const [aadharImageBack, setAadharImageBack] = useState<any>();
  const [panCardNumber, setPanCardNumber] = useState<any>();
  const [panCardImage, setPanCardImage] = useState<any>();
  const [passbookImage, setPassbookImage] = useState<any>();
  const [gstImage, setGstImage] = useState<any>();
  const [gstNumber, setGstNumber] = useState<any>();
  const [accountholderName, setAccountHolderName] = useState<any>();
  const [accountholderNumber, setAccountholderNumber] = useState<any>();
  const [ifscCode, setIfscCode] = useState<any>();
  const [bankName, setBankName] = useState<any>();
  const [modalVisible, setModalVisible] = useState(false);
  const [hide, setHide] = useState(true);

  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    KYCData()
  }, [])
  const KYCData = async () => {
    const apiId = { id: userDetails?.id }
    try {
      const res = await requestCustomergetKYC(apiId)
      console.log('hhh', res)
      setKycData(res?.data)
      if (res?.status == 'success') {
        setAccountholderNumber(res?.data?.bank_details?.account_number)
        setAccountHolderName(res?.data?.bank_details?.account_holder)
        setPanCardNumber(res?.data?.pan?.number)
        setBankName(res?.data?.bank_details?.bank_name)
        setIfscCode(res?.data?.bank_details?.ifsc_code)
        setGstNumber(res?.data?.gstin?.number)
      }
    } catch (error) {
      console.log('KYC Data Response >>>>  ', error);
    }
  };

  const rightHeaderIcon = () => {
    return (
      <View style={{ paddingLeft: 40 }} />
    )
  }

  const onSelectCamera = (imageData: any) => {
    const { type, imageValue, width, height } = imageData;
    setModalVisible(false);
    openCamera(type, imageValue, width, height);
  };

  const onSelectGallery = (imageData: any) => {
    console.log('5445')
    const { type, imageValue, width, height } = imageData;
    setModalVisible(false);
    takePhotoFromLibray(type, imageValue, width, height);
  };


  const takePhotoFromLibray = (type: any, imageValue: any, width: any, height: any) => {
    console.log(type, imageValue, width, height, '255')
    setTimeout(() => {
    ImagePicker.openPicker({
      cropping: false,
    }).then(image => {
      if (type == 1) {
        setAadharImage(image?.path);
        imageValue('aadharImage', `${image?.path}`);
      }
      else if (type == 2) {
        setPanCardImage(image?.path)
        imageValue('panCardImage', `${image.path}`)
      } else if (type == 3) {
        setPassbookImage(image?.path)
        imageValue('passbookImage', `${image.path}`)
      } else if (type == 4) {
        setGstImage(image?.path)
        imageValue('gstImage', `${image.path}`)
      } else if (type == 5) {
        setAadharImageBack(image?.path);
        imageValue('aadharBackImage', `${image?.path}`)
      }
      console.log(image);
    });
  }, 500);
  }


  const openCamera = (type: any, imageValue: any, width: any, height: any) => {
    setTimeout(() => {
    ImagePicker.openCamera({
      cropping: false,
    }).then(image => {
      if (type == 1) {
        setAadharImage(image?.path);
        imageValue('aadharImage', `${image.path}`);
      } else if (type == 2) {
        setPanCardImage(image?.path);
        imageValue('panCardImage', `${image.path}`);
      } else if (type == 3) {
        setPassbookImage(image?.path);
        imageValue('passbookImage', `${image.path}`);
      } else if (type == 4) {
        setGstImage(image?.path);
        imageValue('gstImage', `${image.path}`);
      } else if (type == 5) {
        setAadharImageBack(image?.path);
        imageValue('aadharBackImage', `${image?.path}`)
      }
      console.log(image);
    });
  }, 500);
  };


  const submitKYCData = async (values: any) => {
    console.log(gstNumber?.length == 0,gstImage, kycData?.gstin?.image,'gstNumber')
    const isPlaceholderImage = kycData?.gstin?.image == 'https://silver.fieldkonnect.io//public/assets/img/placeholder.jpg';
    if (gstNumber?.length === 0 && (gstImage || !isPlaceholderImage)) {
      const data = { heading: "failed", message: 'GST Number is mandatory' }
      emitter.emit("alert", data)
      setLoading(false)
    }else{
      console.log('kkk')
      const data: any = {
        id: userDetails?.id,
        aadhar_no: values.aadharNo,
        gstin_no: gstNumber,
        pan_no: panCardNumber,
        account_holder: accountholderName,
        account_number: accountholderNumber,
        bank_name: bankName,
        ifsc_code: ifscCode,
        token: userToken,
        imggstin: gstImage,
        imgpan: panCardImage,
        imgaadhar: aadharImage,
        imgbankpass: passbookImage,
        imgaadharback: aadharImageBack,
      }
      try {
        setLoading(true)
        await requestUpdateKYC(data)
          .then(async (res: any) => {
            console.log(res, '44')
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
   
  }


  return (
    <SafeAreaView style={styles.outerContainer}>
      <KeyboardAwareScrollView
        onKeyboardWillShow={(frames: Object) => {
          console.log('Keyboard event', frames)
        }}>
          <Formik
            validationSchema={KYCValidation}
            enableReinitialize={true}
            initialValues={{
              aadharNo: kycData?.aadhar?.number,
              // panNo: kycData?.pan?.number,
              // gstNo: kycData?.gstin?.number,
              // holderName: kycData?.bank_details?.account_holder,
              // accountNo: kycData?.bank_details?.account_number,
              // ifsc: kycData?.bank_details?.ifsc_code,
              // bankName: kycData?.bank_details?.bank_name,
              // passbookImage:kycData?.bank_details?.passbook_image && kycData?.bank_details?.passbook_image.startsWith('https://silver.fieldkonnect.io') ?'':kycData?.bank_details?.passbook_image,
              aadharImage: kycData?.aadhar?.front_image && kycData?.aadhar?.front_image.startsWith('https://silver.fieldkonnect.io') ? '' : kycData?.aadhar?.front_image,
              aadharBackImage: kycData?.aadhar?.back_image && kycData?.aadhar?.back_image.startsWith('https://silver.fieldkonnect.io') ? '' : kycData?.aadhar?.back_image,
              // panCardImage: kycData?.pan?.image && kycData?.pan?.image.startsWith('https://silver.fieldkonnect.io') ? '' : kycData?.bank_details?.passbook_image,
              // gstImage: kycData?.gstin?.image && kycData?.gstin?.image.startsWith('https://silver.fieldkonnect.io') ? '' : kycData?.gstin?.image,
            }}
            onSubmit={async values => {
              console.log('ddjdj', values)
              submitKYCData(values)
            }}
          >
            {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldValue }) => {
              return (
                <>
                  <View style={styles.container}>
                    <Header
                      navigation={navigation}
                      centerView={true}
                      title={t('KYC_DOCUMENT')}
                      rightHeaderButton={rightHeaderIcon}
                      rightView={true}
                      onBackPress={() => {
                        navigation.goBack()
                      }}
                      leftView={true} />

                    <View style={styles.mainContainer}>
                      <View style={styles.pointContainer}>
                        <Text style={styles.titleText}>{t('AADHARFRONT_BACK')}</Text>
                        <View style={styles.textContainer}>
                          <Text style={styles.text}>{t('AADHAR_NUMBER')}</Text>
                          {
                            kycData?.aadhar?.status == 1 ? <Text style={[styles.verifiedText, { color: COLORS.offgreen }]}>{strings.VERIFIED}</Text>
                              : kycData?.aadhar?.status == 0 && kycData?.aadhar?.number ? <Text style={[styles.verifiedText, { color: COLORS.pendingColour }]}>{strings.PENDING}</Text>
                                : kycData?.aadhar?.status == 2 ? <Text style={[styles.verifiedText, { color: COLORS.extraFadeRrrorRed }]}>Reject</Text>
                                  : null
                          }
                        </View>
                        <View style={[styles.inputBox, { borderColor: errors.aadharNo && touched.aadharNo ? COLORS.fadeRrrorRed : COLORS.lightBlue }]}>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            keyboardType='number-pad'
                            maxLength={12}
                            editable={kycData?.aadhar?.status == 1 ? false : true}
                            value={values.aadharNo}
                            onChangeText={handleChange('aadharNo')}
                            onBlur={handleBlur('aadharNo')}
                            placeholder={strings.AADHAR_NUMBER_PLACEHOLDER}
                          />
                        </View>
                        {errors.aadharNo && touched.aadharNo &&
                          <Text style={styles.errorText}>
                            {errors.aadharNo}*</Text>
                        }
                        <View style={styles.ImageViews}>
                          {
                            kycData?.aadhar?.status == 1 ? (
                              <View style={styles.image} />
                            ) : (
                              <TouchableOpacity style={styles.dragContainer2} onPress={() => {
                                setModalVisible(true)
                                setImageData({ type: 1, imageValue: setFieldValue, width: 165, height: 140 });
                              }}>
                                <AttactmentIcon />
                                <View style={styles.view}>
                                  <Text style={styles.dragText}>{t('OPEN_A_CAMERA')}</Text>
                                </View>
                                <Text style={styles.imageText}>{t('AADHAR_CARD_IMAGE')}</Text>
                              </TouchableOpacity>
                            )
                          }
                          {
                            kycData?.aadhar?.status == 1 ? (
                              <View style={styles.image} />
                            ) : (
                              <TouchableOpacity style={styles.dragContainer2} onPress={() => {
                                setModalVisible(true)
                                setImageData({ type: 5, imageValue: setFieldValue, width: 165, height: 140 });
                              }} >
                                <AttactmentIcon />
                                <View style={styles.view}>
                                  <Text style={styles.dragText}>{t('OPEN_A_CAMERA')}</Text>
                                </View>
                                <Text style={styles.imageText}>{t('AADHAR_CARD_IMAGES')}</Text>
                              </TouchableOpacity>
                            )
                          }
                        </View>

                        {errors.aadharImage && touched.aadharImage && (
                          <Text style={styles.errorText2}>{errors.aadharImage}</Text>
                        )}
                        <View style={styles.ImageViews}>
                          {
                            imageData && aadharImage ? (
                              <Image
                                source={{
                                  uri: aadharImage
                                }}
                                style={styles.imageView2}
                              />
                            ) : (
                              kycData?.aadhar?.front_image && kycData?.aadhar?.front_image.startsWith('https://silver.fieldkonnect.io') ? (
                                <Image
                                  source={{
                                    uri: kycData?.aadhar?.front_image
                                  }}
                                  style={styles.imageView2}
                                />
                              ) : (
                                kycData?.aadhar?.front_image ? (
                                  <Image
                                    source={{
                                      uri: `${API_URL}${kycData?.aadhar?.front_image}`
                                    }}
                                    style={styles.imageView2}
                                  />
                                ) : (
                                  <View style={[styles.imageView2, {
                                    backgroundColor: COLORS.darkerBlue,
                                  }]} />
                                )
                              )
                            )
                          }
                          {
                            aadharImageBack && aadharImageBack ? (
                              <Image
                                source={{
                                  uri: aadharImageBack
                                }}
                                style={styles.imageView2}
                              />
                            ) : (
                              kycData?.aadhar?.back_image && kycData?.aadhar?.back_image.startsWith('https://silver.fieldkonnect.io') ? (
                                <Image
                                  source={{
                                    uri: kycData?.aadhar?.back_image
                                  }}
                                  style={styles.imageView2}
                                />
                              ) : (
                                kycData?.aadhar?.back_image ? (
                                  <Image
                                    source={{
                                      uri: `${API_URL}${kycData?.aadhar?.back_image}`
                                    }}
                                    style={styles.imageView2}
                                  />
                                ) : (
                                  <View style={[styles.imageView2, {
                                    backgroundColor: COLORS.darkerBlue,
                                  }]} />
                                )
                              )
                            )
                          }
                        </View>
                        {errors.aadharBackImage && touched.aadharBackImage && (
                          <Text style={[styles.errorText2, { textAlign: 'right' }]}>{errors.aadharBackImage}</Text>
                        )}

                      </View>
                      <View style={styles.pointContainer}>
                        <Text style={styles.titleText}>{t('PAN_CARD')}</Text>
                        <View style={styles.textContainer}>
                          <Text style={styles.text}>{t('PAN_CARD_NUMBER')}</Text>
                          {
                            kycData?.pan?.status == 1 ? <Text style={[styles.verifiedText, { color: COLORS.offgreen }]}>{strings.VERIFIED}</Text>
                              : kycData?.pan?.status == 0 && kycData?.pan?.number ? <Text style={[styles.verifiedText, { color: COLORS.pendingColour }]}>{strings.PENDING}</Text>
                                : kycData?.pan?.status == 2 ? <Text style={[styles.verifiedText, { color: COLORS.extraFadeRrrorRed }]}>Reject</Text>
                                  : null
                          }
                        </View>
                        <View style={[styles.inputBox, 
                          { borderColor:  COLORS.lightBlue }]}>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='characters'
                            placeholderTextColor={'grey'}
                            // value={values.panNo}
                            value={panCardNumber}
                            onChangeText={(text) => setPanCardNumber(text)}
                            editable={kycData?.pan?.status == 1 ? false : true}
                            // onChangeText={handleChange('panNo')}
                            // onBlur={handleBlur('panNo')}
                            placeholder={t('PAN_CARD_PLACEHOLDER')}
                          />
                        </View>
                        {/* {errors.panNo && touched.panNo &&
                          <Text style={styles.errorText}>
                            {errors.panNo}*</Text>
                        } */}
                        {
                          kycData?.pan?.status == 1 ? (
                            <View style={{ marginTop: 20 }} />
                          ) : (
                            <TouchableOpacity style={styles.dragContainer} onPress={() => {
                              setModalVisible(true)
                              setImageData({ type: 2, imageValue: setFieldValue, width: 340, height: 160 });
                            }}>
                              <AttactmentIcon />
                              <View style={styles.view}>
                                <Text style={styles.dragText}>{t('OPEN_A_CAMERA')}</Text>
                              </View>
                              <Text style={styles.imageText}>{t('PAN_CARD_IMAGE')}</Text>
                            </TouchableOpacity>
                          )
                        }
                        {/* {errors.panCardImage && touched.panCardImage && (
                          <Text style={styles.errorText2}>{errors.panCardImage}</Text>
                        )} */}
                        {
                          panCardImage && panCardImage ? (
                            <Image
                              source={{
                                uri: panCardImage
                              }}
                              style={styles.imageView}
                            />
                          ) : (
                            kycData?.pan?.image && kycData?.pan?.image.startsWith('https://silver.fieldkonnect.io') ? (
                              <Image
                                source={{
                                  uri: kycData?.pan?.image
                                }}
                                resizeMode='stretch'
                                style={styles.imageView}
                              />
                            ) : (
                              kycData?.pan?.image ? (
                                <Image
                                  source={{
                                    uri: `${API_URL}${kycData?.pan?.image}`
                                  }}
                                  style={styles.imageView}
                                />
                              ) : (
                                <View style={[styles.imageView, {
                                  backgroundColor: COLORS.darkerBlue,
                                }]} />
                              )
                            )
                          )
                        }
                      </View>
                      <View style={styles.pointContainer}>
                        <Text style={styles.titleText}>{t('BANK_PASS_BOOK')}</Text>
                        <View style={styles.textContainer}>
                          <Text style={[styles.text, { width: '50%' }]}>{t('ACCOUNT_HOLDER_NAME')}</Text>
                          {
                            kycData?.bank_details?.status == 1 ? <Text style={[styles.verifiedText, { color: COLORS.offgreen }]}>{strings.VERIFIED}</Text>
                              : kycData?.bank_details?.status == 0 && kycData?.bank_details?.account_number ? <Text style={[styles.verifiedText, { color: COLORS.pendingColour }]}>{strings.PENDING}</Text>
                                : kycData?.bank_details?.status == 2 ? <Text style={[styles.verifiedText, { color: COLORS.extraFadeRrrorRed }]}>Reject</Text>
                                  : null
                          }
                        </View>
                        <View style={[styles.inputBox, { borderColor: COLORS.lightBlue }]}>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            value={accountholderName}
                            editable={kycData?.bank_details?.status == 1 ? false : true}
                            onChangeText={(text) => setAccountHolderName(text)}
                            // value={values.holderName}
                            // onChangeText={handleChange('holderName')}
                            // onBlur={handleBlur('holderName')}
                            placeholder={t('NAME_PLACEHOLDER')}
                          />
                        </View>
                        {/* {errors.holderName && touched.holderName &&
                          <Text style={styles.errorText}>
                            {errors.holderName}*</Text>
                        } */}
                        <Text style={[styles.text, { marginTop: 15 }]}>{t('ACCOUNT_NUMBER')}</Text>
                        <View style={[styles.inputBox, { borderColor: COLORS.lightBlue }]}>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            keyboardType='numeric'
                            placeholderTextColor={'grey'}
                            value={accountholderNumber}
                            editable={kycData?.bank_details?.status == 1 ? false : true}
                            onChangeText={(text) => setAccountholderNumber(text)}
                            // value={values.accountNo}
                            // onChangeText={handleChange('accountNo')}
                            // onBlur={handleBlur('accountNo')}
                            placeholder={t('MOBILE_PLACEHOLDER')}
                          />
                        </View>
                        {/* {errors.accountNo && touched.accountNo &&
                          <Text style={styles.errorText}>
                            {errors.accountNo}*</Text>
                        } */}
                        <Text style={[styles.text, { marginTop: 15 }]}>{t('IFSC_CODE')}</Text>
                        <View style={[styles.inputBox, { borderColor: COLORS.lightBlue }]}>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            value={ifscCode}
                            onChangeText={(text) => setIfscCode(text)}
                            editable={kycData?.bank_details?.status == 1 ? false : true}
                            // value={values.ifsc}
                            // onChangeText={handleChange('ifsc')}
                            // onBlur={handleBlur('ifsc')}
                            placeholder={t('IFSC_CODE_PLACEHOLDER')}
                          />
                        </View>
                        {/* {errors.ifsc && touched.ifsc &&
                          <Text style={styles.errorText}>
                            {errors.ifsc}*</Text>
                        } */}
                        <Text style={[styles.text, { marginTop: 15 }]}>{t('BANK_NAME')}</Text>
                        <View style={[styles.inputBox, { borderColor: COLORS.lightBlue }]}>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            value={bankName}
                            onChangeText={(text) => setBankName(text)}
                            editable={kycData?.bank_details?.status == 1 ? false : true}
                            // value={values.bankName}
                            // onChangeText={handleChange('bankName')}
                            // onBlur={handleBlur('bankName')}
                            placeholder={t('BANK_NAME_PLACEHOLDER')}
                          />
                        </View>
                        {/* {errors.bankName && touched.bankName &&
                          <Text style={styles.errorText}>
                            {errors.bankName}*</Text>
                        } */}
                        {
                          kycData?.bank_details?.status == 1 ? null : (
                            <TouchableOpacity style={styles.dragContainer} onPress={() => {
                              setModalVisible(true)
                              setImageData({ type: 3, imageValue: setFieldValue, width: 340, height: 160 });
                            }} >
                              <AttactmentIcon />
                              <View style={styles.view}>
                                <Text style={styles.dragText}>{t('OPEN_A_CAMERA')}</Text>
                              </View>
                              <Text style={styles.imageText}>{t('BANK_PASS_BOOK')}</Text>
                            </TouchableOpacity>
                          )
                        }
                        {/* {errors.passbookImage && touched.passbookImage && (
                          <Text style={styles.errorText2}>{errors.passbookImage}</Text>
                        )} */}
                        <View style={{ marginTop: kycData?.bank_details?.status == 1 ? 20 : 0 }}>

                          {
                            passbookImage && passbookImage ? (
                              <Image
                                source={{
                                  uri: passbookImage
                                }}
                                style={styles.imageView}
                              />
                            ) : (
                              kycData?.bank_details?.passbook_image && kycData?.bank_details?.passbook_image.startsWith('https://silver.fieldkonnect.io') ? (
                                <Image
                                  source={{
                                    uri: kycData?.bank_details?.passbook_image
                                  }}
                                  style={styles.imageView}
                                />
                              ) : (
                                kycData?.bank_details?.passbook_image ? (
                                  <Image
                                    source={{
                                      uri: `${API_URL}${kycData?.bank_details?.passbook_image}`
                                    }}
                                    style={styles.imageView}
                                  />
                                ) : (
                                  <View style={[styles.imageView, {
                                    backgroundColor: COLORS.darkerBlue,
                                  }]} />
                                )
                              )
                            )
                          }
                        </View>
                      </View>
                      <View style={styles.pointContainer}>
                        <Text style={styles.titleText}>{t('GST_CERTIFICATION')}</Text>
                        <View style={styles.textContainer}>
                          <Text style={styles.text}>{t('GST_NUMBER')}</Text>
                          {
                            kycData?.gstin?.status == 1 ? <Text style={[styles.verifiedText, { color: COLORS.offgreen }]}>{strings.VERIFIED}</Text>
                              : kycData?.gstin?.status == 0 && kycData?.gstin?.number ? <Text style={[styles.verifiedText, { color: COLORS.pendingColour }]}>{strings.PENDING}</Text>
                                : kycData?.gstin?.status == 2 ? <Text style={[styles.verifiedText, { color: COLORS.extraFadeRrrorRed }]}>Reject</Text>
                                  : null
                          }
                        </View>
                        <View style={[styles.inputBox, { borderColor: COLORS.lightBlue }]}>
                          <TextInput
                            style={styles.innerBox}
                            autoCapitalize='none'
                            placeholderTextColor={'grey'}
                            keyboardType='default'
                            value={gstNumber}
                            maxLength={15}
                            editable={kycData?.gstin?.status == 1 ? false : true}
                            onChangeText={(text) => setGstNumber(text)}
                            // onBlur={handleBlur('gstNo')}
                            placeholder={t('GST_NUMBER_PLACEHOLDER')}
                          />
                        </View>
                        {/* {errors.gstNo && touched.gstNo &&
                          <Text style={styles.errorText}>
                            {errors.gstNo}*</Text>
                        } */}
                        {
                          kycData?.gstin?.status == 1 ? (
                            <View style={styles.image} />
                          ) : (
                            <TouchableOpacity style={styles.dragContainer} onPress={() => {
                              setModalVisible(true)
                              setImageData({ type: 4, imageValue: setFieldValue, width: 340, height: 160 });
                            }}>
                              <AttactmentIcon />
                              <View style={styles.view}>
                                <Text style={styles.dragText}>{t('OPEN_A_CAMERA')}</Text>
                              </View>
                              <Text style={styles.imageText}>{t('GST_NUMBER_IMAGE')}</Text>
                            </TouchableOpacity>
                          )
                        }
                        {/* {errors.gstImage && touched.gstImage && (
                          <Text style={styles.errorText2}>{errors.gstImage}</Text>
                        )} */}
                        {
                          gstImage && gstImage ? (
                            <Image
                              source={{
                                uri: gstImage
                              }}
                              style={styles.imageView}
                            />
                          ) : (
                            kycData?.gstin?.image && kycData?.gstin?.image.startsWith('https://silver.fieldkonnect.io') ? (
                              <Image
                                source={{
                                  uri: kycData?.gstin?.image
                                }}
                                style={styles.imageView}
                              />
                            ) : (
                              kycData?.gstin?.image ? (
                                <Image
                                  source={{
                                    uri: `${API_URL}${kycData?.gstin?.image}`
                                  }}
                                  style={styles.imageView}
                                />
                              ) : (
                                <View style={[styles.imageView, {
                                  backgroundColor: COLORS.darkerBlue,
                                }]} />
                              )
                            )
                          )
                        }
                      </View>
                      <View style={styles.footer} >
                        <SubmitButton title={t('SUBMIT')} pressing={handleSubmit} width={"100%"} loaderWidthh={50} loader={loading} />
                      </View>
                      <PrivacyContainer number={'+919990828928'} />
                    </View>
                  </View >
                </>
              )
            }}
          </Formik >
        <Modal
          visible={modalVisible}
          // animationType="slide"
          transparent={true}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <TouchableOpacity onPress={() => {
                console.log(imageData, '77')
                onSelectCamera(imageData)
              }} style={styles.camera}>
                <CameraIcon />
                <Text style={styles.optionText}>Camera</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => {
                // if (imageData?.type == 1) {
                //   chooseFromLibrary(imageData)
                // } else {
                onSelectGallery(imageData)
                // }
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
      </KeyboardAwareScrollView>
    </SafeAreaView >
  )
}

export default KYCScreen