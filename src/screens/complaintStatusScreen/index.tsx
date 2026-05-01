import { View, Text, SafeAreaView, TextInput, TouchableOpacity, ScrollView, Image, RefreshControl, Platform } from 'react-native'
import React, { useContext, useEffect, useRef, useState } from 'react'
import { strings } from '../../utils/strings'
import Header from '../../component/header/Header'
import PointScreen from '../../component/pointsContainer/PointScreen'
import { COLORS, ms } from '../../style'
import { shadowStyle } from '../../style/typography'
import { BigCalendarIcon, BlackCalendarIcon, CalendarBlueIcon, CalendarIcon, CloseIcon, EmailIcon, FilterIcon, MobileBlueIcon, PhoneIcon, SearchIcon, VectorBlueIcon, WarrantySearchIcon } from '../../component/svgImg'
import { AuthContext } from '../../component/auth/AuthContext'
import Loader from '../../component/loader/Loader'
import { useTranslation } from 'react-i18next'
import LinearGradient from 'react-native-linear-gradient'
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet'
import DateTimePicker from '@react-native-community/datetimepicker'
import { styles } from './styles'
import { requestComplaintStatus } from '../../services/backend_helper'

type ComplaintStatusScreenProps = {
    navigation: any
    route: any
}

const ComplaintStatusScreen = ({ navigation, route }: ComplaintStatusScreenProps) => {
    const rightHeaderIcon = () => {
        return (
            <View style={{ paddingLeft: 40 }} />
        )
    }
    const { t } = useTranslation();
    const [cardData, setCardData] = useState(new Array(3).fill(0))
    const [loading, setLoading] = useState(false);
    const [complaintData, setComplaintData] = useState<any>('')
    const actionSheetRef = useRef<ActionSheetRef>(null);
    const [complaintDetails, setComplaintDetails] = useState<any>('')

    const { userToken, userDetails }: any = useContext(AuthContext)
    const [searchingText, setSearchingText] = useState<any>('')
    const [refreshing, setRefreshing] = useState(false);
    const [filterData, setFilterData] = useState(false);
    const [status, setStatus] = useState<any>(6)
    const [date, setDate] = useState(new Date())
    const [mode, setMode] = useState('date')
    const [date2, setDate2] = useState<any>(new Date())
    const [mode2, setMode2] = useState('date')
    const [show, setShow] = useState(false)
    const [show2, setShow2] = useState(false)
    const [selectedDateFrom, setSelectedDateFrom] = useState<any>();
    useEffect(() => {
        ComplaintStatus()
    }, [])

    const ComplaintStatus = async () => {
        const apiId = {
            customer_id: userDetails?.id,
            complaint_status: status != 6 ? status : '',
            // sale_bill_date: selectedDateTo,
            warranty_start_date: selectedDateFrom
            // redeem_mode: status, start_date: selectedDateFrom, end_date: selectedDateTo

        }
        console.log(apiId,'dd')
        try {
            setLoading(true)
            const res = await requestComplaintStatus(apiId);
            console.log(res,'lk')
            setComplaintData(res?.data)
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log('Warrnaty HistoryData Response >>>>  ', error);
        }
    };
    const onChange3 = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShow(Platform.OS === 'ios');
        setDate(currentDate);
        let tempDate = new Date(currentDate);
        let formattedDate = tempDate.getFullYear() + '-' + ('0' + (tempDate.getMonth() + 1)).slice(-2) + '-' + ('0' + tempDate.getDate()).slice(-2);
        if (selectedDateFrom === 'Warranty') {
            setSelectedDateFrom(formattedDate);
        } 
    }
    return (
        <View style={styles.Wholecontainer}>
            <SafeAreaView />
            <Header
                navigation={navigation}
                centerView={true}
                rightHeaderButton={rightHeaderIcon}
                title={'Complaint Status'}
                rightView={true} onBackPress={() => {
                    navigation.goBack()
                }} leftView={true} />
            <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardDismissMode='on-drag'
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => {
                        }} tintColor={COLORS.black}
                    />
                }>
                <View style={styles.container}>
                    {
                        !complaintData ? (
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
                                <View style={[styles.SearchBox]}>
                                    <View style={styles.inputBox}>
                                        <TextInput
                                            value={searchingText}
                                            style={styles.input}
                                            placeholderTextColor={'rgba(2, 36, 45, 0.7)'}
                                            placeholder='Search by serial, complaint number'
                                            onChangeText={(text) => setSearchingText(text)}
                                            keyboardType='default'
                                        />
                                    </View>
                                    <WarrantySearchIcon style={{ left: 10 }} />
                                </View>
                                <TouchableOpacity style={styles.filterContainer} onPress={() => setFilterData(true)}>
                                    <View style={{ flexDirection: 'row', }}>
                                        <FilterIcon style={{ alignSelf: 'center' }} />
                                        <Text style={styles.filterText}>Filter</Text>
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

                                            {/* <View style={styles.monthContainer}> */}
                                            {
                                                Platform.OS == 'android' ? (
                                                    <>
                                                        <View style={styles.monthContainer}>
                                                            <Text style={styles.daterangeText}>Warranty date</Text>
                                                            <TouchableOpacity style={[styles.dateContainer, { paddingHorizontal: ms(0) }]} onPress={() => {
                                                                setSelectedDateFrom('Warranty');
                                                                setShow(true)
                                                            }}>
                                                                <Text style={[styles.dateText2, { opacity: selectedDateFrom == undefined ? 0.7 : 1 }]}>{selectedDateFrom == undefined ? '17-04-2024' : selectedDateFrom}</Text>
                                                                <BigCalendarIcon />
                                                            </TouchableOpacity>
                                                        </View>
                                                    </>
                                                ) : (
                                                    null
                                                    // <>
                                                    //   <View style={{ width: '49%' }}>
                                                    //     <Text style={styles.dateText2}>{'From'}</Text>
                                                    //     <TouchableOpacity style={styles.dateContainer} onPress={() => {
                                                    //       // setShow(true)
                                                    //     }}>
                                                    //       {show ? (
                                                    //       <DateTimePicker
                                                    //         testID='dateTimePicker'
                                                    //         value={date}
                                                    //         mode={mode}
                                                    //         is24Hour={true}
                                                    //         display='default'
                                                    //         onChange={(event, selectedDate) => onChange(event, selectedDate)}

                                                    //       />
                                                    //     ) : (
                                                    //       <Text style={styles.placholderdateText}>{'2024-12-08'}</Text>
                                                    //     )}
                                                    //       <BlackCalendarIcon style={{ right: 10 }} />
                                                    //     </TouchableOpacity>

                                                    //   </View>
                                                    //   <View style={{ width: '49%' }}>
                                                    //     <Text style={styles.dateText2}>{'To'}</Text>

                                                    //     <TouchableOpacity style={styles.dateContainer} onPress={() => {
                                                    //       // setShow2(true)
                                                    //     }}>
                                                    //       {show2 ? (
                                                    //       <DateTimePicker
                                                    //         testID='dateTimePicker'
                                                    //         value={date2}
                                                    //         mode={mode2}
                                                    //         is24Hour={true}
                                                    //         display='default'
                                                    //         onChange={(event, selectedDate) => onChange2(event, selectedDate)}

                                                    //       />
                                                    //     ) : (
                                                    //       <Text style={styles.placholderdateText}>{'2024-12-08'}</Text>
                                                    //     )}
                                                    //       <BlackCalendarIcon style={{ right: 10 }} />
                                                    //     </TouchableOpacity>
                                                    //   </View>
                                                    // </>
                                                )
                                            }

                                            {/* </View> */}
                                            <Text style={styles.daterangeText}>Complaint status</Text>
                                            <View style={styles.allfilterView}>
                                                <TouchableOpacity style={[styles.filterSelectView, { backgroundColor: status == 0 ? COLORS.darkBlue : COLORS.offgrey }]} onPress={() => setStatus(0)}>
                                                    <Text style={[styles.filterSelect, { color: status == 0 ? COLORS.white : COLORS.grey }]}>Open</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity style={[styles.filterSelectView, { backgroundColor: status == 1 ? COLORS.darkBlue : COLORS.offgrey }]} onPress={() => setStatus(1)}>
                                                    <Text style={[styles.filterSelect, { color: status == 1 ? COLORS.white : COLORS.grey }]}>Pending</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity style={[styles.filterSelectView, { backgroundColor: status == 2 ? COLORS.darkBlue : COLORS.offgrey }]} onPress={() => setStatus(2)}>
                                                    <Text style={[styles.filterSelect, { color: status == 2 ? COLORS.white : COLORS.grey }]}>Work Done</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity style={[styles.filterSelectView, { backgroundColor: status == 3 ? COLORS.darkBlue : COLORS.offgrey }]} onPress={() => setStatus(3)}>
                                                    <Text style={[styles.filterSelect, { color: status == 3 ? COLORS.white : COLORS.grey }]}>Completed</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity style={[styles.filterSelectView, { backgroundColor: status == 4 ? COLORS.darkBlue : COLORS.offgrey }]} onPress={() => setStatus(4)}>
                                                    <Text style={[styles.filterSelect, { color: status == 4 ? COLORS.white : COLORS.grey }]}>Closed</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity style={[styles.filterSelectView, { backgroundColor: status == 5 ? COLORS.darkBlue : COLORS.offgrey }]} onPress={() => setStatus(5)}>
                                                    <Text style={[styles.filterSelect, { color: status == 5 ? COLORS.white : COLORS.grey }]}>Cancel</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity style={[styles.filterSelectView, { backgroundColor: status == 6 ? COLORS.darkBlue : COLORS.offgrey }]} onPress={() => setStatus(6)}>
                                                    <Text style={[styles.filterSelect, { color: status == 6 ? COLORS.white : COLORS.grey }]}>All</Text>
                                                </TouchableOpacity>
                                            </View>
                                            <LinearGradient colors={['#15417E', '#195BB6']}
                                                style={[styles.submitButton]}>
                                                <TouchableOpacity style={[styles.submitButton]}
                                                    onPress={() => {
                                                        setFilterData(false)
                                                        ComplaintStatus()
                                                    }}>
                                                    <Text style={styles.text}>{'Submit'}</Text>
                                                </TouchableOpacity>
                                            </LinearGradient>
                                        </View>
                                    )
                                }
                                {
                                    complaintData?.length == 0 ? (
                                        <View style={[styles.noRecordFound, shadowStyle]}>
                                            <Text style={styles.noRecordText}>{'No data found'}</Text>
                                        </View>
                                    ) : (
                                        <View style={{}}>
                                            {
                                                complaintData && complaintData?.map((item, index) => {
                                                    // const dateString = item?.details?.updated_at;
                                                    // const dateObject = new Date(dateString);
                                                    // const ISTDateTimeString = dateObject.toLocaleString('en-IN', {
                                                    //   timeZone: 'Asia/Kolkata',
                                                    //   year: 'numeric',
                                                    //   month: 'short',
                                                    //   day: 'numeric',
                                                    //   hour: '2-digit',
                                                    //   minute: '2-digit',
                                                    // });
                                                    if (
                                                        item?.product_serail_number.toLowerCase().includes(searchingText.toLowerCase()) || item?.complaint_number.toLowerCase().includes(searchingText.toLowerCase())
                                                    ) {
                                                        return (
                                                            <View
                                                                style={[styles.mainView, shadowStyle]}>
                                                                <View style={styles.serailContainer}>
                                                                    <View style={{width:'60%'}}>
                                                                        <Text style={styles.serialType}>Serial No.<Text style={styles.serial}> {item?.product_serail_number}</Text></Text>
                                                                        <Text style={styles.serialType}>Complaint No.<Text style={styles.serial}> {item?.complaint_number}</Text></Text>
                                                                    </View>
                                                                    <View style={[styles.statusView, { backgroundColor: item?.complaint_status == 0 ? COLORS.lightorange : item?.complaint_status == 1 ? COLORS.pendingColour : item?.complaint_status == 2 ? COLORS.inprocessolour : item?.complaint_status == 3 ? COLORS.greenactive : item?.complaint_status == 4 ? COLORS.purple :COLORS.redColour }]}>
                                                                        <Text style={styles.status}>{item?.complaint_status == 0 ? 'Open' : item?.complaint_status == 1 ? 'Pending' : item?.complaint_status == 2 ? 'Work Done': item?.complaint_status == 3 ? 'Completed': item?.complaint_status == 4 ? 'Closed':'Reject'}</Text>
                                                                    </View>
                                                                </View>
                                                                <View style={styles.itemContainer}>
                                                                    <View style={styles.nameContainer}>
                                                                        <View style={styles.icon}>
                                                                            <VectorBlueIcon />
                                                                        </View>
                                                                        <View style={styles.right}>
                                                                            <Text style={styles.nametext}>Customer Name</Text>
                                                                            <Text style={[styles.mainText, { width: 110 }]}>{item?.end_user?.customer_name}</Text>
                                                                        </View>
                                                                    </View>
                                                                    <View style={styles.nameContainer}>
                                                                        <View style={styles.icon}>
                                                                            <MobileBlueIcon />
                                                                        </View>
                                                                        <View style={styles.right}>
                                                                            <Text style={styles.nametext}>Mobile Number</Text>
                                                                            <Text style={styles.mainText}>{item?.end_user?.customer_number}</Text>
                                                                        </View>
                                                                    </View>
                                                                    <View style={styles.secondContainer}>
                                                                        <View style={[styles.nameContainer, {  }]}>
                                                                            <View style={styles.icon}>
                                                                                <CalendarBlueIcon />
                                                                            </View>
                                                                            <View style={styles.right}>
                                                                                <Text style={styles.nametext}>Warranty Date</Text>
                                                                                <Text style={styles.mainText}>{item?.warranty_start_date}</Text>
                                                                            </View>
                                                                        </View>
                                                                        <View style={{  }}>
                                                                            <LinearGradient colors={['#15417E', '#195BB6']}
                                                                                style={[styles.getDetailsButton]}>
                                                                                <TouchableOpacity style={[styles.getDetailsButton]}
                                                                                    onPress={() => {
                                                                                        actionSheetRef.current?.show()
                                                                                        setComplaintDetails(item);
                                                                                    }}>
                                                                                    <Text style={styles.getText}>{'Get Details'}</Text>
                                                                                </TouchableOpacity>
                                                                            </LinearGradient>
                                                                        </View>
                                                                    </View>
                                                                </View>
                                                            </View>
                                                        )
                                                    }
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
                            {"Complaint details"}
                        </Text>
                        {
                            complaintDetails && (
                                <View style={{ marginVertical: ms(0) }}>
                                    <Text style={[styles.titleText]}
                                    >Product Name : {complaintDetails?.product_name}</Text>
                                    <Text style={[styles.titleText, { marginVertical: 10 }]}
                                    >Complaint Type : {complaintDetails?.complaint_type}</Text>
                                    {/* <Text style={[styles.titleText]}
              >TDS : {warrantyetails?.details?.tds}%</Text> */}
                                    {/* <TouchableOpacity onPress={() => {
                                        navigation.navigate(strings.PDF_VIEW, {
                                            data: complaintDetails?.media[0]?.original_url,
                                            type: complaintDetails?.media[0]?.mime_type,
                                            title: "Warranty History"
                                        })
                                        actionSheetRef.current?.hide()
                                    }}>
                                        <Text style={[styles.titleText]}
                                        >Invoice view : {warrantyetails?.media[0]?.name}</Text>
                                    </TouchableOpacity> */}
                                    <Text style={[styles.titleText]}
                                    >Remark : {complaintDetails?.remark}</Text>
                                </View>

                            )
                        }
                        <View style={styles.okContainer}>
                            <LinearGradient colors={['#15417E', '#195BB6']}
                                style={[styles.okButton]}>
                                <TouchableOpacity style={[styles.okButton]}
                                    onPress={() => {
                                        actionSheetRef?.current?.hide()
                                    }}>
                                    <Text style={styles.text}>{'Ok'}</Text>
                                </TouchableOpacity>
                            </LinearGradient>
                        </View>
                        <View style={{ height: 50 }} />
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

export default ComplaintStatusScreen