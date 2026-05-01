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
    },
    mainContainer: {
        marginVertical: ms(3),
        marginHorizontal: ms(0),
        marginBottom: ms(8)
    },
    mainView: {
        backgroundColor: COLORS.white,
        marginVertical: 8,
        borderRadius: 4,
        paddingHorizontal: ms(0),
        paddingVertical: 15,
        flexDirection: 'row',
        width: '100%'
    },
    imageContainer: {
        backgroundColor: COLORS.lightpurple,
        height: 82,
        width: 95,
        justifyContent: 'center',
        alignItems: 'center'
    },
    imageContainer1: {
        backgroundColor: COLORS.lightpurple,
        height: 55,
        width: 55,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 50
    },
    giftContainer: {
        flexDirection: 'row', width: '100%', marginVertical: ms(0)
    },
    image: {
        height: 47,
        width: 74
    },
    image1: {
        height: 47,
        width: 47,
        borderRadius: 50

    },
    titleText: {
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsBold,
        fontSize: 16,
    },
    brandText: {
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsRegular,
        fontSize: 13,
        opacity: 0.7
    },
    innerBox: {
        marginTop: 6,
        color: '#0D3E51',
        fontFamily: fonts.PoppinsMedium,
        fontSize: 16,
    },
    editContainer: {
        backgroundColor: COLORS.darkgreen,
        width: 35,
        height: 35,
        borderRadius: 50,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        borderRightColor: 'green',
        position: 'absolute', top: -10, right: 0
    },
    point: {
        color: COLORS.green,
        fontFamily: fonts.PoppinsMedium,
        fontSize: 13,
    },
    buttonContainer: {
        paddingVertical: 3,
        paddingHorizontal: 6,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 50,
    },
    buttonContainer2: {
        paddingVertical: 3,
        paddingHorizontal: 8,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 50,
        alignSelf:'center'
    },
    text: {
        color: COLORS.white,
        fontSize: 16,
        fontFamily: fonts.InterBold
    },
    redeemView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center', marginTop: 5
    },
    bgImg: {
        height: 180,
        width: windowWidth / 1.03,
        alignItems: 'center',
        alignSelf: 'center',
        paddingHorizontal: 30,
        borderRadius: 50
    },
    money: {
        height: 140,
        width: 124
    },
    viewBox: {
        flexDirection: 'row', flex: 1, alignItems: "center"
    },
    width: {
        width: '60%',
    },
    activeText: {
        fontSize: 16,
        color: COLORS.white,
        fontFamily: fonts.PoppinsBold
    },
    activepoint: {
        fontSize: 25,
        color: COLORS.green,
        fontFamily: fonts.PoppinsBold
    },
    productView: {
        marginTop: ms(1)
    },
    productText: {
        fontSize: 14,
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsBold
    },
    rangeContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 4,
        paddingHorizontal: ms(0),
        marginBottom: 10,
        // paddingVertical: 2,
    },
    rangeText: {
        color: 'rgba(2, 36, 45, 0.7)',
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7,
        fontSize: 16,
    },
    SearchBox: {
        backgroundColor: COLORS.white,
        borderRadius: 4,
        paddingHorizontal: ms(0),
        marginBottom: ms(1),
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 5,
        paddingVertical: 2,
    },
    inputBox: {
        flex: 1,
        alignItems: 'flex-start',
        paddingHorizontal: 5,
        paddingTop: 6
    },
    input: {
        width: '100%',
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7,
        fontSize: 16,
        height: 45,
    },
    dropdown: {
        height: 50,
        paddingHorizontal: ms(0),
    },
    placeholderStyle: {
        color: 'rgba(2, 36, 45, 0.7)',
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7,
        fontSize: 16,

    },
    selectedTextStyle: {
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7,
        fontSize: 16,
    },
    inputSearchStyle: {
        height: 50,
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7,
        fontSize: 16,
    },
    inputView: {
        flex: 1,
    },
    inputBox1: {
        height: 50,
        borderRadius: 4,
        backgroundColor: COLORS.offgrey,
        marginTop: 10,
    },
    modalText: {
        color: COLORS.blue,
        fontSize: 24,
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
    alert: {
        color: COLORS.fadeRrrorRed,
        fontSize: 14,
        fontFamily: fonts.PoppinsBold,
        marginBottom: 15,
        textAlign: 'center',
    },
    modelTouch: {
        alignSelf: 'flex-end',
        top: -15, right: -10,
        position: 'absolute',
        borderRadius: 50,
      },
    modalText2: {
        color: COLORS.bluish,
        fontSize: 14,
        fontFamily: fonts.PoppinsBold,
        // marginBottom: 15,
        textAlign: 'center',
    },
    dateText: {
        color: '#154281',
        fontSize: 14,
        fontFamily: fonts.PoppinsBold,
        // marginBottom: 1,
        textAlign: 'center',
    },
    pointText: {
        color: COLORS.blue,
        fontSize: 20,
        marginBottom: 5,
        fontFamily: fonts.PoppinsBold,
        textAlign: 'center',
    },
    productName: {
        color: COLORS.lightBlack,
        fontSize: 14,
        textAlign: 'center',
        fontFamily: fonts.PoppinsRegular,
    },
    actionView: {
        justifyContent: 'center',
        padding: 20
    },
    redeemButton: {
        height: 50,
        width: 100,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 14,
    },
    redeemContainer: {
        flex: 1, alignItems: 'flex-end',
        marginVertical: ms(1)
    },
    filterText: {
        color: COLORS.lightGreen,
        fontSize: 18,
        paddingHorizontal: 10,
        textAlign: 'center',
        paddingTop: 3,
        fontFamily: fonts.PoppinsBold
    },
    submitButton: {
        height: 29,
        width: 87,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 14,
        marginVertical: ms(1)
    },
    submitContainer: {
        flex: 1, alignItems: 'flex-end',
    },
    buttonContainerAlert: {
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 50,
        alignSelf: 'center',
        // marginVertical:ms(1)
    },
    modalText2Alert: {
        color: COLORS.black,
        fontSize: 18,
        fontFamily: fonts.InterRegular,
        marginBottom: 15,
        textAlign: 'center',
    },
    modalTextAlert: {
        color: COLORS.black,
        fontSize: 18,
        fontFamily: fonts.PoppinsMedium,
        marginBottom: 15,
        textAlign: 'center',
    },
    centeredViewAlert: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
})