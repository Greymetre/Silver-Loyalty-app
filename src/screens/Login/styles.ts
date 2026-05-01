import { Dimensions, Platform, StyleSheet } from "react-native";
import { COLORS, ms } from "../../style";
import { fonts } from "../../utils/misc";
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.offwhite,
    },
    safeContainer: {
        flex: 1,
        backgroundColor: COLORS.white
    },
    otpTextContainer: { flex: 1, alignItems: 'center', },
    loginSafeContain: {
        flex: 1,
        backgroundColor: COLORS.offwhite

    },
    outerloginSafeContain: {
        flex: 1,
        backgroundColor: COLORS.darkBlue
    },
    scrollContainer: {
        flexGrow: 1,
        backgroundColor: COLORS.offwhite
    },
    linearContainer: {
        height: 230
    },
    mainContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: ms(0),
        paddingVertical: ms(2)
    },
    siginContainer: {
        backgroundColor: COLORS.lightwhite,
        alignItems: 'center',
        flexDirection: 'row',
        borderRadius: 22,
        paddingVertical: 3,
        paddingHorizontal: 5
    },
    userContainer: {
        backgroundColor: COLORS.darkgreen,
        width: 30,
        height: 30,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center'
    },
    signinText: {
        marginHorizontal: 8,
        paddingRight: 5,
        color: COLORS.semiDark,
        fontSize: 13,
        fontFamily: fonts.InterMedium
    },
    sliderContainer: {
        top: 90
    },
    slider: {
        marginHorizontal: 10,
        marginTop: -120
    },
    textview: {
        alignItems: 'center',
        gap: 5
    },
    welcomeView: {
        flex: 1,
        marginTop: 35,
        marginHorizontal: ms(2)
    },
    welcomeText: {
        color: COLORS.darkgreen,
        fontSize: 33,
        fontFamily: fonts.PoppinsBold
    },
    loginText: {
        color: COLORS.lightGreen,
        fontSize: 14,
        fontFamily: fonts.PoppinsRegular
    },
    textinputBox: {
        marginVertical: ms(1)
    },
    verificationConatiner: {
        paddingTop: ms(8),
        alignItems: 'center',
        paddingHorizontal: ms(2),
        flex: 1,
    },
    verficationText: {
        color: COLORS.darkgreen,
        fontSize: 24,
        fontFamily: fonts.PoppinsBold
    },
    enterCodeText: {
        color: COLORS.lightGreen,
        fontSize: 15,
        fontFamily: fonts.PoppinsRegular,
        // paddingVertical: 8
    },
    footer:{
        marginTop: ms(7)
    },
    innerBox: {
        color: COLORS.grey,
        fontFamily: fonts.PoppinsBold,
        fontSize: 16,
        textAlign: "center"
    },
    otpSubHeading: {
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8
    },
    textinputContainer: {
        flexDirection: 'row',
        // width: '100%', 
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8
    },
    textView: {
        // flex: 1,
        alignItems: 'center',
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
        position: 'absolute',
        right: -65
    },
    textinputView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: ms(5),
        width: '80%',
        paddingHorizontal: ms(-2)
    },
    bottomView: { flex: 1, justifyContent: 'center', marginTop: ms(5) },
    otpTextInput: {
        height: 60,
        borderWidth: 2,
        width: 50,
        fontSize: 20,
        alignSelf: 'center',
        textAlign: 'center',
        color: COLORS.grey,
        fontFamily: fonts.PoppinsMedium,
        borderRadius: 4,
        paddingTop: 15,
        borderColor: COLORS.lightBlue
    },
    resendContainer: {
        flexDirection: 'row',
    },
    resendCode: {
        color: COLORS.lightGreen,
        fontSize: 14,
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7,
    },
    errorText: {
        marginTop: 5,
        fontSize: 10,
        color: COLORS.fadeRrrorRed,
        fontFamily: fonts.InterMedium,
        textAlign: 'right',
    },
    errorText2: {
        marginVertical: 10,
        fontSize: 10,
        color: COLORS.fadeRrrorRed,
        fontFamily: fonts.InterMedium,
        textAlign: 'right',

    },
    codeFieldRoot: {
        marginVertical: ms(5),
    },
    focusCell: {
        borderColor: COLORS.fadeRrrorRed
    },

})
