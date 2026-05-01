import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Image, ActivityIndicator, RefreshControl, Modal, Platform, Alert } from 'react-native'
import React, { useContext, useEffect, useRef, useState } from 'react'
import { strings } from '../../utils/strings'
import Header from '../../component/header/Header'
import { styles } from './styles'
import PointScreen from '../../component/pointsContainer/PointScreen'
import { COLORS, ms } from '../../style'
import { shadowStyle } from '../../style/typography'
import LinearGradient from 'react-native-linear-gradient'
import { BlackCalendarIcon, CalendarIcon, CloseIcon, FilterIcon, SmallCouponIcon } from '../../component/svgImg'
import { AuthContext } from '../../component/auth/AuthContext'
import { requestCouponHistory, requestDamamgeCouponHistory } from '../../services/backend_helper'
import Loader from '../../component/loader/Loader'
import { useTranslation } from 'react-i18next'
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet'
import DateTimePicker from '@react-native-community/datetimepicker'

type CouponHistoryScreenProps = {
  navigation: any
  route: any
}

const CouponHistoryScreen = ({ navigation, route }: CouponHistoryScreenProps) => {
  const rightHeaderIcon = () => {
    return (
      <View style={{ paddingLeft: 40 }} />
    )
  }
  const { t } = useTranslation();
  const [cardData, setCardData] = useState(new Array(3).fill(0))
  const [loading, setLoading] = useState(false);
  const { userToken, userDetails,logoutPress }: any = useContext(AuthContext)
  const [coupleHistoryData, setCoupleHistoryData] = useState<any>('')
  const [damamgecoupleHistoryData, setDamamgeCoupleHistoryData] = useState<any>('')

  const [refreshing, setRefreshing] = useState(false);
  const [filterData, setFilterData] = useState(false);
  const actionSheetRef = useRef<ActionSheetRef>(null);
  const [status, setStatus] = useState<any>(3)
  const [date, setDate] = useState(new Date())
  const [mode, setMode] = useState('date')
  const [date2, setDate2] = useState<any>(new Date())
  const [mode2, setMode2] = useState('date')
  const [show, setShow] = useState(false)
  const [show2, setShow2] = useState(false)
  const [selectedDateFrom, setSelectedDateFrom] = useState<any>();
  const [selectedDateTo, setSelectedDateTo] = useState<any>();
  const [productdetails, setProductDetails] = useState<any>('')

  useEffect(() => {
    CoupleHistory()
    DamamgeCoupleHistory()
  }, [])

  const CoupleHistory = async () => {
    const apiId = { id: userDetails?.id, status: status, start_date: selectedDateFrom, end_date: selectedDateTo }
    console.log(apiId, 'apiId')
    try {
      setLoading(true)
      const res = await requestCouponHistory(apiId);
      console.log(res,'coii')
      setCoupleHistoryData(res)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log('Couple History Data Response >>>>  ', error);
      if (error?.response?.status === 401) {
        Alert.alert('Session is expired', 'Please login again')
        logoutPress()
       }
    }
  };
  const DamamgeCoupleHistory = async () => {
    const apiId = { id: userDetails?.id, status: status, start_date: selectedDateFrom, end_date: selectedDateTo }
    console.log(apiId, 'apiId')
    try {
      const res = await requestDamamgeCouponHistory(apiId);
      console.log(res,'ddaaa')
      setDamamgeCoupleHistoryData(res?.data)
    } catch (error) {
      console.log('DamamageCouple History Data Response >>>>  ', error);
    }
  };
  const onChange3 = (event, selectedDate) => {
    console.log(selectedDate, 'event, selectedDate')
    const currentDate = selectedDate || date;
    setShow(Platform.OS === 'ios');
    setDate(currentDate);
    let tempDate = new Date(currentDate);
    let formattedDate = tempDate.getFullYear() + '-' + ('0' + (tempDate.getMonth() + 1)).slice(-2) + '-' + ('0' + tempDate.getDate()).slice(-2);
    if (selectedDateFrom === 'From') {
      setSelectedDateFrom(formattedDate);

    } else if (selectedDateTo === 'To') {
      setSelectedDateTo(formattedDate);
    }
  };
  const onChange = (event, selectedDate) => {
    console.log(selectedDate, 'event, selectedDate')
    const currentDate = selectedDate || date;
    setShow(Platform.OS === 'ios');
    setDate(currentDate);
    let tempDate = new Date(currentDate);
    let formattedDate = tempDate.getFullYear() + '-' + ('0' + (tempDate.getMonth() + 1)).slice(-2) + '-' + ('0' + tempDate.getDate()).slice(-2);
    setSelectedDateFrom(formattedDate);
  };
  const onChange2 = (event, selectedDate) => {
    console.log(selectedDate, 'event, selectedDate')
    const currentDate = selectedDate || date;
    setShow2(Platform.OS === 'ios');
    setDate2(currentDate);
    let tempDate = new Date(currentDate);
    let formattedDate = tempDate.getFullYear() + '-' + ('0' + (tempDate.getMonth() + 1)).slice(-2) + '-' + ('0' + tempDate.getDate()).slice(-2);
    console.log(formattedDate)
    setSelectedDateTo(formattedDate);

  };
  return (
    <View style={styles.Wholecontainer}>
      <SafeAreaView />
      <Header
        navigation={navigation}
        centerView={true}
        rightHeaderButton={rightHeaderIcon}
        title={t('COUPON_HISTORY')}
        rightView={true} onBackPress={() => {
          navigation.goBack()
        }} leftView={true} />
      <ScrollView contentContainerStyle={{ flexGrow: 1,backgroundColor:COLORS.offwhite ,paddingBottom:30}} keyboardDismissMode='on-drag'
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              CoupleHistory();
            }} tintColor={COLORS.black}
          />
        }>
        <View style={styles.container}>
          {
            !coupleHistoryData ? (
              <View style={{ marginVertical: 20, marginHorizontal: 20 }}>
                <View style={{ height: 175, borderRadius: 10, justifyContent: 'space-between', width: '100%', flexDirection: 'row' }}>
                  <Loader width={'49%'} height={175} />
                  <Loader width={'49%'} height={175} />
                </View>
                <View style={{ height: 300, borderRadius: 20, overflow: "hidden", marginVertical: 10 }}>
                  <Loader width={'100%'} height={300} />
                </View>
                {
                  cardData.map(() => {
                    return (
                      <View style={{ width: '100%', height: 140, borderRadius: 20, overflow: "hidden", marginVertical: 10 }}>
                        <Loader width={'100%'} height={140} />
                      </View>
                    )
                  })}
              </View>
            )
              : (
                <View style={styles.mainContainer}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <PointScreen title={t('TOTAL_EARNED_POINT')} point={coupleHistoryData?.total_points}
                      background={COLORS.darkBlue} borderColor={COLORS.borderBlue}
                      image={require('../../../assets/image/earnmoney.png')} />
                    <PointScreen title={t('PROVISION_POINT')} point={coupleHistoryData?.provision_points} background={COLORS.bluish} borderColor={COLORS.skyFade}
                      image={require('../../../assets/image/discount.png')} />
                  </View>
                  <View style={styles.imageContainer}>
                    <Text style={styles.activeText}>{t('ACTIVE_BALANCE')}</Text>
                    <Text style={styles.point}>{coupleHistoryData?.total_balance} {t('POINT')}</Text>
                    <Image source={require('../../../assets/image/activeImage.png')} style={styles.activeImage} resizeMode='contain' />
                    <View style={{ marginTop: 15 }} />
                    <LinearGradient colors={['#15417E', '#195BB6']}
                      style={[styles.buttonContainer, { width: "47%", }]}>
                      <TouchableOpacity style={[styles.buttonContainer, { width: "47%", }]}
                        onPress={() => navigation.navigate(strings.STACKQrScan)}>
                        <Text style={styles.text}>{t('QRSCAN')}</Text>
                      </TouchableOpacity>
                    </LinearGradient>
                  </View>
                  <TouchableOpacity style={{
                    backgroundColor: COLORS.white, borderRadius: 4, alignItems: 'center',
                    paddingVertical: 8, marginBottom: 8, justifyContent: 'space-between',
                    flexDirection: 'row', paddingHorizontal: 15
                  }} onPress={() => setFilterData(true)}>
                    <View style={{ flexDirection: 'row', }}>
                      <FilterIcon style={{ alignSelf: 'center' }} />
                      <Text style={styles.filterText}>{t('FILTER')}</Text>
                    </View>
                    {
                      filterData == true && (
                        <TouchableOpacity onPress={() => setFilterData(false)}>
                          <CloseIcon />
                        </TouchableOpacity>
                      )
                    }
                  </TouchableOpacity>
                  {
                    filterData && (
                      <View style={{
                        backgroundColor: COLORS.white, borderRadius: 4,
                        paddingVertical: 8, paddingHorizontal: 15,marginBottom:10
                      }}>
                        <Text style={styles.daterangeText}>{t('DATERANGE')}</Text>
                        <View style={styles.monthContainer}>
                        {
                          Platform.OS == 'android' ? (
                            <>
                              <View style={{ width: '49%' }}>
                                <TouchableOpacity style={[styles.dateContainer,{paddingHorizontal:10}]} onPress={() => {
                                  setSelectedDateFrom('From');
                                  setShow(true)
                                }}>
                                  <Text style={[styles.dateText2,{opacity : selectedDateFrom == undefined ? 0.7 : 1}]}>{selectedDateFrom == undefined ? 'From' : selectedDateFrom}</Text>
                                  <BlackCalendarIcon />
                                </TouchableOpacity>
                              </View>
                              <View style={{ width: '49%' }}>
                                <TouchableOpacity style={[styles.dateContainer,{paddingHorizontal:10}]} onPress={() => {
                                  setShow(true)
                                  setSelectedDateTo('To')
                                }}>
                                  <Text style={[styles.dateText2,{opacity : selectedDateTo == undefined ? 0.7 : 1}]}>{selectedDateTo == undefined ? 'To' : selectedDateTo}</Text>
                                  <BlackCalendarIcon />
                                </TouchableOpacity>
                              </View>
                            </>
                          ) : (
                            <>
                              <View style={{ width: '49%' }}>
                                <Text style={styles.dateText2}>{t('FROM')}</Text>
                                <TouchableOpacity style={styles.dateContainer} onPress={() => {
                                  setShow(true)
                                }}>
                                  {show ? (
                                    <DateTimePicker
                                      testID='dateTimePicker'
                                      value={date}
                                      mode={mode}
                                      is24Hour={true}
                                      display='default'
                                      onChange={(event, selectedDate) => onChange(event, selectedDate)}

                                    />
                                  ) : (
                                    <Text style={styles.placholderdateText}>{'2024-12-08'}</Text>
                                  )}
                                  <BlackCalendarIcon style={{ right: 10 }} />
                                </TouchableOpacity>

                              </View>
                              <View style={{ width: '49%' }}>
                                <Text style={styles.dateText2}>{t('TO')}</Text>

                                <TouchableOpacity style={styles.dateContainer} onPress={() => {
                                  setShow2(true)
                                }}>
                                  {show2 ? (
                                    <DateTimePicker
                                      testID='dateTimePicker'
                                      value={date2}
                                      mode={mode2}
                                      is24Hour={true}
                                      display='default'
                                      onChange={(event, selectedDate) => onChange2(event, selectedDate)}

                                    />
                                  ) : (
                                    <Text style={styles.placholderdateText}>{'2024-12-08'}</Text>
                                  )}
                                  <BlackCalendarIcon style={{ right: 10 }} />
                                </TouchableOpacity>
                              </View>
                            </>
                          )
                        }

                      </View>
                        <Text style={styles.daterangeText}>Status</Text>
                        <View style={styles.allfilterView}>
                          <TouchableOpacity style={[styles.filterSelectView, { backgroundColor: status == 1 ? COLORS.darkBlue : COLORS.offgrey }]} onPress={() => setStatus(1)}>
                            <Text style={[styles.filterSelect, { color: status == 1 ? COLORS.white : COLORS.grey }]}>Active</Text>
                          </TouchableOpacity>
                          <TouchableOpacity style={[styles.filterSelectView, { backgroundColor: status == 0 ? COLORS.darkBlue : COLORS.offgrey }]} onPress={() => setStatus(0)}>
                            <Text style={[styles.filterSelect, { color: status == 0 ? COLORS.white : COLORS.grey }]}>Provisional</Text>
                          </TouchableOpacity>
                          <TouchableOpacity style={[styles.filterSelectView, { backgroundColor: status == 3 ? COLORS.darkBlue : COLORS.offgrey }]} onPress={() => setStatus(3)}>
                            <Text style={[styles.filterSelect, { color: status == 3 ? COLORS.white : COLORS.grey }]}>Both</Text>
                          </TouchableOpacity>
                        </View>
                        <View style={styles.redeemContainer}>
                        <LinearGradient colors={['#15417E', '#195BB6']}
                          style={[styles.submitButton]}>
                          <TouchableOpacity style={[styles.submitButton]}
                            onPress={() => {
                              CoupleHistory()
                              setFilterData(false)
                            }}>
                            <Text style={styles.text}>{t('SUBMIT')}</Text>
                          </TouchableOpacity>
                        </LinearGradient>
                        </View>
                      </View>
                    )
                  }
                  <View style={{ marginVertical: 10 }}>
                    {
                      coupleHistoryData?.status == 'error' ? (
                        <View style={[styles.noRecordFound, shadowStyle]}>
                          {/* <Text style={styles.noRecordText}>{coupleHistoryData?.message}</Text> */}
                          <Text style={styles.noRecordText}>{t('NORECORDFOUND')}</Text>
                          
                        </View>
                      ) : (
                        coupleHistoryData && coupleHistoryData?.data?.map((item, index) => {
                          return (
                            <View key={item.id}
                              style={[styles.mainView, shadowStyle]}>
                              <View style={[styles.view]}>
                                <View style={{ width: '85%', }}>
                                  <Text style={styles.titleText}>{item.scheme_name}</Text>
                                  <View style={styles.calendarView}>
                                    <CalendarIcon />
                                    <Text style={styles.dateText}>{item.date}</Text>
                                  </View>
                                </View>
                                <TouchableOpacity style={{ width: '15%', justifyContent: 'center', alignItems: 'flex-end' }}
                                  onPress={() => {
                                    actionSheetRef?.current?.show()
                                    setProductDetails(item)
                                  }}>
                                  <LinearGradient colors={['#042D65', '#195BB6']} style={[styles.linearGradient]}>
                                    <Image source={require('../../../assets/image/info.png')}
                                      style={{ height: 20, width: 20 }} />
                                  </LinearGradient>
                                </TouchableOpacity>
                              </View>
                              <View style={[styles.view, { justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }]}>
                                <View style={styles.couponcontainer}>
                                  <SmallCouponIcon />
                                  <Text style={styles.couponText}>Coupon- {item?.coupon_code}</Text>
                                </View>
                                {
                                  item.status == 1 ? (
                                    <View style={[styles.pointContainer, {
                                      backgroundColor: COLORS.offgreen
                                    }]}>
                                      <Text style={styles.typetext}>{'Active'}</Text>
                                      <Text style={styles.pointText}>{item.point}</Text>
                                    </View> 
                                  ):(
                                    <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',flex:1,marginLeft:8}}>

                                    <View style={[styles.pointContainer2, {
                                      backgroundColor: COLORS.offgreen 
                                    }]}>
                                      <Text style={styles.typetext}>{
                                        'Active'}</Text>
                                      <Text style={styles.pointText}>{item?.active_point ? item?.active_point : '0'}</Text>
                                    </View>
                                    <View style={[styles.pointContainer2, {
                                      backgroundColor:  COLORS.orange
                                    }]}>
                                      <Text style={styles.typetext}>{'Prov.'}</Text>
                                      <Text style={styles.pointText}>{item?.provision_point ? item?.provision_point : '0'}</Text>
                                    </View>
                                    </View>
                                  )
                                }
                               
                              </View>
                            </View>
                          )
                        })
                      )}
                  </View>
                </View>
              )}
                <View style={styles.mainContainer2}>
                <Text style={styles.damamge}>{t('DAMAGECOUPONHISTORY')}</Text>
              {
                damamgecoupleHistoryData && (
                  damamgecoupleHistoryData?.map((item, index) => {
                    if(item?.status != 1){
                    return (
                      <View key={item.id}
                        style={[styles.mainView, shadowStyle]}>
                        <View style={[styles.view]}>
                          <View style={{ width: '85%', }}>
                            <Text style={styles.titleText}>{t('DAMAGEENTRY')}</Text>
                            <View style={styles.calendarView}>
                              <CalendarIcon />
                              <Text style={styles.dateText}>{item.date}</Text>
                            </View>
                          </View>
                          <TouchableOpacity style={{ width: '15%', justifyContent: 'center', alignItems: 'flex-end' }}
                            onPress={() => {
                              actionSheetRef?.current?.show()
                              setProductDetails(item)
                            }}>
                            <LinearGradient colors={['#042D65', '#195BB6']} style={[styles.linearGradient]}>
                              <Image source={require('../../../assets/image/info.png')}
                                style={{ height: 20, width: 20 }} />
                            </LinearGradient>
                          </TouchableOpacity>
                        </View>
                        <View style={[styles.view, { justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }]}>
                          <View style={styles.couponcontainer}>
                            <SmallCouponIcon />
                            <Text style={styles.couponText}>{t('COUPON')}- {item?.coupon_code}</Text>
                          </View>
                          <View style={[styles.pointContainer, {
                                backgroundColor: COLORS.orange
                              }]}>
                                <Text style={styles.typetext}>{t('POINTS')}</Text>
                                <Text style={styles.pointText}>{item?.point}</Text>
                              </View> 
                        </View>
                      </View>
                    )}
                  })
                )
              }
              </View>
        </View>
      </ScrollView>
      {show && (
        <DateTimePicker
          testID='dateTimePicker'
          value={date}
          mode={mode}
          is24Hour={true}
          display='default'
          onChange={(event, selectedDate) => onChange3(event, selectedDate)}
        />
      )}
      <ActionSheet ref={actionSheetRef} containerStyle={{
        borderTopLeftRadius: 32, borderTopRightRadius: 32,
        marginBottom: ms(0), backgroundColor: COLORS.offwhite
      }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardDismissMode='on-drag'>
          <View style={{ marginVertical: ms(2), marginHorizontal: 10 }}>
            <View
              style={styles.actionView}>
              <Text style={styles.modalText}>
              {t('COUPONHISTORYDETAILS')}
              </Text>
              <View style={{ marginVertical: ms(0) }}>
                <Text style={[styles.titleText]}
                >{t('COPONCODE')} : {productdetails?.coupon_code}</Text>
                <Text style={[styles.titleText, { marginVertical: 10 }]}
                >{t('PRODUCTNAME')} : {productdetails?.product_name}</Text>
                 <Text style={[styles.titleText]}
                >{t('REMARK')} : {productdetails?.remark}</Text>
              </View>
              <View style={styles.redeemContainer}>
                <LinearGradient colors={['#15417E', '#195BB6']}
                  style={[styles.redeemButton]}>
                  <TouchableOpacity style={[styles.redeemButton]}
                    onPress={() => {
                      actionSheetRef?.current?.hide()
                    }}>
                    <Text style={styles.text}>{t('OK')}</Text>
                  </TouchableOpacity>
                </LinearGradient>
              </View>
              <View style={{ height: 10 }} />
            </View>
          </View>
        </ScrollView>
      </ActionSheet>
    </View>
  )
}

export default CouponHistoryScreen