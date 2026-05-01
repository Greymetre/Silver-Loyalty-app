import { Dimensions, StyleSheet } from "react-native";
import { COLORS, ms } from "../../../style";
import { fonts } from "../../../utils/misc";
const windowWidth = Dimensions.get('screen').width;
const windowHeight = Dimensions.get('window').height;
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white
    },
    innercontainer: {
        flex: 1,
        backgroundColor: COLORS.offwhite
    },
    mainnextContainer: {
        marginVertical: ms(2),
        flex: 1,
        marginHorizontal: ms(0),
        marginBottom: ms(8),
    },
    mainContainer: {
        marginVertical: ms(6),
        flex: 1,
        marginHorizontal: 20,
    },
    secureImage:{
        height:30,
        width:30
    },
    tagName: {
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsBold,
        fontSize: 14,
    },
    verifiedText: {
        color: COLORS.lightBlue,
        fontFamily: fonts.PoppinsBold,
        fontSize: 14,
    },
    textContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    secureText: {
        color: COLORS.borderBlue,
        fontFamily: fonts.PoppinsBold,
        fontSize: 14,
        paddingLeft:8,
    },
    errorText: {
        // marginBottom: 5,
        fontSize: 10,
        paddingTop:10,
        color: COLORS.fadeRrrorRed,
        fontFamily: fonts.InterMedium
    },
    bgImg: {
        height: 200,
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
    lastText: {
        fontSize: 13,
        color: COLORS.white,
        fontFamily: fonts.PoppinsRegular
    },
    date: {
        fontSize: 13,
        color: COLORS.white,
        fontFamily: fonts.PoppinsBold
    },
    redeemView: {
        backgroundColor: COLORS.white,
        borderRadius: 20,
        width: windowWidth / 1.09,
        // justifyContent:'center',
        alignSelf: 'center',
        marginVertical: ms(0),
    },
    redeemText: {
        color: COLORS.darkgreen,
        fontSize: 22,
        textAlign: 'center',
        fontFamily: fonts.PoppinsBold,
    },
    textinputView: {
        flexDirection: 'row', alignItems: 'center', alignSelf: 'center',
        justifyContent: 'center'
    },
    amount: {
        fontSize: 20,
        textAlign: 'center',
        fontFamily: fonts.PoppinsBold,
        color: COLORS.lightBlue,
        paddingBottom: -10,
        borderBottomWidth: 0.5,
        letterSpacing:0.5
    },
    pointcontainer: {
        backgroundColor: COLORS.offgrey,
        flexDirection: 'row',
        borderRadius: 4,
        paddingHorizontal: 10,
        alignItems: 'center',
        paddingVertical:5

    },
    textinputText: {
        color: COLORS.lightBlue,
        fontSize: 20,
        top: 5,
        fontFamily: fonts.PoppinsBold,
        textDecorationLine: 'underline',
    },
    pointText: {
        color: '#4E666C',
        fontSize: 16,
        fontFamily: fonts.PoppinsRegular,
        top:3,
        paddingLeft:10
    },
    account: {
        height: 230,
        width: windowWidth / 1.035,
        marginBottom: 10,
        marginHorizontal: -10,
        borderRadius: 20
    },
    accountDetails: {
        paddingVertical: ms(0),
        paddingHorizontal: ms(2.5),
    },
    borderView: {
        borderBottomWidth: 1, borderBottomColor: COLORS.offwhite, flexDirection: 'row',
        justifyContent: 'space-between', paddingBottom: 18
    },
    modeView: {
        backgroundColor: COLORS.white, borderRadius: 100, paddingVertical: 3, paddingHorizontal: 10
    },
    modetext: {
        color: COLORS.black,
        fontSize: 13,
        fontFamily: fonts.PoppinsMedium,
    },
    nameContainer: {
        marginVertical: 13
    },
    name: {
        color: COLORS.white,
        fontSize: 14,
        paddingBottom: 4,
        fontFamily: fonts.PoppinsBold,
    },
    accountname: {
        color: COLORS.white,
        fontSize: 13,
        fontFamily: fonts.PoppinsRegular,
    }
})