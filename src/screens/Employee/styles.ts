import { Dimensions, Platform, StyleSheet } from "react-native";
import { COLORS, ms } from "../../style";
import { fonts, height, width } from "../../utils/misc";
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
        // paddingTop: Platform.OS == 'ios' ? ms(4) : 0,
    },
    linearContainer: {
        height: 230
    },
    mainContainer: {
        marginVertical: ms(1),
        marginHorizontal: ms(1),

    },
    mainContainer2: {
        marginHorizontal: ms(1),
        marginBottom: ms(8)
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
        width: 293,
        marginTop: -30
    },
    activeText: {
        color: COLORS.darkgreen,
        fontSize: 24,
        fontFamily: fonts.PoppinsBold
    },
    buttonContainer: {
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 50,
        alignSelf: 'center',
        // marginVertical:ms(1)
    },
    text: {
        color: COLORS.white,
        fontSize: 16,
        fontFamily: fonts.InterBold
    },
    filterText: {
        color: COLORS.lightGreen,
        fontSize: 18,
        paddingHorizontal: 10,
        textAlign: 'center',
        paddingTop: 3,
        fontFamily: fonts.PoppinsBold
    },
    point: {
        color: COLORS.lightBlue,
        fontSize: 24,
        fontFamily: fonts.PoppinsBold
    },
    couponcontainer: {
        backgroundColor: COLORS.offgrey,
        flexDirection: 'row',
        borderRadius: 4,
        width: '64%',
        paddingVertical: 10,
        paddingHorizontal: 10,
        alignItems: 'center',
        justifyContent: 'center'
    },
    view: {
        flexDirection: 'row', width: '100%',
        justifyContent: 'space-between'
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
    mainView: {
        backgroundColor: COLORS.white,
        // width: windowWidth / 1.13,
        marginVertical: 8,
        borderRadius: 10,
        paddingHorizontal: ms(1),
        paddingVertical: 10
    },
    linearGradient: {
        width: 44,
        height: 44,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    titleText: {
        color: COLORS.darkgreen,
        fontSize: 16,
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
        width: width * 0.3,
    },
    dateText12: {
        fontSize: 13,
        paddingLeft: 5,
        color: COLORS.darkgreen,
        fontFamily: fonts.PoppinsBold,
        width: width * 0.24,
    },
    dateText1: {
        color: '#7D848D',
        fontSize: 13,
        paddingLeft: 5,
        fontFamily: fonts.PoppinsRegular,
        width: width * 0.48
    },
    couponImage: {
        width: 25,
        height: 24
    },
    couponText: {
        color: COLORS.linearGradient,
        fontSize: 14,
        paddingLeft: 6,
        marginTop: 8,
        fontFamily: fonts.PoppinsBold,
    },
    typetext: {
        color: COLORS.white,
        fontSize: 13,
        top: 6,
        fontFamily: fonts.PoppinsMedium,
    },
    pointText: {
        color: COLORS.white,
        fontSize: 15,
        fontFamily: fonts.PoppinsBold,
    },
    pointContainer: {
        paddingVertical: 2,
        alignItems: 'center',
        width: '34%',
        borderRadius: 9
    },
    pointContainer2: {
        paddingVertical: 2,
        alignItems: 'center',
        width: '48%',
        borderRadius: 9
    },
    actionView: {
        justifyContent: 'center',
        padding: 20
    },
    modalText: {
        color: COLORS.blue,
        fontSize: 24,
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
    daterangeText: {
        fontSize: 14,
        color: COLORS.lightGreen,
        marginTop: 3,
        fontFamily: fonts.PoppinsBold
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
    damamge: {
        paddingBottom: ms(0),
        fontSize: 22,
        color: COLORS.blue,
        fontFamily: fonts.PoppinsBold,
    },
    submitButton: {
        height: 29,
        width: 87,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 14,
        marginVertical: ms(1)
    },





    inputBox: {
        alignItems: 'center',
        paddingHorizontal: '6%',
        paddingTop: 6,
        flexDirection: 'row',
    },
    input: {
        width: '100%',
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7,
        fontSize: 16,
        height: 45,
        paddingLeft: 6,
    },

    cDeatilBox: {
        flexDirection: 'row', marginVertical: 5,
        width: '100%',
        justifyContent: 'space-between'
    },

    currentContainer: {
        borderRadius: 4,
        backgroundColor: '#F8F7FC',
        marginVertical: ms(0),
        paddingVertical: 5,
    },

    dropdown: {
        height: 45,
        paddingHorizontal: ms(0),
    },
    placeholderStyle: {
        color: 'grey',
        fontFamily: fonts.PoppinsMedium,
        fontSize: 16,
    },
    selectedTextStyle: {
        color: '#0D3E51',
        fontFamily: fonts.PoppinsMedium,
        fontSize: 14,
    },
    selectedTextStyle2: {
        color: COLORS.lightGreen,
        opacity: 0.7,
        fontFamily: fonts.PoppinsMedium,
        fontSize: 12,
    },
    inputSearchStyle: {
        height: 40,
        color: '#0D3E51',
        fontFamily: fonts.PoppinsMedium,
        fontSize: 12,
    },
    iconStyle: {
        width: 25,
        height: 25,
    },
    
    item: {
        padding: 17,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    selectedTextStyles: {
        fontFamily: fonts.PoppinsMedium,
        fontSize: 14,
    },

    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        width:width,
        alignSelf:'center',
    },
    modalContent: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        width: '80%',
    },
    optionText: {
        fontSize: 16,
        paddingHorizontal: 10,
        color: COLORS.black,
        fontFamily: fonts.PoppinsMedium,
    },
    cancelText: {
        fontSize: 18,
        color: 'red',
        fontFamily: fonts.InterMedium
    },
    dragContainer2: {
        borderWidth: 1,
        borderColor: '#D5D8E2',
        borderStyle: 'dashed',
        alignItems: 'center',
        paddingVertical: 20,
        marginVertical: 10,
        width: '100%',
        borderRadius: 12,
    },
    dragText: {
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsBold,
        fontSize: 14,
        textAlign: 'center'
    },
    imageView2: {
        height: 100,
        borderRadius: 20,
        width: '100%',
        marginVertical: 10,
    },

    cardContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 12
    },
    marginTop6: {
        marginTop: 6
    },
    dropdownContainer: {
        borderRadius: 4,
        backgroundColor: '#F8F7FC',
        paddingVertical: 2,
        width: '100%',
        alignSelf: 'center',
        marginTop:3
    },
    dropdownLabel: {
        color: '#7D848D',
        fontSize: 13,
        paddingLeft: 5,
        fontFamily: fonts.PoppinsRegular,
        paddingTop:10
    },
    textinputBox: {
        marginVertical: ms(1)
    },
    errorText: {
        marginTop: 5,
        fontSize: 10,
        color: COLORS.fadeRrrorRed,
        fontFamily: fonts.InterMedium,
        textAlign: 'right',
    },
    detailModalView:{
        backgroundColor: COLORS.blueGrey,
        elevation: 3,
        overflow: 'hidden',
        marginTop: height * 0.01,
        width: '90%',
        alignSelf: 'center',
        borderRadius: 10,
        paddingVertical: 20
      },
      addLabelText:{
        color: COLORS.darkgreen,
        fontSize: 14,
        fontFamily: fonts.PoppinsMedium,
    }
})