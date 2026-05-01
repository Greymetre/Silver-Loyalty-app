import { Dimensions, Platform, StyleSheet } from "react-native";
import { COLORS, ms } from "../../style";
import { fonts } from "../../utils/misc";
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.offwhite
    },
    Wholecontainer: {
        flex: 1,
        backgroundColor: COLORS.white,
        // paddingTop: Platform.OS == 'ios'? ms(4): 0,
    },
    mainContainer: {
        marginVertical: ms(3),
        marginHorizontal: ms(1),
        marginBottom: ms(8)
    },
    active: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    imageContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 20,
        paddingVertical: ms(1),
        alignItems: 'center',
        marginVertical: ms(1),
        paddingBottom: 30
    },
    activeImage: {
        height: 219,
        width: windowWidth / 1.25,
    },
    couponcontainer: {
        backgroundColor: COLORS.offgrey,
        flexDirection: 'row',
        borderRadius: 100,
        paddingVertical: 5,
        paddingHorizontal: 15,
        alignItems: 'center',
    },
    view: {
        flexDirection: 'row', width: '100%', justifyContent: 'space-between', alignItems: 'center'
    },
    mainView: {
        backgroundColor: COLORS.white,
        width: windowWidth / 1.13,
        marginVertical: 8,
        borderRadius: 17,
        paddingHorizontal: ms(1),
        paddingVertical: 10
    },
    statusText: {
        fontSize: 14,
        fontFamily: fonts.PoppinsBold,
    },
    calendarView: {
        flexDirection: 'row', marginVertical: 5
    },
    dateText: {
        color: '#7D848D',
        fontSize: 13,
        paddingLeft: 5,
        fontFamily: fonts.PoppinsRegular,
    },
    amountText: {
        fontSize: 18,
        fontFamily: fonts.PoppinsBold,
    },
    buttonContainer: {
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 50,
        alignSelf: 'center',
        width: 205,
        // marginVertical:ms(1)
    },
    action:{
        borderTopLeftRadius: 32, 
        borderTopRightRadius: 32,
        marginBottom: ms(0), 
        backgroundColor: COLORS.offwhite
    },
    actionView: {
        justifyContent: 'center',
        padding: 20
    },
    titleText: {
        color: COLORS.lightBlack,
        fontFamily: fonts.PoppinsMedium,
        fontSize: 16,
    },
    modalText: {
        color: COLORS.blue,
        fontSize: 24,
        fontFamily: fonts.PoppinsBold,
    },
    text: {
        color: COLORS.white,
        fontSize: 16,
        fontFamily: fonts.InterBold
    },
    couponText: {
        color: COLORS.linearGradient2,
        fontSize: 13,
        paddingLeft: 6,
        fontFamily: fonts.PoppinsBold,
    },
    typetext: {
        color: COLORS.darkgreen,
        fontSize: 14,
        fontFamily: fonts.PoppinsBold,
    },
    redeemButton: {
        height: 50,
        width: 80,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 14,
    },
    redeemContainer: {
        flex: 1, alignItems: 'flex-end',
        // marginVertical:ms(1)
    },
    filterContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 4,
        alignItems: 'center',
        paddingVertical: 8,
        marginBottom: 8,
        justifyContent: 'space-between',
        flexDirection: 'row',
        paddingHorizontal: 15
    },
    filterText: {
        color: COLORS.lightGreen,
        fontSize: 18,
        paddingHorizontal: 10,
        textAlign: 'center',
        paddingTop: 3,
        fontFamily: fonts.PoppinsBold
    },
    daterangeText: {
        fontSize: 14,
        color: COLORS.lightGreen,
        marginTop: 3,
        fontFamily: fonts.PoppinsBold
    },
    filterTouchView: {
        backgroundColor: COLORS.white,
        borderRadius: 4,
        paddingVertical: 8,
        paddingHorizontal: 15, marginBottom: 10
    },
    monthContainer: {
        flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginVertical: 5
    },
    monthText: {
        color: COLORS.lightGreen,
        fontSize: 14,
        fontFamily: fonts.PoppinsBold,
    },
    allfilterView: {
        flexDirection: 'row',
    },
    filterSelectView: {
        paddingHorizontal: 16,
        marginTop: 10,
        borderRadius: 24,
        paddingVertical: 8,
        marginRight: 8
    },
    filterSelect: {
        fontSize: 14,
        // color: COLORS.lightGreen,
        // marginTop:3,
        fontFamily: fonts.PoppinsRegular,
        // opacity: 0.7

    },
    dateContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',

        borderRadius: 4,
        height: ms(6),
        marginVertical: 6,
        backgroundColor: COLORS.offgrey,
        alignItems: 'center'
    },
    dateText2: {
        color: COLORS.lightGreen,
        fontSize: 16,
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7,
        marginTop: 10
    },
    placholderdateText: {
        color: COLORS.lightGreen,
        fontSize: 16,
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7,
        paddingHorizontal: 10,
    },
    submitButton: {
        height: 29,
        width: 87,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 14,
        marginVertical: ms(1)
    },
    noRecordFound: {
        borderRadius: 8, backgroundColor: COLORS.white, height: 150,
        flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    },
    noRecordText: {
        textAlign: 'center', color: COLORS.darkgreen,
        fontSize: 16,
        fontFamily: fonts.PoppinsBold,
    },
    loaderContainer: {
        marginVertical: 20,
        marginHorizontal: 20
    },
    loaderView: {
        height: 175,
        borderRadius: 10,
        justifyContent: 'space-between',
        width: '100%',
        flexDirection: 'row'
    },
    view1: {
        height: 250,
        borderRadius: 20,
        overflow: "hidden",
        marginVertical: 10
    },
    loaderDataView: {
        width: '100%',
        height: 96,
        borderRadius: 20,
        overflow: "hidden",
        marginVertical: 10
    }

})