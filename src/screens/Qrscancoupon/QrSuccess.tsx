import { View, Text, StyleSheet, TouchableOpacity, Image, Platform } from 'react-native'
import React, { useState } from 'react'
import { fonts } from '../../utils/misc'
import { COLORS, ms } from '../../style'
import LinearGradient from 'react-native-linear-gradient'
import { CancelIcon } from '../../component/svgImg'

const QrSuccess = ({ navigation, route }: any) => {
    const dateString = route.params.date;
    const dateObject = new Date(dateString);
    
    // Get the current date in milliseconds
    const currentDateInMs = dateObject.getTime();
    
    // Get the timezone offset in minutes and convert it to milliseconds
    const timezoneOffsetInMs = dateObject.getTimezoneOffset() * 60 * 1000;
    
    // Calculate the total offset for IST (Indian Standard Time) in milliseconds
    const ISTOffset = 5.5 * 60 * 60 * 1000; // Offset for IST in milliseconds (5 hours 30 minutes)
    
    // Adjust the current date and time to IST by adding the total offset
    const ISTDateTimeInMs = currentDateInMs + timezoneOffsetInMs + ISTOffset;
    
    // Create a new Date object using the adjusted timestamp
    const ISTDateTime = new Date(ISTDateTimeInMs);
    
    // Format the IST date and time as desired
    const ISTDateTimeString = `${ISTDateTime.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })} ${ISTDateTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`;
    
    console.log(ISTDateTimeString);
    
    
    return (
        <View style={styles.centeredView}>
            <View style={styles.modalView}>
                <TouchableOpacity activeOpacity={0.8}
                    style={styles.cancelContainer}
                    onPress={() => {
                        navigation.goBack()
                        navigation.goBack()
                    }}>
                    <CancelIcon />
                </TouchableOpacity>
                <Text style={styles.modalText}>
                    Successful!
                </Text>
                <Image
                    source={Platform.OS == 'ios' ? require('../../../assets/image/right.gif') : require('../../../assets/image/gifts.png')}
                    style={styles.image}
                />
                <Text style={styles.modalText2}>
                    Coupon Scanned Successfully
                </Text>
                <Text style={styles.pointText}>
                Point Credited: {route.params.points}
                </Text>
                <Text style={styles.totalscan}>
                Total Coupons Scanned: {route.params.length}
                </Text>
                <Text style={styles.dateText}>
                    {ISTDateTimeString}
                </Text>
                <LinearGradient colors={['#15417E', '#195BB6']}
                    style={[styles.redeemButton]}>
                    <TouchableOpacity style={[styles.redeemButton]}
                        onPress={() => {
                            navigation.goBack()
                            navigation.goBack()
                            navigation.goBack()
                        }}>
                        <Text style={styles.text}>{'Go Back'}</Text>
                    </TouchableOpacity>
                </LinearGradient>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    modalText: {
        color: COLORS.blue,
        fontSize: 24,
        marginBottom: ms(1),
        fontFamily: fonts.PoppinsBold,
    },
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        opacity: 0.9,
        backgroundColor: COLORS.darkgreen,
    },
    modalView: {
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 35,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalText2: {
        color: COLORS.lightBlack,
        fontSize: 19,
        fontFamily: fonts.PoppinsRegular,
        marginBottom: 5,
        width: '60%',
        marginTop: ms(2),
        textAlign: 'center',
    },
    pointText: {
        color: COLORS.blue,
        fontSize: 20,
        marginBottom: 5,
        fontFamily: fonts.PoppinsBold,
        textAlign: 'center',
    },
    totalscan:{
        color: COLORS.black,
        fontSize: 16,
        marginBottom: 5,
        fontFamily: fonts.PoppinsRegular,
        textAlign: 'center',
    },
    dateText: {
        color: '#154281',
        fontSize: 14,
        fontFamily: fonts.PoppinsBold,
        marginBottom: ms(1),
        textAlign: 'center',
    },
    redeemButton: {
        height: 56,
        width: 167,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 28,
    },
    text: {
        color: COLORS.white,
        fontSize: 16,
        fontFamily: fonts.InterBold
    },
    cancelContainer:{
        alignSelf: 'flex-end', 
        top: -15, 
        right: -10, 
        position: 'absolute', 
        borderRadius: 50,
    },
    image:{
        width: 150, 
        height: 150, 
        alignSelf: 'center',
    }

})
export default QrSuccess