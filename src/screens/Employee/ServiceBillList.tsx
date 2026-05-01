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
import { requestCompaintFilterList, requestCompaintList, requestCompaintOptionsList, requestComplaintList, requestCouponHistory, requestDamamgeCouponHistory, requestFilterList, requestServiceBillList } from '../../services/backend_helper'
import Loader from '../../component/loader/Loader'
import { useTranslation } from 'react-i18next'
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet'
import DateTimePicker from '@react-native-community/datetimepicker'
import Header1 from '../../component/header/Header1'
import { fonts, height, width } from '../../utils/misc'
import Modal from 'react-native-modal';
import { useFocusEffect } from '@react-navigation/native'
import { err } from 'react-native-svg'

type ServiceBillListEmpProps = {
  navigation: any
  route: any
}



const ServiceBillListEmp = ({ navigation, route }: ServiceBillListEmpProps) => {

  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const { userToken, userDetails, userType,logoutPress }: any = useContext(AuthContext)
  const [serviceBillData, setServiceBillData] = useState<any>()
  const [refreshing, setRefreshing] = useState(false);
  const [searchStatus, setSearchStatus] = useState(false)
  const [isModalVisible, setIsModalVisible] = useState<any>(false)
  const [searchingText, setSearchingText] = useState<any>('');
  const [error, setError] = useState<any>('')
  const [serviceBill, setServiceBill] = useState<any>('')
  const [selectedOptions, setSelectedOptions] = useState({});
  const [selectedOption, setSelectedOption] = useState<any>(null);
  const [apiFilters, setApiFilters] = useState({});
  const [selectedFilter, setSelectedFilter] = useState(null);


  useFocusEffect(
    React.useCallback(() => {
      fetchServiceBilltData()
      return () => {
        fetchServiceBilltData()

        setSelectedFilter(null);

      };
    }, [])
  );

  const filterStateMapping = {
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
      if (selectedFilter == "Service Bill"){
        setServiceBill(option)
      }
    }
  };

  const handleClearFilters = () => {
    setServiceBill('')
    setSelectedFilter(null);
    setSelectedOption(null);
    setIsModalVisible(false);
  };

  const filters = [
    'Service Bill'
  ];

  const filtersServiceCenter = [
    'Service Bill'
  ];

useEffect(() => {
  fetchServiceBilltData();
}, [selectedOption]);












  useEffect(() => {
    const fetchFilterData = async () => {
      try {
        const result = await requestFilterList(userType);
        if (result.status === 'success') {
          const formattedData = {
            'Service Bill': result.data.service_bill.map(item => ({ key: item.key, value: item.value })),
          };
          setApiFilters(formattedData);
          // console.log("formattedData", formattedData);
        }
      } catch (error) {
        console.error("Error fetching filter data:", error);
        if (error?.response?.status === 401) {
          Alert.alert('Session is expired', 'Please login again')
          logoutPress()
         }
      } finally {
        setLoading(false);
      }
    };

    fetchFilterData();
  }, []);
  const fetchServiceBilltData = async () => {
    const queryParams = {
      service_bill: serviceBill,
    };
    try {
      setLoading(true);
      const res = await requestServiceBillList(queryParams,userType);
      // console.warn("Service bill", res?.data.length);
      if (res?.status === "success") {
        setServiceBillData(res?.data);
        setError('')
      } else {
        console.warn("Service bill", res?.data);
      }
    } catch (error: any) {
      if (error.response) {
        setError(error.response.data?.data)
      } else {
        console.error("Error Message:", error.message);
      }
    } finally {
      setLoading(false);
    }
  };




  const renderItem = ({ item }) => {
    if (item?.status !== 1) {
      return (
        <TouchableOpacity
          activeOpacity={0.5}
          key={item.id}
          onPress={() => navigation.navigate(strings.SERVICE_BILL_DETAIL, { id: item?.id, })}
          style={[styles.mainView, shadowStyle]}
        >
          <View style={[styles.view]}>
            <View style={{ width: '100%' }}>
              <Text style={styles.titleText}>{item?.complaint_no}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={[styles.dateText, {
                  width: width * 0.3,
                  color: COLORS.linearGradient,
                  fontFamily: fonts.PoppinsMedium,
                }]}>Bill Number:</Text>
                <Text style={[styles.dateText, { width: width * 0.53 }]}>{item?.bill_no}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={[styles.dateText, {
                  width: width * 0.3,
                  color: COLORS.linearGradient,
                  fontFamily: fonts.PoppinsMedium,
                }]}>Reason:</Text>
                <Text style={[styles.dateText, { width: width * 0.53 }]}>{item?.complaint_reason}</Text>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={[styles.dateText, {
                  width: width * 0.3,
                  color: COLORS.linearGradient,
                  fontFamily: fonts.PoppinsMedium,
                }]}>Type:</Text>
                <Text style={[styles.dateText, { width: width * 0.53, }]}>{item.complaint_type}</Text>
              </View>
            </View>

          </View>
        </TouchableOpacity>
      );
    }
    return null;
  };

 
  const rightHeaderIcon = () => {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
        <TouchableOpacity onPress={() => { setIsModalVisible(true) }}>
          <FilterIcon active={COLORS.blueGrey} />
        </TouchableOpacity>
      </View>
    )
  }



  return (
    <View style={styles.Wholecontainer}>
      <SafeAreaView />
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      <Header1
        navigation={navigation}
        centerView={true}
        rightHeaderButton={rightHeaderIcon}
        title={t('SERVICE_BILL')}
        rightView={true} onBackPress={() => {
          navigation.goBack()
        }}
        leftView={true} />


      <ScrollView
        contentContainerStyle={{ flexGrow: 1, backgroundColor: COLORS.offwhite, paddingBottom: 30 }}
        keyboardDismissMode='on-drag'
        nestedScrollEnabled
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              fetchServiceBilltData();
            }} tintColor={COLORS.black}
          />
        }>
        {loading ?
          <ActivityIndicator size={'large'} color={COLORS.darkBlue} /> :
          <View style={[styles.mainContainer2, { marginHorizontal: 0 }]}>

            {!error ?
              <FlatList
                data={serviceBillData}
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
                {apiFilters[selectedFilter] && (
                  <ScrollView showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 100 }}>
                    {apiFilters[selectedFilter].map((option, i) => (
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
                )}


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

export default ServiceBillListEmp