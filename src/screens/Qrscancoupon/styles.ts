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
    welcomeText: {
        color: COLORS.white,
        fontSize: 14,
        fontFamily: fonts.PoppinsRegular
    },
    scanText: {
        color: COLORS.white,
        fontSize: 16,
        fontFamily: fonts.PoppinsMedium
    },
    errortext: {
        color: COLORS.extraFadeRrrorRed,
        fontSize: 12,
        marginTop: 5,
        textAlign: 'right',
        fontFamily: fonts.PoppinsBold
    },
    successtext: {
        color: COLORS.offgreen,
        fontSize: 12,
        marginTop: 5,
        textAlign: 'right',
        fontFamily: fonts.PoppinsBold
    },
    scanButton: {
        fontSize: 18,
        color: COLORS.blue,
        padding: 10,
        textAlign: 'center',
        fontFamily: fonts.PoppinsBold,
    },
    img1: {
        height: 25,
        width: 25,
    },
    view: {
        backgroundColor: 'rgba(11,40,80,0.9)',
        flex: 1
    },
    qrcodeContainer: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        top: ms(10),
    },
    qrData: {
        marginVertical: 20,
        width: '100%',
        flex: 1,
        paddingHorizontal: 20,
        paddingBottom: 50
    },
    scanContainer: {
        borderWidth: 1,
        borderColor: '#25BAD0',
        borderRadius: 4,
        paddingVertical: 14,
        marginTop: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center', paddingHorizontal: 20,
    },
    loaderView: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        top: ms(14),
    },
    subtractImage: {
        height: ms(15.5),
        width: ms(15.5),
        position: 'absolute',
        top: ms(9.2), alignSelf: 'center'
    },
    footer:{
        marginTop: 20
    }
})