import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Image, ActivityIndicator, RefreshControl, Platform, FlatList, StatusBar, Alert } from 'react-native'
import React, { useContext, useEffect, useRef, useState } from 'react'
import { strings } from '../../utils/strings'
import Header from '../../component/header/Header'
import { styles } from './styles'
import PointScreen from '../../component/pointsContainer/PointScreen'
import { COLORS, ms } from '../../style'
import { shadowStyle } from '../../style/typography'
import LinearGradient from 'react-native-linear-gradient'
import { BlackCalendarIcon, CalendarIcon, CloseIcon, FilterIcon, SearchIcon, SmallCouponIcon } from '../../component/svgImg'
import { AuthContext } from '../../component/auth/AuthContext'
import { requestCompaintFilterList, requestCompaintList, requestCompaintOptionsList, requestComplaintList, requestCouponHistory, requestDamamgeCouponHistory, requestFilterList } from '../../services/backend_helper'
import Loader from '../../component/loader/Loader'
import { useTranslation } from 'react-i18next'
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet'
import DateTimePicker from '@react-native-community/datetimepicker'
import Header1 from '../../component/header/Header1'
import { fonts, height, width } from '../../utils/misc'
import Modal from 'react-native-modal';
import { useFocusEffect } from '@react-navigation/native'
import { err } from 'react-native-svg'

type ComplaintEmpProps = {
  navigation: any
  route: any
}



const ComplaintEmp = ({ navigation, route }: ComplaintEmpProps) => {

  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const { userToken, userDetails, userType,logoutPress }: any = useContext(AuthContext)



  const [damamgecoupleHistoryData, setDamamgeCoupleHistoryData] = useState<any>()

  const [refreshing, setRefreshing] = useState(false);
  const [mode, setMode] = useState('date')
  const [show, setShow] = useState(false)
  const [searchStatus, setSearchStatus] = useState(false)
  const [isModalVisible, setIsModalVisible] = useState<any>(false)
  const [searchingText, setSearchingText] = useState<any>('');
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [showDatePicker1, setShowDatePicker1] = useState(false);
  const [showDatePicker2, setShowDatePicker2] = useState(false);
  const [date, setDate] = useState(new Date());
  const [date2, setDate2] = useState<any>(new Date())
  const [apiFilters, setApiFilters] = useState({});


  const [fromDate, setFromDate] = useState<any>('')
  const [toDate, setToDate] = useState<any>('')
  const [complaintType, setComplaintType] = useState<any>('')
  const [complaintStatus, setComplaintStatus] = useState<any>('')
  const [underWarranty, setUnderWarranty] = useState<any>('')
  const [purchasedBranch, setPurchasedBranch] = useState<any>('')
  const [serviceType, setServiceType] = useState<any>('')
  const [warrantyBill, setWarrantyBill] = useState<any>('')
  const [registerBy, setRegisterBy] = useState<any>('')
  const [complaintRecieveVia, setComplaintRecieveVia] = useState<any>('')
  const [serviceBill, setServiceBill] = useState<any>('')
  const [category, setCategory] = useState<any>('')
  const [selectedOptions, setSelectedOptions] = useState({});
  const [selectedOption, setSelectedOption] = useState<any>(null);

  const [selectedDateFrom, setSelectedDateFrom] = useState<any>();
  const [selectedDateTo, setSelectedDateTo] = useState<any>();
  const [error, setError] = useState<any>('')

  // console.log("userDetails",userDetails?.user_type)

  useFocusEffect(
    React.useCallback(() => {

      fetchComplaintData()
      return () => {
        fetchComplaintData()
        setSelectedFilter(null);
        setSelectedOption(null);
        setPurchasedBranch('');
        setComplaintStatus('');
        setComplaintType('');
        setUnderWarranty('');
        setServiceType('');
        setWarrantyBill('');
        setRegisterBy('');
        setCategory('');
        setComplaintRecieveVia('');
        setSelectedDateFrom('');
        setSelectedDateTo('');
        setSelectedOptions({});

        fetchComplaintData()
      };
    }, [])
  );
  useEffect(() => {
    fetchComplaintData();
  }, [selectedOption, selectedDateFrom, selectedDateTo, searchingText]);


  const fetchComplaintData = async () => {
    const queryParams = {
      from_date: selectedDateFrom,
      to_date: selectedDateTo,
      complaint_type: complaintType,
      complaint_status: complaintStatus,
      under_warranty: underWarranty,
      purchased_branch: purchasedBranch,
      service_type: serviceType,
      warranty_bill: warrantyBill,
      register_by: registerBy,
      complaint_recieve_via: complaintRecieveVia,
      service_bill: serviceBill,
      category: category,
      complaint_number: searchingText,
    };
    try {
      setLoading(true);
      const res = await requestComplaintList(queryParams, userType);
      // console.log("********",userType,res)
      if (res?.status === "success") {
        // console.log("Complaint Data:", res?.data);
        setDamamgeCoupleHistoryData(res.data);
        // console.log(`Total Complaints: ${res?.data.length}`);
        setError('')
      } else {
        console.warn("No Complaints Found:", res?.data);
      }
    } catch (error) {
      if (error.response) {
        // console.error("Server Response:", error.response.data);
        setError(error.response.data?.data)
        if (error?.response?.status === 401) {
          Alert.alert('Session is expired', 'Please login again')
          logoutPress()
         }
      } else {
        // console.error("Error Message:", error.message);
      }
    } finally {
      setLoading(false);
    }
  };


  // useEffect(() => {
  //   const fetchFilterData = async () => {
  //     try {
  //       const result = await requestFilterList();
  //       if (result.status === 'success') {
  //         const formattedData = {
  //           'Type': result.data.complaint_types.map(item => item.value),
  //           'Status': result.data.status_option.map(item => item.value),
  //           'Under Warranty': result.data.under_warranty.map(item => item.value),
  //           'Branch': result.data.branches.map(item => item.value),
  //           'Service Paid/Free': result.data.service_types.map(item => item.value),
  //           'Warranty Bill': result.data.warranty_bill.map(item => item.value),
  //           'Complaint Register': result.data.register_by.map(item => item.value),
  //           'Division Name': result.data.division.map(item => item.value),
  //           'Complaint Received': result.data.complaint_recieve_via.map(item => item.value),
  //         };
  //         setApiFilters(formattedData);
  //         console.log("formattedData",formattedData)
  //       }
  //     } catch (error) {
  //       console.error("Error fetching filter data:", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchFilterData();
  // }, []);
  useEffect(() => {
    const fetchFilterData = async () => {
      try {
        const result = await requestFilterList(userType);
        // console.log("******",result)
        if (result.status === 'success') {
          const formattedData = {
            // 'Type': result.data.complaint_types.map(item => ({ key: item.key, value: item.value })),
            'Status': result.data.status_option.map(item => ({ key: item.key, value: item.value })),
            'Under Warranty': result.data.under_warranty.map(item => ({ key: item.key, value: item.value })),
            'Branch': result.data.branches.map(item => ({ key: item.key, value: item.value })),
            'Service Paid/Free': result.data.service_types.map(item => ({ key: item.key, value: item.value })),
            'Warranty Bill': result.data.warranty_bill.map(item => ({ key: item.key, value: item.value })),
            'Complaint Register': result.data.register_by.map(item => ({ key: item.key, value: item.value })),
            'Division Name': result.data.division.map(item => ({ key: item.key, value: item.value })),
            'Complaint Received': result.data.complaint_recieve_via.map(item => ({ key: item.key, value: item.value })),
            'Service Bill': result.data.service_bill.map(item => ({ key: item.key, value: item.value })),
          };
      
          setApiFilters(formattedData);
          // console.log("formattedData", formattedData);
        }
      } catch (error) {
        console.error("Error fetching filter data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFilterData();
  }, []);



  const filters = [
    'From-To Date',
    // 'Type',
    'Status',
    'Under Warranty',
    'Branch',
    'Service Paid/Free',
    'Warranty Bill',
    'Complaint Register',
    'Division Name',
    'Complaint Received',
    'Service Bill'
  ];

  const filtersServiceCenter = [
    'From-To Date',
    // 'Type',
    'Status',
    // 'Under Warranty',
    // 'Branch',
    // 'Service Paid/Free',
    // 'Warranty Bill',
    // 'Complaint Register',
    // 'Division Name',
    // 'Complaint Received',
    'Service Bill'
  ];



  const rightHeaderIcon = () => {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
        <TouchableOpacity onPress={() => { setSearchStatus(!searchStatus) }}>
          <SearchIcon />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => { setIsModalVisible(true) }}>
          <FilterIcon active={COLORS.blueGrey} />
        </TouchableOpacity>
      </View>
    )
  }

  const renderItem = ({ item }) => {
    if (item?.status !== 1) {
      return (
        <TouchableOpacity
          activeOpacity={0.5}
          key={item.id}
          onPress={() => navigation.navigate(strings.COMPLAINT_DETAIL, { id: item?.id, status: item?.complaint_status })}
          style={[styles.mainView, shadowStyle]}
        >

          <View style={{ width: '100%' }}>
            <View style={[styles.view]}>
              <Text style={styles.titleText}>{item?.complaint_number}</Text>
              <Text
                style={[
                  styles.couponText,
                  {
                    color:
                      item?.complaint_status === 0
                        ? COLORS.openStatusColor
                        : item?.complaint_status === 1
                          ? COLORS.pendingStatusColor
                          : item?.complaint_status === 2
                            ? COLORS.workDoneStatusColor
                            : item?.complaint_status === 3
                              ? COLORS.completeStatusColor
                              : item?.complaint_status === 4
                                ? COLORS.closedStatusColor
                                : item?.complaint_status === 5
                                  ? COLORS.cancelledStatusColor
                                  : COLORS.defaultStatusColor,
                    fontFamily: fonts.PoppinsRegular,
                    marginTop: 2
                  },
                ]}
              >
                {item?.complaint_status === 0
                  ? 'Open'
                  : item?.complaint_status === 1
                    ? 'Pending'
                    : item?.complaint_status === 2
                      ? 'Work Done'
                      : item?.complaint_status === 3
                        ? 'Complete'
                        : item?.complaint_status === 4
                          ? 'Closed'
                          : item?.complaint_status === 5
                            ? 'Cancelled'
                            : 'Cancelled'}
              </Text>
            </View>
            <View style={styles.calendarView}>
              {/* <CalendarIcon /> */}
              <Text style={[styles.dateText12]}>{'Date'}:</Text>
              <Text style={styles.dateText}>{item?.complaint_date}</Text>
            </View>
            <View style={styles.calendarView}>
              <Text style={[styles.dateText12]}>{'Service Type'}:</Text>
              <Text style={[styles.dateText, { width: width * 0.54 }]}>{item?.service_type}</Text>
            </View>
          </View>
        </TouchableOpacity>
      );
    }
    return null;
  };

  const onChange1 = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowDatePicker1(Platform.OS === 'ios');
    setDate(currentDate);
    let tempDate = new Date(currentDate);
    let formattedDate = tempDate.getFullYear() + '-' + ('0' + (tempDate.getMonth() + 1)).slice(-2) + '-' + ('0' + tempDate.getDate()).slice(-2);
    setSelectedDateFrom(formattedDate);
  };
  const onChange2 = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowDatePicker2(Platform.OS === 'ios');
    setDate2(currentDate);
    let tempDate = new Date(currentDate);
    let formattedDate = tempDate.getFullYear() + '-' + ('0' + (tempDate.getMonth() + 1)).slice(-2) + '-' + ('0' + tempDate.getDate()).slice(-2);
    console.log(formattedDate)
    setSelectedDateTo(formattedDate);
  };

  const handleTextChange = (text) => {
    // let cleaned = text.replace(/[^A-Za-z0-9]/g, '');
    // let formatted = '';
    // for (let i = 0; i < cleaned.length; i++) {
    //   formatted += cleaned[i];

    //   if (i === 2) formatted += '/';  
    //   if (i === 4) formatted += '/'; 
    //   if (i === 6) formatted += '-';  
    //   if (i === 8) formatted += '/';  
    // }
    setSearchingText(text);
  };



  const filterStateMapping = {
    Branch: setPurchasedBranch,
    Status: setComplaintStatus,
    Type: setComplaintType,
    "Under Warranty": setUnderWarranty,
    "Service Paid/Free": setServiceType,
    "Warranty Bill": setWarrantyBill,
    "Complaint Register": setRegisterBy,
    "Division Name": setCategory,
    "Complaint Received": setComplaintRecieveVia,
    "Service Bill": setServiceBill
  };

  const handleOptionPress = (option) => {
    if (selectedOption === option) {
      setSelectedOption('');
      filterStateMapping[selectedFilter]('');
    } else {
      setSelectedOptions((prev) => {
        const newSelectedOptions = { ...prev };

        if (newSelectedOptions[selectedFilter] === option) {
          delete newSelectedOptions[selectedFilter];
        } else {
          newSelectedOptions[selectedFilter] = option;
        }

        return newSelectedOptions;
      });
      setSelectedOption(option);
      if (selectedFilter == "Branch") {
        setPurchasedBranch(option?.key)
      } else if (selectedFilter == "Status") {
        setComplaintStatus(option?.key)
      } else if (selectedFilter == "Type") {
        setComplaintType(option?.key);
      } else if (selectedFilter == "Under Warranty") {
        setUnderWarranty(option);
      } else if (selectedFilter == "Service Paid/Free") {
        setServiceType(option)
      } else if (selectedFilter == "Warranty Bill") {
        setWarrantyBill(option)
      } else if (selectedFilter == "Complaint Register") {
        setRegisterBy(option)
      } else if (selectedFilter == "Division Name") {
        setCategory(option)
      } else if (selectedFilter == "Complaint Received") {
        setComplaintRecieveVia(option)
      } else if (selectedFilter == "Service Bill") {
        setServiceBill(option)
      }
    }
  };

  const handleClearFilters = () => {
    setSelectedFilter(null);
    setSelectedOption(null);
    setPurchasedBranch('');
    setComplaintStatus('');
    setComplaintType('');
    setUnderWarranty('');
    setServiceType('');
    setWarrantyBill('');
    setRegisterBy('');
    setCategory('');
    setComplaintRecieveVia('');
    setServiceBill('')
    setSelectedDateFrom('');
    setSelectedDateTo('');
    setSelectedOptions({});
    fetchComplaintData();
    setIsModalVisible(false);
  };


  const dataSource = apiFilters[selectedFilter];
  return (
    <View style={styles.Wholecontainer}>
      <SafeAreaView />
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <Header1
        navigation={navigation}
        centerView={true}
        rightHeaderButton={rightHeaderIcon}
        title={t('COMPLAINT')}
        rightView={true} onBackPress={() => {
          navigation.goBack()
        }}
        leftView={true} />
      {searchStatus &&
        <View style={[styles.inputBox, { borderBottomWidth: 0.5, borderBottomColor: 'gray' }]}>
          <SearchIcon bottom={2} />
          {/* <TextInput
            value={searchingText}
            style={styles.input}
            placeholderTextColor={'rgba(2, 36, 45, 0.7)'}
            placeholder="Complaint Search"
            onChangeText={text => setSearchingText(text)}
            keyboardType="default"
          /> */}
          <TextInput
            value={searchingText}
            style={styles.input}
            placeholderTextColor={'rgba(2, 36, 45, 0.7)'}
            placeholder="Complaint Search"
            onChangeText={handleTextChange}
            keyboardType="default"
            maxLength={20} // Adjust based on format
          />
          <TouchableOpacity onPress={() => { setSearchingText('') }} style={{ right: width * 0.08 }}>
            <CloseIcon active={'gray'} />
          </TouchableOpacity>
        </View>
      }

      <ScrollView
        contentContainerStyle={{ flexGrow: 1, backgroundColor: COLORS.offwhite, paddingBottom: 30 }}
        keyboardDismissMode='on-drag'
        nestedScrollEnabled
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              fetchComplaintData();
            }} tintColor={COLORS.black}
          />
        }>
        {loading ?
          <ActivityIndicator size={'large'} color={COLORS.darkBlue} /> :
          <View style={[styles.mainContainer2, { marginHorizontal: 0 }]}>
           
            {!error ?
              <FlatList
                data={damamgecoupleHistoryData}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={{ paddingHorizontal: '4%' }}
                showsVerticalScrollIndicator={false}
              />
              :
              <View style={{
                paddingTop: '60%',
                alignItems: 'center'
              }}>
                <Text style={{
                  color: COLORS.black,
                  fontFamily: fonts.PoppinsMedium,
                  fontSize: 18,
                }}>{error}</Text>
              </View>
            }

          </View>
        }
      </ScrollView>



      <Modal
        isVisible={isModalVisible}
        onBackdropPress={() => setIsModalVisible(false)}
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
            style={{
              backgroundColor: COLORS.offwhite,
              // paddingVertical: 20,
              paddingRight: 20,
              elevation: 3,
              overflow: 'hidden',
              height: height * 0.9,
              marginTop: height * 0.1
            }}>
            <TouchableOpacity onPress={() => { setIsModalVisible(false) }}
              style={{
                position: 'absolute', top: 5, right: 5,
                backgroundColor: COLORS.blue,
                padding: 1,
                borderRadius: 30
              }}>
              <CloseIcon active={COLORS.white} />
            </TouchableOpacity>
            <View style={{ flexDirection: 'row' }}>
              <ScrollView style={{ width: '45%', backgroundColor: COLORS.blue, height: height * 0.9 }}
                contentContainerStyle={{ paddingBottom: 20 }}>
                {/* {userType === 'customer'?filtersServiceCenter:filters.map((item, index) => ( */}
                {(userType === 'customer' ? filtersServiceCenter : filters).map((item, index) => (
                  <TouchableOpacity key={index} onPress={() => setSelectedFilter(item)}
                    style={{
                      paddingVertical: 10,
                      backgroundColor: selectedFilter === item ? COLORS.white : COLORS.blue,
                      margin: 2,
                      paddingLeft: 20,
                      paddingRight: 10,
                    }}>
                    <Text style={{
                      fontSize: 16,
                      fontFamily: selectedFilter === item ? fonts.PoppinsBold : fonts.PoppinsRegular,
                      color: selectedFilter === item ? COLORS.blue : COLORS.white
                    }}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
              <View style={{ width: '55%', paddingLeft: 15, top: height * 0.05 }}>
                {selectedFilter === 'From-To Date' && (
                  <>
                    <TouchableOpacity
                      onPress={() => setShowDatePicker1(true)}
                      style={{ borderBottomWidth: 1, borderBottomColor: 'gray' }}>
                      <Text style={{ fontSize: 18, fontFamily: fonts.PoppinsMedium }}>{selectedDateFrom ? selectedDateFrom : 'From Date'}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setShowDatePicker2(true)}
                      style={{ borderBottomWidth: 1, borderBottomColor: 'gray', marginTop: 30 }}>
                      <Text style={{ fontSize: 18, fontFamily: fonts.PoppinsMedium }}>{selectedDateTo ? selectedDateTo : 'To Date'}</Text>
                    </TouchableOpacity>

                    {showDatePicker1 &&
                      <DateTimePicker
                        testID='dateTimePicker'
                        value={date}
                        mode={mode}
                        is24Hour={true}
                        display='default'
                        onChange={(event, selectedDate) => onChange1(event, selectedDate)}

                      />
                    }
                    {showDatePicker2 &&
                      <DateTimePicker
                        testID='dateTimePicker'
                        value={date}
                        mode={mode}
                        is24Hour={true}
                        display='default'
                        onChange={(event, selectedDate) => onChange2(event, selectedDate)}

                      />
                    }
                  </>
                )}

               


                {dataSource && (
                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 100 }}
                  >
                    {dataSource.map((option, i) => (
                      <TouchableOpacity key={i} onPress={() => handleOptionPress(option)}>
                        <Text
                          style={{
                            fontSize: 18,
                            fontFamily: fonts.PoppinsMedium,
                            color:
                              selectedOptions[selectedFilter] === option
                                ? COLORS.blue
                                : 'black',
                            paddingVertical: 5,
                          }}
                        >
                          {option?.value}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                )}

                {/* {userType === 'customer' ?apiFiltersCenter[selectedFilter]: apiFilters[selectedFilter] && (
                  <ScrollView showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 100 }}>
                    {userType === 'customer' ?apiFiltersCenter[selectedFilter]:apiFilters[selectedFilter].map((option, i) => (
                      <TouchableOpacity
                        key={i}
                        onPress={() => handleOptionPress(option)}
                      >
                        <Text
                          style={{
                            fontSize: 18,
                            fontFamily: fonts.PoppinsMedium,
                            color: selectedOptions[selectedFilter] === option ? COLORS.blue : 'black',
                            paddingVertical: 5,
                          }}
                        >
                          {option?.value}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                )} */}

                {/* <TouchableOpacity onPress={() => {
                  setSelectedFilter(null);
                  setSelectedOption(null);
                  setPurchasedBranch('');
                  setComplaintStatus('');
                  setComplaintType('');
                  setUnderWarranty('');
                  setServiceType('');
                  setWarrantyBill('');
                  setRegisterBy('');
                  setCategory('');
                  setComplaintRecieveVia('');
                  setSelectedDateFrom('');
                  setSelectedDateTo('');
                  setSelectedOptions({});
                  fetchComplaintData();
                  setIsModalVisible(false);
                }}
                  style={{ position: 'absolute', bottom: height * 0.1, alignSelf: 'center' }}>
                  <Text style={{ fontSize: 18, fontFamily: fonts.PoppinsBold }}>Clear</Text>
                </TouchableOpacity>  */}

                <TouchableOpacity onPress={handleClearFilters} style={{
                  position: 'absolute',
                  bottom: height * 0.1,
                  alignSelf: 'center',
                  backgroundColor: COLORS.blue,
                  width: '100%',
                  left: 16
                }}>
                  <Text style={{
                    fontSize: 18, fontFamily: fonts.PoppinsBold,
                    textAlign: 'center',
                    color: COLORS.white
                  }}>Clear</Text>
                </TouchableOpacity>

              </View>
            </View>
          </View>
        </View>
      </Modal>


    </View>
  )
}

export default ComplaintEmp