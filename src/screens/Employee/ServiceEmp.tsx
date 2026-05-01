import { View, Text, SafeAreaView, Image, ScrollView, KeyboardAvoidingView, Platform, TextInput, TouchableOpacity, Dimensions, StatusBar, Alert } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { styles } from '../Bottomtabs/Service/styles'
import { ArrowDown, BigCalendarIcon, BlackCalendarIcon } from '../../component/svgImg'
import { strings } from '../../utils/strings'
import { COLORS, ms } from '../../style'
import PrivacyContainer from '../../component/privacyContainer/PrivacyContainer'
import UserHeader from '../../component/userHeader/UserHeader'
import SubmitButton from '../../component/ButtonCotainer/SubmitButton'
import LinearGradientButton from '../../component/ButtonCotainer/LinearGradientButton'
import { useTranslation } from 'react-i18next'
import { requestComplaintCount, requestComplaintCountEmp } from '../../services/backend_helper'
import { AuthContext } from '../../component/auth/AuthContext'
import DateTimePicker from '@react-native-community/datetimepicker'
import { Dropdown } from 'react-native-element-dropdown';
import emitter from '../../component/emitter/emitter'
import { useFocusEffect } from '@react-navigation/native'

type ServiceEmpProps = {
  navigation: any
}
const data = [
  {
    id: 1,
    points: 1,
    title: 'Current month',
  },
  {
    id: 2,
    points: 2,
    title: 'Pervious month'
  },
  {
    id: 3,
    points: 12,
    title: 'Current year'
  },
  {
    id: 4,
    points: 3,
    title: 'last 90 days'
  },
  {
    id: 5,
    points: 6,
    title: 'last 180 days'
  },
];


const ServiceEmp = ({ navigation }: ServiceEmpProps) => {
  const { t } = useTranslation();
  const { userDetails, userToken,userType,logoutPress }: any = useContext(AuthContext)
  const [complaintCountData, setComplaintCountData] = useState<any>([]);
  const [date, setDate] = useState<any>(new Date())
  const [mode, setMode] = useState('date')
  const [date2, setDate2] = useState<any>(new Date())
  const [mode2, setMode2] = useState('date')
  const [show, setShow] = useState(false)
  const [show2, setShow2] = useState(false)
  const [selectedDateFrom, setSelectedDateFrom] = useState<any>();
  const [selectedDateTo, setSelectedDateTo] = useState<any>();
  const [selectedStart, setSelectedStart] = useState<any>();
  const [selectedEnd, setSelectedEnd] = useState<any>();
  const [selectedmonthName, setSelectedmonthName] = useState<any>([]);
  const [currentDate, setCurrentDate] = useState<any>();



  useFocusEffect(
    React.useCallback(() => {

      ComplaintTypeCount('', '')
      return () => {
        setSelectedmonthName('')
        setSelectedDateFrom('')
        setSelectedDateTo('')
        setDate(new Date())
        setDate2(new Date())
        setShow(false)
        setShow2(false)
        ComplaintTypeCount('', '')
      };
    }, [])
  );

  const ComplaintTypeCount = async (start?: any, end?: any) => {
    const apiId = { from_date: start, to_date: end }
    console.log(apiId)
    try {
      const res = await requestComplaintCountEmp(apiId, userToken,userType);
      console.log(res,'----MAIN---')
      if (res?.status == 'success') {
        setComplaintCountData(res?.data)
      }
    } catch (error) {
      console.log('EMP Count Data Response >>>>   ', error);
        // console.error("Server Response:", error.response.data);
      if (error?.response?.status === 401) {
        Alert.alert('Session is expired', 'Please login again')
        logoutPress()
       }
    }
  };



  useEffect(() => {
    ComplaintTypeCount(selectedDateFrom, selectedDateTo)
  }, [selectedDateFrom, selectedDateTo])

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
      setTimeout(() => {
        ComplaintTypeCount(selectedDateFrom, formattedDate)
      }, 500);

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
  const renderItem = (item, selected) => {
    return (
      <View style={[styles.item, { backgroundColor: selected == true ? '#15417E' : 'white' }]}>
        <Text style={[styles.selectedTextStyles, { color: selected == true ? '#fff' : '#0D3E51', }]}>{item.label}</Text>
      </View>
    );
  };
  const subtractDateRange = (monthsToSubtract: any, status?: any) => {
    console.log(monthsToSubtract, 'monthsToSubtract')
    let currentDate = new Date();
    let subtractedDate = new Date(currentDate);
    subtractedDate.setMonth(currentDate.getMonth() - monthsToSubtract);

    // Formatting function to display the date in a readable format
    if (status) {
      function formatDate(date: any) {
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        // console.log(year + '-' + month + '-' + day)
        return year + '-' + month + '-' + day;
      }
      return formatDate(currentDate)
    } else {
      function formatDate(date: any) {
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        // console.log(year + '-' + month + '-' + day)
        return year + '-' + month + '-' + day;
      }
      return formatDate(subtractedDate)
    }


  }
  const handlemonthData = (selected: any) => {
    console.log(selected, 'sk')
    if (selected && selected.label && selected.value) {
      setSelectedmonthName(selected.value);
      let substractData = subtractDateRange(selected?.month)
      setSelectedStart(substractData);
      let currentDate = subtractDateRange(selected?.month, 'month')
      setSelectedEnd(currentDate)
      ComplaintTypeCount(substractData, currentDate)

    }
  };
  return (
    <View style={styles.container}>
      <SafeAreaView />
      <StatusBar barStyle={'light-content'} backgroundColor={COLORS.darkBlue} />
      <ScrollView contentContainerStyle={{ flexGrow: 1, backgroundColor: COLORS.offwhite }}>
        <UserHeader navigation={navigation}
          title={t('SERVICE_DASHBOARD')}
          caption={t('SILVER_SAARTHI')}
          rishtaName={t('RISHTA_KHUSHIYON_KA')}
          image={require('../../../assets/image/dummy.png')}
          onBackPress={() => {
            navigation.navigate(strings.MENU_SCREEN_EMP)
          }} />
        <View style={styles.mainContainer}>
          <View style={styles.pointContainer}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={styles.monthText}>{t('CURRENT_MONTH')}</Text>
              <TouchableOpacity onPress={() => {
                setSelectedmonthName('')
                setSelectedDateFrom('')
                setSelectedDateTo('')
                setDate(new Date())
                setDate2(new Date())
                setShow(false)
                setShow2(false)

                ComplaintTypeCount('', '')
              }}>
                <Text>{t('CLEAR_ALL_FILTER')}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.currentContainer}>
              <Dropdown
                data={data && data.map((item) => ({
                  value: item.id,
                  label: item.title,
                  month: item.points,
                }))}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                style={styles.dropdown}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                placeholder={t('SELECT_MONTH')}
                searchPlaceholder="Search..."
                iconStyle={styles.iconStyle}
                renderItem={renderItem}
                itemTextStyle={styles.selectedTextStyle}
                value={selectedmonthName}
                onChange={item => {
                  handlemonthData(item)
                }}
                renderRightIcon={() => (
                  <ArrowDown />
                )}
              />
            </View>
            <View style={styles.linecontainer}>
              <View style={styles.line} />
              <Text style={styles.text}>or</Text>
              <View style={styles.line} />
            </View>
            <Text style={styles.monthText}>{t('DATE_RANGE')}</Text>
            <View style={styles.monthContainer}>
              {
                Platform.OS == 'android' ? (
                  <>
                    <View style={{ width: '49%' }}>
                      <TouchableOpacity style={[styles.dateContainer, { paddingHorizontal: 10 }]} onPress={() => {
                        setSelectedDateFrom('From');
                        setShow(true)
                      }}>
                        <Text style={[styles.dateText2, { opacity: selectedDateFrom ? 1 : 0.7 }]}>{selectedDateFrom ? selectedDateFrom : 'From'}</Text>
                        <BlackCalendarIcon />
                      </TouchableOpacity>
                    </View>
                    <View style={{ width: '49%' }}>
                      <TouchableOpacity style={[styles.dateContainer, { paddingHorizontal: 10 }]} onPress={() => {
                        setShow(true)
                        setSelectedDateTo('To')
                      }}>
                        <Text style={[styles.dateText2, { opacity: selectedDateTo ? 1 : 0.7 }]}>{selectedDateTo ? selectedDateTo : 'To'}</Text>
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
                          <Text style={styles.placholderdateText}>{'From Date'}</Text>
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
                          <Text style={styles.placholderdateText}>{'To Date'}</Text>
                        )}
                        <BlackCalendarIcon style={{ right: 10 }} />
                      </TouchableOpacity>
                    </View>
                  </>
                )
              }
            </View>
            <View style={styles.totalContainer}>
              {/* {
                data.map((item, index) => {
                  return (
                    <View style={[styles.pointContaine, {
                      backgroundColor: index === 0 ? COLORS.totalColour : index === 1 ? COLORS.pendingColour :
                        index === 2 ? COLORS.redColour : index === 3 ? COLORS.silverColour : index === 4 ? COLORS.inprocessolour : COLORS.purple
                    }]} key={index}>
                      <Text style={styles.points}>{item.points}</Text>
                      <Text style={styles.title}>{t(item.title)}</Text>
                    </View>
                  )
                })
              } */}
              <View style={[styles.pointContaine, {
                backgroundColor: COLORS.totalColour
              }]} >
                <Text style={styles.points}>{complaintCountData?.all_complaints}</Text>
                <Text style={styles.title}>{t('TOTAL')}</Text>
              </View>
              <View style={[styles.pointContaine, {
                backgroundColor: COLORS.pendingColour
              }]} >
                <Text style={styles.points}>{complaintCountData?.complaints_pending}</Text>
                <Text style={styles.title}>{t('PENDING')}</Text>
              </View>
              <View style={[styles.pointContaine, {
                backgroundColor: COLORS.silverColour
              }]} >
                <Text style={styles.points}>{complaintCountData?.complaints_in_process}</Text>
                <Text style={styles.title}>{t('OPEN')}</Text>
              </View>
              <View style={[styles.pointContaine, {
                backgroundColor: COLORS.workDoneStatusColor
              }]} >
                <Text style={styles.points}>{complaintCountData?.complaints_work_done}</Text>
                <Text style={styles.title}>{t('WORKDONE')}</Text>
              </View>
              <View style={[styles.pointContaine, {
                backgroundColor: COLORS.completeStatusColor
              }]} >
                <Text style={styles.points}>{complaintCountData?.complaints_complete}</Text>
                <Text style={styles.title}>{t('COMPLETE')}</Text>
              </View>
              <View style={[styles.pointContaine, {
                backgroundColor: COLORS.purple
              }]} >
                <Text style={styles.points}>{complaintCountData?.complaints_closed}</Text>
                <Text style={styles.title}>{t('CLOSED')}</Text>
              </View>
              <View style={[styles.pointContaine, {
                backgroundColor: COLORS.redColour
              }]} >
                <Text style={styles.points}>{complaintCountData?.complaints_cancelled}</Text>
                <Text style={styles.title}>{t('CANCELLED')}</Text>
              </View>

              {/* <View style={[styles.pointContaine, {
                backgroundColor: COLORS.inprocessolour
              }]} >
                <Text style={styles.points}>{complaintCountData?.complaints_in_process}</Text>
                <Text style={styles.title}>{t('INPROCESS')}</Text>
              </View> */}





            </View>
          </View>
          {/* <View style={{ marginVertical: 20 }}>
            <SubmitButton title={t('WARRANTY_SCREEN')} pressing={() => { navigation.navigate(strings.STACKWA) }} width={"100%"} />
          </View> */}
          <LinearGradientButton title={t('COMPLAINT')}
            pressing={() => {
              console.log('kk')
              // const data = { heading: "info", message: 'Coming soon' }
              // emitter.emit("alert", data)
              navigation.navigate(strings.COMPLAINT_SCREEN_NEW)
            }

            } width={'100%'} width2={'100%'} />
            <View style={{height:10}}/>
          <LinearGradientButton title={t('SERVICE_BILL')}
            pressing={() => {
              navigation.navigate(strings.SERVICE_BILL_EMP)
            }} width={'100%'} width2={'100%'} />
          <PrivacyContainer number={'+919990828928'} />
        </View>
        <View style={{ height: 30 }} />
      </ScrollView >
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
    </View>

  )
}

export default ServiceEmp