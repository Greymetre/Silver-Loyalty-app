import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Image, ActivityIndicator, RefreshControl, Platform, FlatList, ImageBackground, ToastAndroid, Keyboard, Alert, StatusBar } from 'react-native'
import React, { useContext, useEffect, useRef, useState } from 'react'
import { strings } from '../../utils/strings'
import Header from '../../component/header/Header'
import { styles } from './styles'
import PointScreen from '../../component/pointsContainer/PointScreen'
import { COLORS, ms } from '../../style'
import { shadowStyle } from '../../style/typography'
import LinearGradient from 'react-native-linear-gradient'
import { ArrowDown, AttactmentIcon, BlackCalendarIcon, CalendarIcon, CameraIcon, CancelIcon, CloseIcon, FilterIcon, PhotosIcon, SearchIcon, SmallCouponIcon } from '../../component/svgImg'
import { AuthContext } from '../../component/auth/AuthContext'
import { requestCompaintDetail, requestCompaintOptionsList, requestComplaintNotes, requestComplaintStatusUpdate, requestDetailStatusChange, requestJobTypeOptions, requestServiceBillDetail, requestServiceBillEmpDetail, requestServiceBillStatusUpdate, } from '../../services/backend_helper'
import Loader from '../../component/loader/Loader'
import { useTranslation } from 'react-i18next'
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet'
import DateTimePicker from '@react-native-community/datetimepicker'
import Header1 from '../../component/header/Header1'
import { fonts, formatDateTime, height, width } from '../../utils/misc'
import Modal from 'react-native-modal';
import { Dropdown } from 'react-native-element-dropdown'

import ImagePicker from 'react-native-image-crop-picker';
import SubmitButton from '../../component/ButtonCotainer/SubmitButton'
import emitter from '../../component/emitter/emitter'
import ImageResizer from '@bam.tech/react-native-image-resizer';
import RNFS from 'react-native-fs';
import { useFocusEffect } from '@react-navigation/native'

type ServiceBillDetailProps = {
  navigation: any
  route: any
}



const ServiceBillDetail = ({ navigation, route }: ServiceBillDetailProps) => {

  const { t } = useTranslation();
  const [cardData, setCardData] = useState(new Array(3).fill(0))
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(false);
  const { userToken, userDetails, userType }: any = useContext(AuthContext)
  const [attachImage, setAttachImage] = useState<any>('')
  const [data, setData] = useState<any>()

  const [status, setStatus] = useState<any>()


  const [attachImageVisible, setAttachImageVisible] = useState(false);




  useFocusEffect(
    React.useCallback(() => {
      fetchCompaintData()
      return () => {
      };
    }, [])
  );

  const fetchCompaintData = async () => {
    const Id = route?.params?.id;
    try {
      setLoading(true)
      const res = await requestServiceBillEmpDetail(Id, userType);
      setData(res?.data)
      console.log(JSON.stringify(res?.data), '((******((')
      setStatus(res?.data?.service_bill?.status)
      setLoading(false)
      if (res?.status == 'error') {
        const data = { heading: "failed", message: res?.message }
        emitter.emit("alert", data)
      }
    } catch (error) {
      setLoading(false)
      console.log('Service bill detail Data Response >>>>  ', error);
    }
  };




  const onUpdateStatus = async (status: any, page: any) => {
    const complaintId = Number(route?.params?.id);
    if (!complaintId) {
      console.error('Complaint ID is missing');
      setLoader(false);
      return;
    }

    setLoader(true);
    try {
      const res = await requestServiceBillStatusUpdate(
        complaintId,
        status,
        userToken,
        userType
      );
      console.log(res, 'res');
      if (res?.status === true) {
        console.log('Service bill status updated successfully');
        fetchCompaintData();
      } else {
        const data = { heading: 'failed', message: `${res?.message}` };
        emitter.emit('alert', data);
      }
    } catch (error) {
      console.log('Error response >>>>', error);
    } finally {
      setLoader(false);
    }
  };



  const rightHeaderIcon = () => {
    return (
      <View style={{ paddingLeft: 40 }} />
    )
  }

  const DetailRow = ({ label, value }: any) => (
    <View style={styles.cDeatilBox}>
      <Text style={[styles.dateText, { fontFamily: label == 'Total-' ? fonts.PoppinsBold : fonts.PoppinsRegular }]}>{label}</Text>
      {label == 'Warranty Status-' ?
        <Text style={[styles.dateText1, {
          fontFamily: fonts.PoppinsBold,
          color: value == 'No' ? COLORS.redColour : COLORS.green
        }]}>{value || '-'}</Text>
        :
        label == 'Current Status-' ?
          <Text style={[styles.dateText1, {
            fontFamily: fonts.PoppinsBold,
            color: value == 'Cancel' ? COLORS.redColour : COLORS.greenactive
          }]}>{value || '-'}</Text>
          :
          <Text style={[styles.dateText1, { fontFamily: label == 'Total-' ? fonts.PoppinsBold : fonts.PoppinsRegular }]}>{value || '-'}</Text>
      }
    </View>
  );
  const images = data?.images || {};
  const imagesArray = Object.keys(images)
    .filter(key => images[key][0].name !== 'no-image.png')  // Access the first element and check its name
    .map(key => ({
      key,
      ...images[key][0]  // Spread the properties of the first element
    }));

  const totalQuantity = data?.service_bill_products?.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  );

  const totalSubtotal = data?.service_bill_products?.reduce(
    (sum, item) => sum + (Number(item.quantity || 0) * Number(item.subtotal || 0)),
    0
  );
  console.log("userDetails?.user_type?.[0]", userDetails?.user_type?.[0])
  return (
    <View style={styles.Wholecontainer}>
      <SafeAreaView />
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <Header1
        navigation={navigation}
        centerView={true}
        rightHeaderButton={rightHeaderIcon}
        title={t('SERVICE_BILL_DETAIL')}
        rightView={true} onBackPress={() => {
          navigation.goBack()
        }}
        leftView={true} />

      {loading ? <ActivityIndicator size={'large'} color={COLORS.blue} /> :
        <>
          <View style={{
            backgroundColor: COLORS.offwhite,
            paddingHorizontal: '4%',
            paddingTop: '4%',
          }}>
            <Text style={{
              fontFamily: fonts.PoppinsMedium,
              color: COLORS.black,
              fontSize: 12
            }}>{'Service Bill No.'}</Text>
            <Text style={{
              fontFamily: fonts.PoppinsBold,
              color: COLORS.black,
              fontSize: 14
            }}>#{data?.serviceBillNo}</Text>
          </View>
          <View style={{
            backgroundColor: COLORS.offwhite,
            paddingHorizontal: '4%',
            paddingTop: '4%',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>

            {userType != 'customer' &&
              <>
                {(status == 0) ?
                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    alignSelf: 'center'
                  }}>
                    <TouchableOpacity style={{
                      paddingVertical: 6,
                      paddingHorizontal: 12,
                      borderRadius: 4,
                      alignItems: 'center',
                      backgroundColor: COLORS.openStatusColor
                    }}
                      onPress={() => {
                        onUpdateStatus(1, 0)
                      }}
                    >
                      <Text style={{
                        fontFamily: fonts.PoppinsBold,
                        color: COLORS.white,
                        fontSize: 12
                      }}>{'Clain To Company'}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{
                      paddingVertical: 4,
                      paddingHorizontal: 8,
                      borderRadius: 4,
                      alignItems: 'center',
                      backgroundColor: COLORS.completeStatusColor
                    }}
                      onPress={() => {
                        onUpdateStatus(2, 0)
                      }}
                    >
                      <Text style={{
                        fontFamily: fonts.PoppinsBold,
                        color: COLORS.white,
                        fontSize: 14
                      }}>{'Customer Payble'}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{
                      paddingVertical: 4,
                      paddingHorizontal: 8,
                      borderRadius: 4,
                      alignItems: 'center',
                      backgroundColor: COLORS.cancelledStatusColor,
                    }}
                      onPress={() => {
                        onUpdateStatus(4, 0)
                      }}
                    >
                      <Text style={{
                        fontFamily: fonts.PoppinsBold,
                        color: COLORS.white,
                        fontSize: 12
                      }}>{'Cancel'}</Text>
                    </TouchableOpacity>
                  </View>
                  :
                  status == 1 && userDetails?.user_type?.[0] && userDetails.user_type[0] === 'superadmin' ?
                    <View style={{}}>
                      <TouchableOpacity style={{
                        paddingVertical: 4,
                        paddingHorizontal: 8,
                        borderRadius: 4,
                        alignSelf: 'flex-end',
                        alignItems: 'center',
                        backgroundColor: COLORS.workDoneStatusColor
                      }}
                        onPress={() => {
                          onUpdateStatus(3, 0)
                        }}
                      >
                        <Text style={{
                          fontFamily: fonts.PoppinsBold,
                          color: COLORS.white,
                          fontSize: 12
                        }}>{'Approved'}</Text>
                      </TouchableOpacity>
                    </View>
                    :
                    status == 2 ?
                      <View style={{}}>
                        <TouchableOpacity style={{
                          paddingVertical: 4,
                          paddingHorizontal: 8,
                          borderRadius: 4,
                          alignSelf: 'flex-end',
                          alignItems: 'center',
                          backgroundColor: COLORS.cancelledStatusColor
                        }}
                          onPress={() => {
                            onUpdateStatus(4, 0)
                          }}
                        >
                          <Text style={{
                            fontFamily: fonts.PoppinsBold,
                            color: COLORS.white,
                            fontSize: 12
                          }}>{'Cancel'}</Text>
                        </TouchableOpacity>
                      </View>
                      : null
                }
              </>
            }
          </View>

          <ScrollView contentContainerStyle={{
            flexGrow: 1, backgroundColor: COLORS.offwhite, paddingBottom: 30,
            paddingTop: 10
          }}
            showsVerticalScrollIndicator={false}
            keyboardDismissMode='on-drag'
          >
            <View style={{ width: '92%', alignSelf: 'center' }}>
              <Text style={[styles.titleText, styles.marginTop6]}>{'Service Bill View'}</Text>
              <View style={styles.cardContainer}>
                <DetailRow label="Current Status-" value={data?.service_bill?.service_bill_status_name} />
                <DetailRow label="Division-" value={data?.division} />
                {/* <DetailRow label="Service Center-" value={data?.service_center_name} /> */}
                <DetailRow label="Chategory of Complaint-" value={data?.service_bill?.complaint_type} />
                <DetailRow label="Complaint Type-" value={data?.service_bill?.complaint_type} />
                <DetailRow label="Complaint Reason-" value={data?.service_bill?.complaint_reason} />
                <DetailRow label="Condition of Service-" value={data?.service_bill?.condition_of_service} />
                <DetailRow label="Recieved Product-" value={data?.service_bill?.received_product} />
                <DetailRow label="Nature of Fault-" value={data?.service_bill?.nature_of_fault} />
                <DetailRow label="Service Location-" value={data?.service_bill?.nature_of_fault} />
                <DetailRow label="Repaired/Replacement-" value={data?.service_bill?.repaired_replacement} />
                <DetailRow label="Replacement Tag-" value={data?.service_bill?.replacement_tag} />
                <DetailRow label="Replacement Tag Number-" value={data?.service_bill?.replacement_tag_number} />
              </View>

              <Text style={[styles.titleText, { marginTop: 10 }]}>{'Complaint Detail'}</Text>
              <View style={styles.cardContainer}>
                <DetailRow label="Complaint Serial-" value={data?.product_serail_number} />
                <DetailRow label="Recieved From-" value={data?.recived_from} />
                <DetailRow label="Date-" value={data?.complaint_date} />
                <DetailRow label="Item-" value={data?.item} />
                <DetailRow label="Comments-" value={data?.comments} />
              </View>

              <Text style={[styles.titleText, { marginTop: 10 }]}>{'Warranty Detail'}</Text>
              <View style={styles.cardContainer}>
                <DetailRow label="Product Serial-" value={data?.product_serail_number} />
                <DetailRow label="Product-" value={data?.item} />
                <DetailRow label="Warranty Status Date-" value={data?.warranty_start_date} />
                <DetailRow label="Warranty Upto-" value={data?.warranty_upto} />
                <DetailRow label="Warranty Status-" value={data?.service_bill?.service_bill_status_name} />
              </View>

              <Text style={[styles.titleText, { marginTop: 10 }]}>{'Service Bill Detail'}</Text>
              <View style={[styles.cardContainer, { padding: 0, paddingVertical: 12 }]}>
                {data?.service_bill_products?.length > 0 ? (
                  <FlatList
                    data={data.service_bill_products}
                    keyExtractor={(item, index) => index.toString()}
                    contentContainerStyle={{}}
                    renderItem={({ item }) => (
                      <View style={{
                        backgroundColor: COLORS.offwhite,
                        marginBottom: 14,
                        padding: 10,
                        borderRadius: 12,
                        elevation: 2,
                        shadowColor: '#000',
                        shadowOffset: {
                          width: 0,
                          height: 2,
                        },
                        shadowOpacity: 0.25,
                        shadowRadius: 4,
                        marginHorizontal: 14
                      }}>
                        <DetailRow label="Service Type-" value={item?.service_type_name} />
                        <DetailRow label="Job Type/Description/HP-" value={data?.product_name} />
                        <DetailRow label="Quantity-" value={item?.quantity} />
                        <DetailRow label="Distance (KM)-" value={item?.distance} />
                        <DetailRow label="Appreciation Charges-" value={item?.appreciation} />
                        <DetailRow label="Charges Value-" value={item?.price} />
                        <DetailRow label="Sub Total-" value={item?.subtotal} />
                      </View>
                    )}
                    ListFooterComponent={() => (
                      <View style={{
                        backgroundColor: '#F0F0F0',
                        marginHorizontal: 14,
                        marginTop: 10,
                        padding: 12,
                        borderRadius: 12,
                        elevation: 2,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 2 },
                        shadowRadius: 4,
                        marginBottom: 10
                      }}>
                        {/* <DetailRow label="Total Quantity-" value={totalQuantity} /> */}
                        <DetailRow label="Total-" value={totalSubtotal.toFixed(2)} />
                      </View>
                    )}
                  />
                ) : (
                  <Text style={{ fontSize: 11, paddingLeft: 18 }}>No Data Found</Text>
                )}
              </View>


              <Text style={[styles.titleText, { marginTop: 10 }]}>{'Photos'}</Text>
              <View style={styles.cardContainer}>
                {/* {imagesArray?.length > 0 ? (
                  <FlatList
                    data={imagesArray}
                    keyExtractor={(item, index) => index.toString()}
                    horizontal
                    contentContainerStyle={{}}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item }) => (
                      <TouchableOpacity onPress={() => { setAttachImage(item.thumbnail), setAttachImageVisible(true) }}>
                        <Image
                          source={{ uri: item.thumbnail }}
                          style={{
                            width: 50,
                            height: 50,
                            marginRight: 10,
                            borderRadius: 8,
                            backgroundColor: 'lightgray',
                          }}
                          resizeMode="contain"
                        />
                      </TouchableOpacity>
                    )}
                  />
                ) : (
                  <Text style={{ fontSize: 11, paddingLeft: 6 }}>No attachments found</Text>
                )} */}
                <ScrollView horizontal>
                  {imagesArray?.length > 0 ?
                    <>
                      {imagesArray.map((img) => (
                        <TouchableOpacity onPress={() => { setAttachImage(img.url), setAttachImageVisible(true) }}>
                          <Image
                            key={img.key}
                            source={{ uri: img.url }}
                            style={{
                              width: 100, height: 100, borderRadius: 8, backgroundColor: '#ccc',
                              marginRight: 10
                            }}
                            resizeMode="cover"
                          />
                        </TouchableOpacity>
                        //     <Image
                        //   source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
                        //   style={{ width: 100, height: 100 }}
                        // />
                      ))}
                    </>
                    :
                    <Text style={{ fontSize: 11, paddingLeft: 6 }}>No attachments found</Text>
                  }
                </ScrollView>
              </View>

            </View>
          </ScrollView >


          <Modal
            isVisible={attachImageVisible}
            backdropColor="transparent"
            onBackdropPress={() => setAttachImageVisible(false)}
          >
            <View style={{
              flex: 1, justifyContent: 'center', alignItems: 'center',
              backgroundColor: 'rgba(0,0,0,0.5)', width: width, alignSelf: 'center'
            }}>
              <View style={{ width: 300, padding: 20, paddingTop: 10, backgroundColor: 'white', borderRadius: 10 }}>
                <TouchableOpacity onPress={() => { setAttachImageVisible(false) }}
                  style={{
                    position: 'absolute', top: -10, right: -10
                  }}>
                  <CancelIcon height={30} width={30} />
                </TouchableOpacity>
                <Image
                  source={{ uri: attachImage }}
                  style={{
                    width: '100%',
                    height: width * 0.9,
                    marginTop: 10,
                    borderRadius: 8,
                    backgroundColor: 'lightgray',
                    resizeMode: 'contain'
                  }}
                />
              </View>
            </View>
          </Modal>
        </>
      }










    </View >
  )
}

export default ServiceBillDetail