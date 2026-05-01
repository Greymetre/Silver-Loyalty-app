import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Platform, KeyboardAvoidingView, Image, Alert, Modal } from 'react-native'
import React, { useContext, useEffect, useRef, useState } from 'react'
import Header from '../../component/header/Header'
import { strings } from '../../utils/strings'
import SubmitButton from '../../component/ButtonCotainer/SubmitButton'
import { styles } from './styles'
import { AttactmentIcon, CameraIcon, PhotosIcon } from '../../component/svgImg'
import PrivacyContainer from '../../component/privacyContainer/PrivacyContainer'
import { AuthContext } from '../../component/auth/AuthContext'
import { COLORS, ms } from '../../style'
import { API_URL } from '../../services/api_helper'
import ImagePicker from 'react-native-image-crop-picker';
import { useTranslation } from 'react-i18next'
import { DamageQrcodeValidation } from '../../utils/Schema'
import { Formik } from 'formik'
import { requestDamangeQrcode } from '../../services/backend_helper'
import emitter from '../../component/emitter/emitter'

type DamageQRCodeProps = {
    navigation: any
    route: any
}

const DamageQRCode = ({ navigation, route }: DamageQRCodeProps) => {
    const { userToken, userDetails }: any = useContext(AuthContext)
    const [kycData, setKycData] = useState<any>('')
    const [imageData, setImageData] = useState<any>()
    const [serialNumber, setSerialNumber] = useState<any>()
    const [firstAttact, setFirstAttact] = useState<any>();
    const [secondAttact, setSecondAttact] = useState<any>();
    const [thirdAttact, setThirdAttact] = useState<any>();
    const [modalVisible, setModalVisible] = useState(false);
    const { t } = useTranslation();
    const [loading, setLoading] = useState(false);

    const onSelectCamera = (imageData: any) => {
        const { type,imageValue, width, height } = imageData;
        setModalVisible(false);
        openCamera(type, imageValue,width, height);
    };

    const onSelectGallery = (imageData: any) => {
        console.log('5445')
        const { type, imageValue,width, height } = imageData;
        setModalVisible(false);
        takePhotoFromLibray(type,imageValue, width, height);
    };

    const takePhotoFromLibray = (type: any,imageValue: any, width: any, height: any,) => {
        console.log(type, width, height, '255')
        setTimeout(() => {
        ImagePicker.openPicker({
            cropping: false,
        }).then(image => {
            if (type == 1) {
                setFirstAttact(image?.path);
                imageValue('attactmentFirst', `${image.path}`)
            }
            else if (type == 2) {
                setSecondAttact(image?.path)
                imageValue('attactmentSecond', `${image.path}`)
            } else if (type == 3) {
                setThirdAttact(image?.path)
                imageValue('attactmentThird', `${image.path}`)
            }
            console.log(image);
        });
    }, 500);
    }
    const openCamera = (type: any,imageValue: any, width: any, height: any,) => {
        setTimeout(() => {
        ImagePicker.openCamera({
            cropping: false,
        }).then(image => {
            if (type == 1) {
                setFirstAttact(image?.path);
                imageValue('attactmentFirst', `${image.path}`)
            }
            else if (type == 2) {
                setSecondAttact(image?.path)
                imageValue('attactmentSecond', `${image.path}`)
            } else if (type == 3) {
                setThirdAttact(image?.path)
                imageValue('attactmentThird', `${image.path}`)
            }
            console.log(image);
        });
    }, 500);
    };
    const submitQRCODE = async (values: any) => {
        const data: any = {
            customer_id: userDetails?.id,
            token: userToken,
            coupon_code: serialNumber,
            damageattach1: firstAttact,
            // damageattach2: secondAttact,
            // damageattach3: thirdAttact,
        }
        try {
            setLoading(true)
            await requestDamangeQrcode(data)
                .then(async (res: any) => {
                    console.log(res, '44')
                    if (res?.status == 'success') {
                        const data = { heading: "login", message: res?.message }
                        emitter.emit("alert", data)
                        navigation.goBack()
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
    return (
        <SafeAreaView style={styles.container}>
            <SafeAreaView />
            <KeyboardAvoidingView style={{ flex: 1, backgroundColor: COLORS.offwhite }} behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={35}>
                <ScrollView contentContainerStyle={{ flexGrow: 1, backgroundColor: COLORS.offwhite }} keyboardDismissMode='on-drag'>
                    <View style={styles.innercontainer}>
                        <Header
                            navigation={navigation}
                            centerView={false}
                            rightView={false}
                            onBackPress={() => {
                                navigation.goBack()
                            }}
                            leftView={true} />
                        <Formik
                            validationSchema={DamageQrcodeValidation}
                            enableReinitialize={true}
                            initialValues={{
                                attactmentFirst: ''
                                // attactmentSecond: '',
                                // attactmentThird: ''
                            }}
                            onSubmit={async values => {
                                console.log('ddjdj', values)
                                submitQRCODE(values)
                            }}
                        >
                            {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldValue }) => {
                                return (
                                    <>
                                        <View style={styles.mainContainer}>
                                            <View style={styles.pointContainer}>
                                                <View style={{ paddingHorizontal: ms(1) }}>
                                                    <Text style={styles.titleText}>{t('DAMAGE_SCAN')}</Text>
                                                    <Text style={styles.attactmentText}>Attachment-1</Text>
                                                    <Image
                                                        source={require('../../../assets/image/DummyQrImage.png')}
                                                        style={styles.imageView} resizeMode='stretch'
                                                    />
                                                    <View style={styles.textContainer}>
                                                        <Text style={styles.text}>Enter Serial Number (Optional)</Text>
                                                    </View>
                                                    <View style={[styles.inputBox, { borderColor: COLORS.lightBlue }]}>
                                                        <TextInput
                                                            style={styles.innerBox}
                                                            autoCapitalize='none'
                                                            placeholderTextColor={'grey'}
                                                            // keyboardType='number-pad'
                                                            maxLength={12}
                                                            value={serialNumber}
                                                            onChangeText={(text) => { setSerialNumber(text) }}
                                                            // onBlur={handleBlur('aadharNo')}
                                                            placeholder={strings.ENTERSERIALNUMBER}
                                                        />
                                                    </View>
                                                    {errors.attactmentFirst && touched.attactmentFirst && (
                                                        <Text style={styles.errorText2}>{errors.attactmentFirst}</Text>
                                                    )}
                                                    <View style={{
                                                        flexDirection: 'row', justifyContent: 'space-between',
                                                        width: '100%', alignItems: 'center'
                                                    }}>
                                                        <TouchableOpacity style={styles.dragContainer} onPress={() => {
                                                            setModalVisible(true)
                                                            setImageData({
                                                                type: 1, width: 165,
                                                                imageValue: setFieldValue,
                                                                height: 147
                                                            });
                                                        }}>
                                                            <AttactmentIcon />
                                                            <View style={styles.view}>
                                                                <Text style={styles.dragText}>Upload Image</Text>
                                                            </View>
                                                        </TouchableOpacity>

                                                        <View style={{
                                                            width: '48%'
                                                        }}>
                                                            {/* {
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
                                            } */}
                                                            {
                                                                imageData && firstAttact ? (
                                                                    <Image
                                                                        source={{
                                                                            uri: firstAttact
                                                                        }}
                                                                        style={styles.imageView2}
                                                                    />
                                                                ) : (
                                                                    <View style={[styles.imageView2, {
                                                                        backgroundColor: COLORS.darkerBlue,
                                                                    }]} />
                                                                )
                                                            }
                                                        </View>
                                                    </View>
                                                    
                                                </View>
                                                {/* <View style={styles.borderView} />
                                                <View style={{ paddingHorizontal: ms(1) }}>
                                                    <Text style={styles.attactmentText}>Attachment-2</Text>
                                                    <Image
                                                        source={require('../../../assets/image/DummyQrImage.png')}
                                                        style={styles.imageView} resizeMode='stretch'
                                                    />
                                                     {errors.attactmentSecond && touched.attactmentSecond && (
                                                        <Text style={styles.errorText2}>{errors.attactmentSecond}</Text>
                                                    )}
                                                    <View style={{
                                                        flexDirection: 'row', justifyContent: 'space-between',
                                                        width: '100%', alignItems: 'center'
                                                    }}>
                                                        <TouchableOpacity style={styles.dragContainer} onPress={() => {
                                                            setModalVisible(true)
                                                            setImageData({
                                                                type: 2, width: 165,
                                                                imageValue: setFieldValue,
                                                                height: 147
                                                            });
                                                        }}>
                                                            <AttactmentIcon />
                                                            <View style={styles.view}>
                                                                <Text style={styles.dragText}>Upload Image</Text>
                                                            </View>
                                                        </TouchableOpacity>
                                                        <View style={{
                                                            width: '48%'
                                                        }}>
                                                            {
                                                                imageData && secondAttact ? (
                                                                    <Image
                                                                        source={{
                                                                            uri: secondAttact
                                                                        }}
                                                                        style={styles.imageView2}
                                                                    />
                                                                ) : (
                                                                    <View style={[styles.imageView2, {
                                                                        backgroundColor: COLORS.darkerBlue,
                                                                    }]} />
                                                                )
                                                            }
                                                        </View>
                                                    </View>
                                                </View>
                                                <View style={styles.borderView} />
                                                <View style={{ paddingHorizontal: ms(1) }}>
                                                    <Text style={styles.attactmentText}>Attachment-3 (Optional)</Text>
                                                    <Image
                                                        source={require('../../../assets/image/DummyQrImage.png')}
                                                        style={styles.imageView} resizeMode='stretch'
                                                    />
                                                     {errors.attactmentThird && touched.attactmentThird && (
                                                        <Text style={styles.errorText2}>{errors.attactmentThird}</Text>
                                                    )}
                                                    <View style={{
                                                        flexDirection: 'row', justifyContent: 'space-between',
                                                        width: '100%', alignItems: 'center'
                                                    }}>
                                                        <TouchableOpacity style={styles.dragContainer} onPress={() => {
                                                            setModalVisible(true)
                                                            setImageData({
                                                                type: 3, width: 165,
                                                                imageValue: setFieldValue,
                                                                height: 147
                                                            });
                                                        }}>
                                                            <AttactmentIcon />
                                                            <View style={styles.view}>
                                                                <Text style={styles.dragText}>Upload Image</Text>
                                                            </View>
                                                        </TouchableOpacity>
                                                        <View style={{
                                                            width: '48%'
                                                        }}>
                                                            {
                                                                imageData && thirdAttact ? (
                                                                    <Image
                                                                        source={{
                                                                            uri: thirdAttact
                                                                        }}
                                                                        style={styles.imageView2}
                                                                    />
                                                                ) : (
                                                                    <View style={[styles.imageView2, {
                                                                        backgroundColor: COLORS.darkerBlue,
                                                                    }]} />
                                                                )
                                                            }
                                                        </View>
                                                    </View>
                                                </View> */}
                                            </View>
                                            <View style={{ marginTop: 30 }} >
                                                <SubmitButton title={t('SUBMIT')} pressing={handleSubmit} width={"100%"}  loaderWidthh={50} loader={loading}/>
                                            </View>
                                            <PrivacyContainer number={'+919990828928'} />

                                        </View>
                                    </>
                                )
                            }}
                        </Formik>
                    </View >
                </ScrollView>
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
                            }} style={{ flexDirection: 'row', marginVertical: 10 }}>
                                <CameraIcon />
                                <Text style={styles.optionText}>Camera</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => {
                                onSelectGallery(imageData)
                            }} style={{ flexDirection: 'row', marginVertical: 10 }}>
                                <PhotosIcon />
                                <Text style={styles.optionText}>Gallery</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => setModalVisible(false)} style={{ alignItems: 'flex-end' }}>
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
            </KeyboardAvoidingView>
        </SafeAreaView >
    )
}

export default DamageQRCode


