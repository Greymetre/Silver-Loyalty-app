import { Dimensions, StyleSheet } from "react-native";
import { COLORS, ms } from "../../style";
import { fonts } from "../../utils/misc";
const windowWidth = Dimensions.get('window').width;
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
    mainContainer: {
        marginTop: ms(2),
        // marginHorizontal: ms(0)
    },
    pointContainer: {
        backgroundColor: COLORS.white, paddingVertical: ms(2),
        borderRadius: 20, marginBottom: 20, marginHorizontal: ms(0)
    },
    borderView: {
        borderBottomWidth: 1, borderBottomColor: COLORS.offwhite,marginVertical:ms(0)
    },
    inputBox: {
        height: 44,
        borderRadius: 4,
        paddingHorizontal: 8,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        marginTop: 10
    },
    innerBox: {
        height: 45,
        color: COLORS.lightGreen,
        fontFamily: fonts.InterMedium,
        fontSize: 14,
    },
    textContainer: {
        marginTop: 10,
    },
    titleText: {
        color: COLORS.blue,
        fontFamily: fonts.PoppinsBold,
        fontSize: 20,
    },
    attactmentText: {
        color: COLORS.black,
        fontFamily: fonts.PoppinsBold,
        fontSize: 16,
        paddingVertical: 5
    },
    text: {
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsRegular,
        fontSize: 14,
        opacity: 0.7
    },
    verifiedText: {
        color: COLORS.lightBlue,
        fontFamily: fonts.PoppinsBold,
        fontSize: 14,
    },
    dragContainer: {
        borderWidth: 1,
        borderColor: '#D5D8E2',
        borderStyle: 'dashed',
        alignItems: 'center',
        paddingVertical: 37,
        marginVertical: 20,
        borderRadius: 4,
        width: '48%'
    },
    dragText: {
        color: COLORS.offblack,
        fontFamily: fonts.InterMedium,
        fontSize: 14,
    },
    chooseText: {
        color: COLORS.lightBlue,
        fontFamily: fonts.PoppinsBold,
        fontSize: 14,
    },
    errorText: {
        marginTop: 5,
        fontSize: 10,
        color: COLORS.fadeRrrorRed,
        fontFamily: fonts.InterMedium
    },
    errorText2: {
        marginTop: 10,
        fontSize: 10,
        color: COLORS.fadeRrrorRed,
        fontFamily: fonts.InterMedium
    },
    view: {
        flexDirection: 'row', alignItems: 'center', marginVertical: 5
    },
    imageView: {
        height: 180,
        width: windowWidth / 1.1,
        alignItems: 'center',
        alignSelf: 'center',
        borderRadius: 50
    },
    imageView2: {
        height: 147, borderRadius: 4,
        width: '100%'
    },
    imageText: {
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsMedium,
        fontSize: 14,
        opacity: 0.7
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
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
})
