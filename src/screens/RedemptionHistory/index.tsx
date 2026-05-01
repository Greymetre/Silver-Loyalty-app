import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Image, RefreshControl, Platform } from 'react-native'
import React, { useContext, useEffect, useRef, useState } from 'react'
import { strings } from '../../utils/strings'
import Header from '../../component/header/Header'
import { styles } from './styles'
import PointScreen from '../../component/pointsContainer/PointScreen'
import { COLORS, ms } from '../../style'
import SubmitButton from '../../component/ButtonCotainer/SubmitButton'
import { shadowStyle } from '../../style/typography'
import { BlackCalendarIcon, CalendarIcon, CloseIcon, EmailIcon, FilterIcon } from '../../component/svgImg'
import { AuthContext } from '../../component/auth/AuthContext'
import { requestRedemptionHistory } from '../../services/backend_helper'
import Loader from '../../component/loader/Loader'
import { useTranslation } from 'react-i18next'
import LinearGradient from 'react-native-linear-gradient'
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet'
import DateTimePicker from '@react-native-community/datetimepicker'

type RedemptionHistoryScreenProps = {
  navigation: any
  route: any
}

const RedemptionHistoryScreen = ({ navigation, route }: RedemptionHistoryScreenProps) => {
  const rightHeaderIcon = () => {
    return (
      <View style={{ paddingLeft: 40 }} />
    )
  }
  const { t } = useTranslation();
  const [cardData, setCardData] = useState(new Array(3).fill(0))
  const [loading, setLoading] = useState(false);
  const actionSheetRef = useRef<ActionSheetRef>(null);
  const { userToken, userDetails,logoutPress }: any = useContext(AuthContext)
  const [redemptionHistoryData, setRedemptionHistoryData] = useState<any>('')
  const [neftdetails, setNeftDetails] = useState<any>('')
  const [refreshing, setRefreshing] = useState(false);
  const [filterData, setFilterData] = useState(false);
  const [status, setStatus] = useState<any>(3)
  const [date, setDate] = useState(new Date())
  const [mode, setMode] = useState('date')
  const [date2, setDate2] = useState<any>(new Date())
  const [mode2, setMode2] = useState('date')
  const [show, setShow] = useState(false)
  const [show2, setShow2] = useState(false)

  const [selectedDateFrom, setSelectedDateFrom] = useState<any>();
  const [selectedDateTo, setSelectedDateTo] = useState<any>();

  useEffect(() => {
    RedemptionHistory()
  }, [])

  const RedemptionHistory = async () => {
    const apiId = { id: userDetails?.id, redeem_mode: status, start_date: selectedDateFrom, end_date: selectedDateTo }
    console.log(apiId, 'kk')
    try {
      setLoading(true)
      const res = await requestRedemptionHistory(apiId);
      console.log(res, '44')
      setRedemptionHistoryData(res)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log('Redemption HistoryData Response >>>>  ', error);
      if (error?.response?.status === 401) {
        logoutPress()
       }
    }
  };
  const getStatusText = (redeem_mode, status) => {
    if (redeem_mode == 1) {
      switch (status) {
        case 0:
          return 'Pending';
        case 1:
          return 'Approve';
        case 2:
          return 'Reject';
        case 3:
          return 'Dispatch';
        case 4:
          return 'Delivered';
        default:
          return '';
      }
    } else if (redeem_mode == 2) {
      switch (status) {
        case 0:
          return 'Pending';
        case 1:
          return 'Approve';
        case 2:
          return 'Reject';
        case 3:
          return 'Success';
        case 4:
          return 'Fail';
        default:
          return '';
      }
    } else {
      return '';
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
  const totalRedeemPoints = neftdetails?.point || 0;
  const tdsPercentage = neftdetails?.details?.tds;
  const tdsDeduction = (totalRedeemPoints * tdsPercentage) / 100;
  const transferAmount = totalRedeemPoints - tdsDeduction;

  return (
    <View style={styles.Wholecontainer}>
      <SafeAreaView />
      <Header
        navigation={navigation}
        centerView={true}
        rightHeaderButton={rightHeaderIcon}
        title={t('REDEMPTION_HISTORY')}
        rightView={true} onBackPress={() => {
          navigation.goBack()
        }} leftView={true} />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardDismissMode='on-drag'
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              RedemptionHistory();
            }} tintColor={COLORS.black}
          />
        }>
        <View style={styles.container}>
          {
            !redemptionHistoryData ? (
              <View style={styles.loaderContainer}>
                <View style={styles.loaderView}>
                  <Loader width={'49%'} height={175} />
                  <Loader width={'49%'} height={175} />
                </View>
                <View style={styles.view1}>
                  <Loader width={'100%'} height={250} />
                </View>
                {
                  cardData.map(() => {
                    return (
                      <View style={styles.loaderDataView}>
                        <Loader width={'100%'} height={96} />
                      </View>
                    )
                  })}
              </View>
            ) : (
              <View style={styles.mainContainer}>
                <View style={styles.active}>
                  <PointScreen title={t('REDEEMED_POINT')} point={redemptionHistoryData?.total_redemption} background={COLORS.darkBlue} borderColor={COLORS.lightBlue}
                    image={require('../../../assets/image/earnmoney.png')} />
                  <PointScreen title={t('BALANCE_ACTIVE_POINT')} point={redemptionHistoryData?.total_balance} background={COLORS.bluish} borderColor={COLORS.lightBlue}
                    image={require('../../../assets/image/discount.png')} />
                </View>
                <View style={styles.imageContainer}>
                  <Image source={require('../../../assets/image/giftImage.png')} style={styles.activeImage}
                    resizeMode='stretch' />
                  <View style={{ marginTop: -15 }} />
                  <LinearGradient colors={['#15417E', '#195BB6']}
                    style={[styles.buttonContainer]}>
                    <TouchableOpacity style={[styles.buttonContainer]}
                      onPress={() => navigation.navigate(strings.GIFT_REWARDS)}>
                      <Text style={styles.text}>{t('GIFT_REWARD')}</Text>
                    </TouchableOpacity>
                  </LinearGradient>
                </View>
                <TouchableOpacity style={styles.filterContainer} onPress={() => setFilterData(true)}>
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
                    <View style={styles.filterTouchView}>
                      <Text style={styles.daterangeText}>Date Range</Text>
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
                                <Text style={styles.dateText2}>{'From'}</Text>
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
                                <Text style={styles.dateText2}>{'To'}</Text>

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
                      <Text style={styles.daterangeText}>Mode</Text>
                      <View style={styles.allfilterView}>
                        <TouchableOpacity style={[styles.filterSelectView, { backgroundColor: status == 1 ? COLORS.darkBlue : COLORS.offgrey }]} onPress={() => setStatus(1)}>
                          <Text style={[styles.filterSelect, { color: status == 1 ? COLORS.white : COLORS.grey }]}>Gift</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.filterSelectView, { backgroundColor: status == 2 ? COLORS.darkBlue : COLORS.offgrey }]} onPress={() => setStatus(2)}>
                          <Text style={[styles.filterSelect, { color: status == 2 ? COLORS.white : COLORS.grey }]}>NEFT</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.filterSelectView, { backgroundColor: status == 3 ? COLORS.darkBlue : COLORS.offgrey }]} onPress={() => setStatus(3)}>
                          <Text style={[styles.filterSelect, { color: status == 3 ? COLORS.white : COLORS.grey }]}>Both</Text>
                        </TouchableOpacity>
                      </View>
                      <LinearGradient colors={['#15417E', '#195BB6']}
                        style={[styles.submitButton]}>
                        <TouchableOpacity style={[styles.submitButton]}
                          onPress={() => {
                            RedemptionHistory()
                            setFilterData(false)
                          }}>
                          <Text style={styles.text}>{'Submit'}</Text>
                        </TouchableOpacity>
                      </LinearGradient>
                    </View>
                  )
                }
                {
                  redemptionHistoryData?.status == 'error' ? (
                    <View style={[styles.noRecordFound, shadowStyle]}>
                      <Text style={styles.noRecordText}>{redemptionHistoryData?.message}</Text>
                    </View>
                  ) : (
                    <View style={{}}>
                      {
                        redemptionHistoryData && redemptionHistoryData?.data?.map((item, index) => {
                          const dateString = item?.details?.updated_at;
                          const dateObject = new Date(dateString);
                          const ISTDateTimeString = dateObject.toLocaleString('en-IN', {
                            timeZone: 'Asia/Kolkata',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          });
                          return (
                            <View key={item.id}
                              style={[styles.mainView, shadowStyle]}>
                              <View style={styles.view}>
                                <Text style={[styles.statusText, {
                                  color: (item.redeem_mode == 1 && item.status == 1) || (item.redeem_mode == 2 && item.status == 1)
                                    ? COLORS.orange :
                                    (item.redeem_mode == 1 && item.status == 2) || (item.redeem_mode == 2 && item.status == 2) ?
                                      COLORS.extraFadeRrrorRed :
                                      (item.redeem_mode == 1 && item.status == 3) || (item.redeem_mode == 2 && item.status == 3) ?
                                        COLORS.offgreen : (item.redeem_mode == 1 && item.status == 4) || (item.redeem_mode == 2 && item.status == 4)
                                          ? COLORS.purple :
                                          COLORS.lightorange
                                }]}>
                                  {getStatusText(item.redeem_mode, item.status)}
                                </Text>

                                <View style={styles.calendarView}>
                                  <CalendarIcon />
                                  <Text style={styles.dateText}>{item.date}</Text>
                                </View>
                                <Text style={[styles.amountText, {
                                  color: (item.redeem_mode == 1 && item.status == 3) || (item.redeem_mode == 2 && item.status == 3) || (item.redeem_mode == 1 && item.status == 4) ?
                                    COLORS.offgreen : COLORS.extraFadeRrrorRed
                                }]}>{item.point} {(item.redeem_mode == 1
                                  && item.status == 3) ||
                                  (item.redeem_mode == 2 && item.status == 3) || (item.redeem_mode == 1 && item.status == 4) ? "+" : "-"}</Text>
                              </View>
                              <View style={[styles.view, {
                                borderTopWidth: 1,
                                borderTopColor: '#F5F3F3',
                                paddingTop: 8
                              }]}>
                                <Text style={styles.typetext}>{item.redeem_mode == 1 ? 'Gift' : 'NEFT'}</Text>
                                {
                                  item.redeem_mode == 2 && item.status == 3 || item.redeem_mode == 1 && item.status == 4 ? (
                                    <TouchableOpacity style={styles.couponcontainer}
                                      disabled={
                                        item.redeem_mode == 2 && item.status == 3 || item.redeem_mode == 1 && item.status == 4 ? false : true
                                      } onPress={() => {
                                        actionSheetRef.current?.show()
                                        setNeftDetails({ ...item, ISTDateTimeString });
                                      }}>
                                      <Image source={require('../../../assets/image/blueinfo.png')}
                                        style={{ height: 18, width: 18 }} />
                                      <Text style={[styles.couponText, { top: 2 }]}>Get Details</Text>
                                    </TouchableOpacity>
                                  ) : null
                                }
                              </View>
                            </View>
                          )
                        })
                      }
                    </View>
                  )}
              </View>
            )}
        </View>
      </ScrollView>

      <ActionSheet ref={actionSheetRef} containerStyle={styles.action}>
        <View style={{ marginVertical: ms(2), marginHorizontal: 10 }}>
          <View
            style={styles.actionView}>
            <Text style={styles.modalText}>
              {neftdetails.redeem_mode == 1 && neftdetails.status == 4 ? "Gift Transfer details" : "NEFT Transfer details"}
            </Text>
            <View style={{ marginVertical: ms(0) }}>

              {
                neftdetails.redeem_mode == 1 && neftdetails.status == 4 ? (
                  <>
                    <Text style={[styles.titleText]}
                    >Dispatch NUMBER : {neftdetails?.gift_details?.dispatch_number}</Text>
                    <Text style={[styles.titleText, { marginVertical: 10 }]}
                    >Remark : {neftdetails?.gift_details?.remark}</Text>
                  </>
                ) : (
                  <>
                    <Text style={[styles.titleText]}
                    >UTR NUMBER : {neftdetails?.details?.utr_number}</Text>
                    <Text style={[styles.titleText, { marginVertical: 10 }]}
                    >Date : {neftdetails?.ISTDateTimeString}</Text>
                    <Text style={[styles.titleText]}
                    >TDS : {neftdetails?.details?.tds}%</Text>
                    <Text style={[styles.titleText, { marginVertical: 10 }]}
                    >Total Redeem Point : {neftdetails?.point}</Text>
                    <Text style={[styles.titleText]}
                    >TDS Deduction Amt : {tdsDeduction}
                    </Text>
                    <Text style={[styles.titleText, { marginVertical: 10 }]}
                    >Transfer Amount : {transferAmount}
                    </Text>
                    <Text style={[styles.titleText]}
                    >Remark : {neftdetails?.details?.remark}</Text>
                  </>
                )
              }

            </View>
            <View style={styles.redeemContainer}>
              <LinearGradient colors={['#15417E', '#195BB6']}
                style={[styles.redeemButton]}>
                <TouchableOpacity style={[styles.redeemButton]}
                  onPress={() => {
                    actionSheetRef?.current?.hide()
                  }}>
                  <Text style={styles.text}>{'Ok'}</Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
            <View style={{ height: 10 }} />
          </View>
        </View>
      </ActionSheet>
      {
        Platform.OS == 'android' && (
          <>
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
          </>
        )
      }
    </View>
  )
}

export default RedemptionHistoryScreen