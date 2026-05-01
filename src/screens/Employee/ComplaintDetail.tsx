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
import { requestCompaintDetail, requestCompaintOptionsList, requestComplaintNotes, requestComplaintStatusUpdate, requestDetailStatusChange, requestJobTypeOptions, } from '../../services/backend_helper'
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

type ComplaintDetailProps = {
  navigation: any
  route: any
}



const ComplaintDetail = ({ navigation, route }: ComplaintDetailProps) => {

  const { t } = useTranslation();
  const [cardData, setCardData] = useState(new Array(3).fill(0))
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(false);
  const { userToken, userDetails, userType }: any = useContext(AuthContext)
  const [attachImage, setAttachImage] = useState<any>('')
  const [data, setData] = useState<any>()

  const [optionData, setOptionData] = useState();
  const actionSheetRef = useRef<ActionSheetRef>(null);
  const [status, setStatus] = useState<any>()
  const [selectedDateTo, setSelectedDateTo] = useState<any>();
  const [workDoneVisible, setWorkDoneVisible] = useState<any>(false)
  const [closeModal, setCloseModal] = useState<any>(false)


  const [doneBy, setDoneBy] = useState('');

  const [remarkText, setRemarkText] = useState<any>('');
  const [modalVisible, setModalVisible] = useState(false);
  const [imageData, setImageData] = useState<any>()

  const [firstAttact, setFirstAttact] = useState<any>();

  const [serviceBillVisible, setServiceBillVisible] = useState(false);
  const [attachImageVisible, setAttachImageVisible] = useState(false);
  const [notesData, setNotesData] = useState<any>()
  const [servieCenterVisible, setServieCenterVisible] = useState(false);
  const [servieCenterModal, setServieCenterModal] = useState(false);
  const [serviceCenterData, setServiceCenterData] = useState<any>([]);
  const [selectedServiceCenter, setSelectedServiceCenter] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);


  const data1 = {
    work_done_option: [
      { key: 'Repairing', value: 'Repairing' },
      { key: 'Replacement', value: 'Replacement' },
      { key: 'Telephonic Complaint Resolve', value: 'Telephonic Complaint Resolve' },
      { key: 'Complaint Cancellation', value: 'Complaint Cancellation' },
    ],
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchCompaintData()
      fetchOptions()
      fetchComplaintNotes()
      return () => {
      };
    }, [])
  );

  const fetchCompaintData = async () => {
    const complaintId = route?.params?.id;
    try {
      setLoading(true)
      const res = await requestCompaintDetail(complaintId, userType);
      setData(res?.data)
      setStatus(res?.data?.complaint_status)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log('Complaint Detail Data Response >>>>  ', error);
    }
  };


  const fetchOptions = async () => {
    try {
      setLoading(true)
      const res = await requestCompaintOptionsList(userType);
      setOptionData(res?.data)
      setServiceCenterData(res?.data?.service_centers)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log('Option >>>>  ', error);
    }
  };
  const fetchComplaintNotes = async () => {
    const complaintId = route?.params?.id;
    try {
      setLoading(true)
      const res = await requestComplaintNotes(complaintId, userType);
      // console.log('0909909', res)
      setNotesData(res?.notes)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log('Notes >>>>  ', error);
    }
  };



  const onUpdateStatus = async (status: any, page: any) => {

    const complaintId = Number(route?.params?.id);
    if (!complaintId) {
      console.error('Complaint ID is missing');
      setLoader(false);
      return;
    }

    let newStatus: any = '';
    let remark: string = '';
    let service_center: any = null;

    if (page === 0) {
      newStatus =
        status === 1 ? 0 :
          status === 0 ? 2 :
            status === 2 ? 3 :
              status === 3 ? 4 : '';
      remark = status === 3 || status === 2 ? remarkText : '';
    } else {
      newStatus = '';
      remark = '';
      service_center = selectedServiceCenter;
    }

    setLoader(true);
    try {
      const res = await requestComplaintStatusUpdate(
        complaintId,
        newStatus,
        remark,
        service_center,
        userToken,
        userType
      );

      console.log(res, 'res');
      if (res?.status === 'success') {
        setRemarkText('');
        console.log('Complaint status updated successfully');
        fetchCompaintData();
        setCloseModal(false);
        setServieCenterVisible(false)
        if (page != 0) {
          const data = { heading: 'login', message: `You are now able to open a complaint.` };
          emitter.emit('alert', data);
        }
      } else {
        if (res?.message === "Service bill missing!.") {
          // setServiceBillVisible(true);
        } else {
          const data = { heading: 'info', message: `${res?.message}` };
          emitter.emit('alert', data);
        }
        console.log('Error updating complaint status', res);
        setCloseModal(false);
        setRemarkText('');
        setServieCenterVisible(false)
      }
    } catch (error) {
      console.log('Error response >>>>', error);
    } finally {
      setLoader(false);
      setCloseModal(false);
      setServieCenterVisible(false)
    }
  };



  const compressImage = async (uri: string) => {
    const resizedImage = await ImageResizer.createResizedImage(uri, 800, 600, 'JPEG', 80);
    return resizedImage.uri;
  };
  // ----------WORK DONE----------
  const onWorkDone = async () => {
    if (!doneBy || doneBy.trim() === '') {
      ToastAndroid.show('Please select who completed the work.', ToastAndroid.SHORT);
      return;
    }

    if (!remarkText || remarkText.trim() === '') {
      ToastAndroid.show('Please provide remarks.', ToastAndroid.SHORT);
      return;
    }

    if (!firstAttact || firstAttact.trim() === '') {
      ToastAndroid.show('Please attach a file.', ToastAndroid.SHORT);
      return;
    }
    const compressedImagePath = await compressImage(firstAttact);
    const complaintId = Number(route?.params?.id);
    const apiId = {
      done_by: doneBy,
      remark: remarkText,
      work_done_attach: compressedImagePath,
      complaintId: complaintId
    };
    console.log("apiIdapiId", apiId)
    setLoader(true);
    await requestDetailStatusChange(apiId, userToken, userType)
      .then(res => {
        console.log(res, 'res');
        if (res?.status == 'success') {
          console.log("RES STATUS", res)
          const data = { heading: "login", message: res?.message }
          emitter.emit("alert", data)
          setFirstAttact('')
          setRemarkText('')
          setFirstAttact('')
          fetchCompaintData()
        } else {
          const errorMessages = Object.values(res.errors)
            .flat()
            .join('\n');

          console.log("Validation Error >>> ", errorMessages);
          const data = { heading: "failed", message: errorMessages };
          emitter.emit("alert", data);
        }
        setLoader(false);
        setWorkDoneVisible(false)
      })
      .catch(error => {
        console.log('word Response >>>>  ', error);
        setLoader(false);
        setWorkDoneVisible(false)
      });
  };
  const handlemonthData = (item) => {
    if (item.value !== doneBy) {
      setDoneBy(item.value);
    }
  };
  const handleServiceCenterData = (item) => {
    setSelectedServiceCenter(item.key);
    setIsDropdownOpen(false);
  };

  const onSelectCamera = (imageData: any) => {
    setModalVisible(false);
    openCamera();
  };

  const onSelectGallery = (imageData: any) => {
    setModalVisible(false);
    takePhotoFromLibray();
  };

  const takePhotoFromLibray = () => {
    setTimeout(() => {
      ImagePicker.openPicker({
        cropping: false,
      }).then(image => {
        setFirstAttact(image?.path);
      });
    }, 500);
  }
  const openCamera = () => {
    setTimeout(() => {
      ImagePicker.openCamera({
        cropping: false,
      }).then(image => {
        setFirstAttact(image?.path);
      });
    }, 500);
  };


  const rightHeaderIcon = () => {
    return (
      <View style={{ paddingLeft: 40 }} />
    )
  }
  const renderItem = (item, selected) => {
    return (
      <View style={[styles.item, { backgroundColor: selected == true ? '#15417E' : 'white' }]}>
        <Text style={[styles.selectedTextStyles, { color: selected == true ? '#fff' : '#0D3E51', }]}>{item.value}</Text>
      </View>
    );
  };


  const downloadImage = async () => {
    const downloadPath = `${RNFS.DocumentDirectoryPath}/downloadedImage.jpg`;
    try {
      const result = await RNFS.downloadFile({
        fromUrl: attachImage,
        toFile: downloadPath,
      }).promise;
      if (result.statusCode === 200) {
        Alert.alert('Success', 'Image downloaded successfully!');
        setAttachImageVisible(false)
      } else {
        const data = { heading: "info", message: `Failed to download image!` }
        emitter.emit("alert", data)
      }
    } catch (error) {
      const data = { heading: "info", message: `An error occurred while downloading the image.` }
      emitter.emit("alert", data)
      console.error(error);
    }
  };



  const DetailRow = ({ label, value }: any) => (
    <View style={styles.cDeatilBox}>
      <Text style={styles.dateText}>{label}</Text>
      {label == 'Warranty Status-' ?
        <Text style={[styles.dateText1, {
          fontFamily: fonts.PoppinsBold,
          color: value == 'No' ? COLORS.redColour : COLORS.green
        }]}>{value || '-'}</Text>
        :
        <Text style={[styles.dateText1]}>{value || '-'}</Text>
      }
    </View>
  );

  return (
    <View style={styles.Wholecontainer}>
      <SafeAreaView />
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <Header1
        navigation={navigation}
        centerView={true}
        rightHeaderButton={rightHeaderIcon}
        title={t('COMPLAINT_DETAIL')}
        rightView={true} onBackPress={() => {
          navigation.goBack()
        }}
        leftView={true} />

      {loading ? <ActivityIndicator size={'large'} color={COLORS.blue} /> :
        <>
          <View style={{
            backgroundColor: COLORS.offwhite, paddingHorizontal: '4%', paddingTop: '4%',
            flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <View>
              <Text style={{
                fontFamily: fonts.PoppinsBold,
                color: COLORS.black,
                fontSize: 14
              }}>{data?.complaint_number}</Text>
              <Text style={{
                fontFamily: fonts.PoppinsMedium,
                color: COLORS.black,
                fontSize: 12
              }}>{data?.complaint_date}</Text>
            </View>
            {userType === 'customer' ?

              (status == 0 || status == 2) &&
              <View style={{}}>
                <TouchableOpacity style={{
                  paddingVertical: 6,
                  paddingHorizontal: 12,
                  borderRadius: 4,
                  alignSelf: 'flex-end',
                  alignItems: 'center',
                  backgroundColor:
                    status == 0 ? COLORS.workDoneStatusColor :
                      status == 2 ? COLORS.completeStatusColor :
                        COLORS.defaultStatusColor,
                }}
                  onPress={() => {
                    if (status === 0) {
                      setWorkDoneVisible(!workDoneVisible);
                    } else if (status === 2 && data?.service_bill == null) {
                      setServiceBillVisible(true);
                    } else if (status === 2 && data?.service_bill != null) {
                      setCloseModal(true);
                    } else {
                      null
                    }
                  }}

                >
                  <Text style={{
                    fontFamily: fonts.PoppinsBold,
                    color: COLORS.white,
                    fontSize: 14
                  }}>{status == 0 ? 'Move To Work Done' :
                    status == 2 ? 'Move To Complete' : ''}</Text>
                </TouchableOpacity>
              </View>
              :
              (status == 1 || status == 0 || status == 2 || status == 3) &&
              <View style={{}}>
                <TouchableOpacity style={{
                  paddingVertical: 6,
                  paddingHorizontal: 12,
                  borderRadius: 4,
                  alignSelf: 'flex-end',
                  alignItems: 'center',
                  backgroundColor:
                    status == 1 ? COLORS.openStatusColor :
                      status == 0 ? COLORS.workDoneStatusColor :
                        status == 2 ? COLORS.completeStatusColor :
                        status == 3 && userDetails?.user_type?.[0] && userDetails.user_type[0] != 'Service Eng' ? COLORS.cancelledStatusColor :
                            'transparent',
                }}
                  onPress={() => {
                    if (status === 0) {
                      setWorkDoneVisible(!workDoneVisible);
                    } else if (status === 1) {
                      if (data?.service_center_name) {
                        onUpdateStatus(status, 0)
                      } else {
                        setServieCenterModal(true)
                      }
                    } else if (status === 3 && userDetails?.user_type?.[0] && userDetails.user_type[0] != 'Service Eng') {
                      setCloseModal(true);
                    } else if (status === 2 && data?.service_bill == null) {
                      setServiceBillVisible(true);
                    } else if (status === 2 && data?.service_bill != null) {
                      setCloseModal(true);
                    } else {
                      // onUpdateStatus(status, 0);
                      null
                    }
                  }}

                >
                  <Text style={{
                    fontFamily: fonts.PoppinsBold,
                    color: COLORS.white,
                    fontSize: 14
                  }}>{status == 1 ? 'Move To Open' :
                    status == 0 ? 'Move To Work Done' :
                      status == 2 ? 'Move To Complete' :
                        status == 3 && userDetails?.user_type?.[0] && userDetails.user_type[0] != 'Service Eng' ? 'Move To Closed' : ''}</Text>
                </TouchableOpacity>
              </View>
            }
          </View>

          <ScrollView contentContainerStyle={{
            flexGrow: 1, backgroundColor: COLORS.offwhite, paddingBottom: 30,
            paddingTop: 10
          }}
            showsVerticalScrollIndicator={false}
            keyboardDismissMode='on-drag'
          // refreshControl={
          //   <RefreshControl
          //     refreshing={refreshing}
          //     onRefresh={() => {
          //       fetchCompaintData();
          //     }} tintColor={COLORS.black}
          //   />
          // }
          >
            <View style={{ width: '92%', alignSelf: 'center' }}>


              {notesData?.length > 0 && <>
                <Text style={[styles.titleText, {}]}>{'Notes'}</Text>
                <View style={styles.cardContainer}>
                  <FlatList
                    data={notesData}
                    keyExtractor={(item, index) => index.toString()}
                    contentContainerStyle={{}}
                    renderItem={({ item }) => (
                      <View style={{ flexDirection: 'row', }}>
                        <Image
                          source={require('../../../assets/image/doublerightarrows.png')}
                          style={{
                            width: 12,
                            height: 12,
                            tintColor: '#7D848D',
                            marginTop: 4
                          }}
                        />
                        <Text style={[styles.dateText, {
                          fontSize: 12,
                          width: '94%',
                          paddingLeft: 10
                        }]}>{`Complaint ${item?.complaint_number} ${item?.Notes} by ${item?.created_by} on ${formatDateTime(item?.created_at)}.`}</Text>
                      </View>
                    )}
                  />
                </View>
              </>
              }

              <Text style={[styles.titleText, styles.marginTop6]}>{'Customer Details'}</Text>
              <View style={styles.cardContainer}>
                <DetailRow label="Customer Name-" value={data?.customer_name} />
                <DetailRow label="Customer Number-" value={data?.customer_number} />
                <DetailRow label="Customer Email-" value={data?.customer_email} />
                <DetailRow label="State-" value={data?.customer_state} />
                <DetailRow label="District-" value={data?.customer_district} />
                <DetailRow label="City-" value={data?.customer_city} />
                <DetailRow label="Place-" value={data?.customer_place} />
                <DetailRow label="Pincode-" value={data?.customer_pincode} />
                <DetailRow label="Address-" value={data?.customer_address} />
              </View>


              <Text style={[styles.titleText, { marginTop: 10 }]}>{'Product Detail'}</Text>
              <View style={styles.cardContainer}>
                <DetailRow label="Compliant-Type-" value={data?.complaint_type_name} />
                <DetailRow label="Compony Sale Bill Date-" value={data?.company_sale_bill_date} />
                <DetailRow label="Service Center-" value={data?.service_center_name} />
                <DetailRow label="Serial Number-" value={data?.product_serail_number} />
                <DetailRow label="Divison-" value={data?.category_name} />
                <DetailRow label="Product Group-" value={data?.group_name} />
                <DetailRow label="Product SAP Code-" value={data?.product_sap_code} />
                <DetailRow label="Product Name-" value={data?.product_name} />
                <DetailRow label="HP-" value={data?.hp} />
                <DetailRow label="Stage-" value={data?.statge} />
                <DetailRow label="Phase-" value={data?.phase} />
                <DetailRow label="Model & Code-" value={data?.model_code} />
                <DetailRow label="Bill By Customer (Party Name)-" value={data?.bill_by_company_party_name} />
                <DetailRow label="Compony Sale Bill No-" value={data?.company_sale_bill_no} />
                <DetailRow label="Bill To Customer (Party Name)-" value={data?.bill_to_customer_party_name} />
                <DetailRow label="Warranty/Customer Bill Date-" value={data?.warranty_customer_bill_date} />
                <DetailRow label="Customer Bill No.-" value={data?.customer_bill_no} />
                <DetailRow label="Warranty Upto-" value={data?.warranty_upto} />
                <DetailRow label="Warranty Status-" value={data?.warranty_status} />
                <DetailRow label="Warranty/Bill-" value={data?.warranty_bill} />
                <DetailRow label="Service Paid/Free-" value={data?.service_type} />
                <DetailRow label="Total Warranty Product In Month-" value={data?.expiry_interval_preiod} />
                <DetailRow label="Service Branch-" value={data?.service_branch} />
                <DetailRow label="Complaint Register By-" value={data?.register_by} />
                <DetailRow label="Product Laying At-" value={data?.product_laying} />
                <DetailRow label="CRM Remark-" value={data?.description} />
                <View style={styles.cDeatilBox}>
                  <Text style={styles.dateText}>{'Warranty Card Invoice-'}</Text>
                </View>
                {data?.warranty_activation_attachments?.length > 0 ? (
                  <FlatList
                    data={data.warranty_activation_attachments}
                    keyExtractor={(item, index) => index.toString()}
                    horizontal
                    contentContainerStyle={{}}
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
                )}
                <View style={styles.cDeatilBox}>
                  <Text style={styles.dateText}>{'Product Photo-'}</Text>
                </View>
                {data?.complaint_attach?.length > 0 ? (
                  <FlatList
                    data={data.complaint_attach}
                    keyExtractor={(item, index) => index.toString()}
                    horizontal
                    contentContainerStyle={{}}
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
                )}
              </View>


              <Text style={[styles.titleText, { marginTop: 10 }]}>{'Word Done Detail'}</Text>
              <View style={styles.cardContainer}>
                <DetailRow label="Action Done by ASC-" value={data?.action_done_by_asc} />
                <DetailRow label="Service Center Remark-" value={data?.service_center_remark} />
                <DetailRow label="Work Done Date-" value={data?.work_done_date} />
                <View style={[styles.cDeatilBox, { justifyContent: 'flex-start' }]}>
                  <Text style={styles.dateText}>{'Attachment-'}</Text>
                </View>
                <View>
                  {data?.complaint_work_done_attach?.length > 0 ? (
                    <FlatList
                      data={data.complaint_work_done_attach}
                      keyExtractor={(item, index) => index.toString()}
                      horizontal
                      contentContainerStyle={{}}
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
                    <Text style={{ fontSize: 11 }}>No attachments found</Text>
                  )}
                </View>
              </View>


              <Text style={[styles.titleText, { marginTop: 10 }]}>{'Complete & Close Detail'}</Text>
              <View style={styles.cardContainer}>
                {data?.service_bill != null ?
                  <>
                    <DetailRow label="Replacement Tag-" value={data?.service_bill?.replacement_tag} />
                    <DetailRow label="Replacement Tag No-" value={data?.replacement_tag_number} />
                    <DetailRow label="Complete Remark-" value={data?.complete_remark} />
                    <DetailRow label="Close Remark-" value={data?.close_remark} />
                    <DetailRow label="Category Of Complaint-" value={data?.service_bill?.service_bill_category} />
                    <DetailRow label="Complaint Type-" value={data?.service_bill?.service_bill_complaint_type} />
                    <DetailRow label="Complaint Reason-" value={data?.service_bill?.service_bill_complaint_reason} />
                    <DetailRow label="Condition Of Service-" value={data?.service_bill?.condition_of_service} />
                    <DetailRow label="Recieved Product-" value={data?.service_bill?.received_product} />
                    <DetailRow label="Nature Of Fault-" value={data?.service_bill?.nature_of_fault} />
                    <DetailRow label="Service Location-" value={data?.service_bill?.service_location} />
                  </>
                  :
                  <Text style={{ fontSize: 11, paddingVertical: 20, textAlign: 'center' }}>No data found</Text>
                }
              </View>

              <Text style={[styles.titleText, { marginTop: 10 }]}>{'Service Bill Detail'}</Text>
              <View style={styles.cardContainer}>
                {data?.service_bill != null ?
                  <>
                    <DetailRow label="Serial No.-" value={data?.product_serail_number} />
                    <DetailRow label="Total Amount-" value={data?.serice_bill_total} />
                    <DetailRow label="Service Bill Date-" value={data?.service_bill_date} />
                    <DetailRow label="Service Bill Status-" value={data?.service_bill?.service_bill_status_name} />
                  </>
                  :
                  <Text style={{ fontSize: 11, paddingVertical: 20, textAlign: 'center' }}>No data found</Text>
                }
              </View>



            </View>
          </ScrollView >
        </>
      }

      <Modal
        isVisible={workDoneVisible}
        onBackdropPress={() => setWorkDoneVisible(false)}
        animationIn={'slideInUp'}
        animationOut={'bounceOutDown'}
        backdropOpacity={0}
        backdropColor="transparent">
        <View
          style={{
            width: width * 1,
            alignSelf: 'center',
          }}>
          <View
            style={styles.detailModalView}>
            <TouchableOpacity onPress={() => { setWorkDoneVisible(false) }}
              style={{
                position: 'absolute', top: 5, right: 5,
              }}>
              <CancelIcon height={30} width={30} />
            </TouchableOpacity>
            <ScrollView showsVerticalScrollIndicator={false} >
              <View style={[styles.currentContainer, { width: '90%', alignSelf: 'center', marginTop: 40 }]}>
                <Dropdown
                  data={data1.work_done_option}
                  search
                  maxHeight={300}
                  labelField="key"
                  valueField="value"
                  style={styles.dropdown}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  placeholder={'Select an Option'}
                  searchPlaceholder="Search..."
                  iconStyle={styles.iconStyle}
                  renderItem={renderItem}
                  itemTextStyle={styles.selectedTextStyle}
                  value={doneBy}
                  onChange={handlemonthData}
                  renderRightIcon={() => <ArrowDown />}
                />
              </View>
              <View style={{ width: '90%', alignSelf: 'center', }}>
                <Text style={{
                  fontSize: 16,
                  fontFamily: fonts.PoppinsMedium,
                  color: 'white'
                }}>{'Remark'}</Text>
                <View style={{
                  paddingHorizontal: '4%',
                  paddingTop: 8,
                  backgroundColor: 'white',
                  height: height * 0.14,
                  borderRadius: 12
                }}>
                  <TextInput
                    value={remarkText}
                    style={{
                      width: '100%',
                      color: COLORS.lightGreen,
                      fontFamily: fonts.PoppinsRegular,
                      opacity: 0.7,
                      fontSize: 16,
                      paddingLeft: 6,
                      textAlignVertical: 'top'
                    }}
                    multiline
                    placeholderTextColor={'rgba(2, 36, 45, 0.7)'}
                    placeholder="Enter Remark"
                    onChangeText={text => setRemarkText(text)}
                    keyboardType="default"
                  />
                </View>

                <Text style={{
                  fontSize: 16,
                  fontFamily: fonts.PoppinsMedium,
                  color: 'white',
                  marginTop: 12
                }}>{'Attach Image'}</Text>
                {!firstAttact ?
                  <TouchableOpacity style={[styles.dragContainer2, {
                    paddingVertical: 20,
                    marginTop: 2,
                  }]} onPress={() => {
                    setModalVisible(true)
                    Keyboard.dismiss();
                  }}>
                    <AttactmentIcon />
                    <Text style={styles.dragText}>{t('OPEN_A_CAMERA')}</Text>
                  </TouchableOpacity>
                  :
                  <ImageBackground
                    source={{
                      uri: firstAttact
                    }}
                    style={styles.imageView2}
                    imageStyle={{ borderRadius: 12 }}
                  >
                    <TouchableOpacity onPress={() => { setFirstAttact('') }}
                      style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        // backgroundColor: COLORS.redColour,
                        // padding: 1,
                        // borderRadius: 20
                      }}>
                      {/* <CloseIcon /> */}

                      <CancelIcon height={30} width={30} />
                    </TouchableOpacity>
                  </ImageBackground>
                }
              </View>
              <View style={{ marginTop: 30 }} >
                <SubmitButton title={t('SUBMIT')}
                  pressing={onWorkDone}
                  width={"90%"}
                  loaderWidthh={50}
                  loader={loader} />
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      <Modal
        isVisible={closeModal}
        onBackdropPress={() => setCloseModal(false)}
        animationIn={'slideInUp'}
        animationOut={'bounceOutDown'}
        backdropOpacity={0}
        backdropColor="transparent">
        <View
          style={{
            width: width * 1,
            alignSelf: 'center',
            position: 'absolute',
            top: height * 0.12
          }}>
          <View
            style={{
              backgroundColor: COLORS.blueGrey,
              elevation: 3,
              height: height * 0.4,
              marginTop: height * 0.01,
              width: '90%',
              alignSelf: 'center',
              borderRadius: 10,
            }}>
            <TouchableOpacity onPress={() => { setCloseModal(false) }}
              style={{
                position: 'absolute', top: 5, right: 5,
                // backgroundColor: COLORS.yellow,
                // padding: 1,
                // borderRadius: 30
              }}>
              {/* <CloseIcon /> */}
              <CancelIcon height={30} width={30} />
            </TouchableOpacity>

            <View style={{ width: '90%', alignSelf: 'center', paddingTop: 20 }}>
              <Text style={{
                fontSize: 16,
                fontFamily: fonts.PoppinsMedium,
                color: 'white'
              }}>{'Remark'}</Text>
              <View style={{
                paddingHorizontal: '4%',
                paddingTop: 6,
                backgroundColor: 'white',
                height: height * 0.2,
                borderRadius: 12
              }}>
                <TextInput
                  value={remarkText}
                  style={{
                    width: '100%',
                    color: COLORS.lightGreen,
                    fontFamily: fonts.PoppinsRegular,
                    opacity: 0.7,
                    fontSize: 16,
                    paddingLeft: 6,
                    textAlignVertical: 'top'
                  }}
                  multiline
                  placeholderTextColor={'rgba(2, 36, 45, 0.7)'}
                  placeholder="Enter Remark"
                  onChangeText={text => setRemarkText(text)}
                  keyboardType="default"
                />
              </View>


            </View>

            <View style={{ marginTop: 30 }} >
              <SubmitButton title={t('SUBMIT')}
                pressing={() => onUpdateStatus(status, 0)}
                width={"90%"}
                loaderWidthh={50}
                loader={loader} />
            </View>

          </View>
        </View>
      </Modal>

      <Modal
        isVisible={modalVisible}
        backdropColor="transparent"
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

      <Modal
        isVisible={serviceBillVisible}
        backdropColor="transparent"
        onBackdropPress={() => setServiceBillVisible(false)}
      >
        <View style={{
          flex: 1, justifyContent: 'center', alignItems: 'center',
          backgroundColor: 'rgba(0,0,0,0.5)', width: width, alignSelf: 'center'
        }}>
          <View style={{ width: 300, padding: 20, backgroundColor: 'white', borderRadius: 10 }}>
            <Text style={{
              fontSize: 18, marginBottom: 20, fontFamily: fonts.PoppinsMedium,
              color: COLORS.productBlue
            }}>{"Service bill is missing."}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <TouchableOpacity onPress={() => { setServiceBillVisible(false) }}
                style={{
                  backgroundColor: COLORS.graySteps,
                  padding: 2,
                  paddingHorizontal: 12,
                  borderRadius: 6
                }}>
                <Text style={{
                  fontSize: 14,
                  color: COLORS.redColour,
                  fontFamily: fonts.PoppinsMedium
                }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => { setServiceBillVisible(false), navigation.navigate(strings.CREATE_SERVICE_BILL, { id: route?.params?.id, serviceCenterStatus: data?.service_center_name }) }}
                style={{
                  backgroundColor: COLORS.buttonBlue,
                  padding: 2,
                  paddingHorizontal: 12,
                  borderRadius: 6
                }}>
                <Text style={{
                  fontSize: 14,
                  color: COLORS.white,
                  fontFamily: fonts.PoppinsMedium
                }}>Add Service bill</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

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
                position: 'absolute', top: -5, right: -5,
                // backgroundColor: COLORS.yellow,
                // padding: 1,
                // borderRadius: 30
              }}>
              {/* <CloseIcon /> */}
              <CancelIcon height={30} width={30} />
            </TouchableOpacity>
            {/* <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', width: '60%' }}
              onPress={downloadImage}>
              <Text>Download Image</Text>
              <Image
                source={require('../../../assets/image/download.png')}
                style={{
                  width: 25,
                  height: 20,
                  marginLeft: 10
                }}
              />
            </TouchableOpacity> */}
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

      {/* -----------SERVICE CENTER ADD---------- */}
      <Modal
        isVisible={servieCenterModal}
        onBackdropPress={() => setServieCenterModal(false)}
        animationIn={'slideInUp'}
        animationOut={'bounceOutDown'}
        backdropOpacity={0.4}>
        <View
          style={{
            width: width * 1,
            alignSelf: 'center',
            position: 'absolute', top: height * 0.14
          }}>
          <View
            style={[styles.detailModalView, {
              height: height * 0.24, marginTop: height * 0.05,
              paddingBottom: 10
            }]}>
            <TouchableOpacity onPress={() => { setServieCenterModal(false) }}
              style={{
                position: 'absolute', top: 5, right: 5,
              }}>
              <CancelIcon height={30} width={30} />
            </TouchableOpacity>
            <Text style={{
              fontSize: 20,
              fontFamily: fonts.PoppinsBold,
              color: 'white',
              textAlign: 'center',
              paddingTop: 10
            }}>{'Do you want to add a Service Center?'}</Text>

            <View style={{
              flexDirection: 'row', alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: '4%',
              marginTop: 20
            }}>
              <TouchableOpacity onPress={() => {
                setServieCenterModal(false)
                setServieCenterVisible(true)
              }}
                style={{
                  backgroundColor: 'green', width: '47%', paddingVertical: 10,
                  borderRadius: 12,
                  justifyContent: 'center',
                  alignItems: 'center'
                }}>
                <Text style={{
                  fontFamily: fonts.PoppinsBold,
                  fontSize: 16,
                  color: '#FFFFFF'
                }}>{'Add'}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => {
                setServieCenterModal(false)
                onUpdateStatus(status, 0)
              }}
                style={{
                  backgroundColor: 'red', width: '47%', paddingVertical: 10,
                  borderRadius: 12,
                  justifyContent: 'center',
                  alignItems: 'center'
                }}>
                <Text style={{
                  fontFamily: fonts.PoppinsBold,
                  fontSize: 16,
                  color: '#FFFFFF'
                }}>{'Cancel'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      {/* -----------SERVICE CENTER ADD---------- */}
      <Modal
        isVisible={servieCenterVisible}
        onBackdropPress={() => setServieCenterVisible(false)}
        animationIn={'slideInUp'}
        animationOut={'bounceOutDown'}
        backdropOpacity={0.4}>
        <View
          style={{
            width: width * 1,
            alignSelf: 'center',
            position: 'absolute', top: height * 0.14
          }}>
          <View
            style={[styles.detailModalView, {
              height: isDropdownOpen ? height * 0.6 : height * 0.3, marginTop: height * 0.05,
              paddingBottom: 20
            }]}>
            <TouchableOpacity onPress={() => { setServieCenterVisible(false) }}
              style={{
                position: 'absolute', top: 5, right: 5,
              }}>
              <CancelIcon height={30} width={30} />
            </TouchableOpacity>
            <Text style={{
              fontSize: 20,
              fontFamily: fonts.PoppinsBold,
              color: 'white',
              textAlign: 'center'
            }}>{'Add Service Center'}</Text>
            <ScrollView showsVerticalScrollIndicator={false} >
              <View style={[styles.currentContainer, { width: '90%', alignSelf: 'center', marginTop: 20, }]}>
                <Dropdown
                  data={serviceCenterData}
                  search
                  maxHeight={height * 0.45}
                  labelField="value"
                  valueField="value"
                  style={styles.dropdown}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  placeholder={'Select an Option'}
                  searchPlaceholder="Search..."
                  iconStyle={styles.iconStyle}
                  renderItem={renderItem}
                  itemTextStyle={styles.selectedTextStyle}
                  value={doneBy}
                  // onChange={handleServiceCenterData}
                  onChange={(value) => {
                    handleServiceCenterData(value);
                    setIsDropdownOpen(false);
                  }}
                  renderRightIcon={() => <ArrowDown />}
                  onFocus={() => setIsDropdownOpen(true)}
                  onBlur={() => setIsDropdownOpen(false)}
                />
              </View>
              <View style={{ marginTop: 10 }} >
                <SubmitButton title={t('SUBMIT')}
                  pressing={() => onUpdateStatus(status, 1)}
                  width={"90%"}
                  loaderWidthh={50}
                  loader={loader} />
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

    </View >
  )
}

export default ComplaintDetail