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
    scrollContainer: {
        flex: 1,
    },
    mainContainer: {
        marginVertical: ms(2),
        marginHorizontal: ms(2),
    },
    image: {
        height: 180,
        width: windowWidth / 1.12,
        alignItems: 'center',
        alignSelf: 'center',
        paddingHorizontal: 30,
        borderRadius: 20
    },
    editContainer2: {
        backgroundColor: 'white',
        borderRadius: 100,
        width: 38,
        height: 38,
        position: 'absolute',
        bottom: -5, right: 0
    },
    errorText2: {
        marginVertical: 10,
        fontSize: 10,
        color: COLORS.fadeRrrorRed,
        fontFamily: fonts.InterMedium
    },
    editImage2:{
        height: 23, 
        width: 23, 
        alignSelf: 'center', 
        top: 5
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
        width: 37,
        height: 37,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center'
    },
    signinText: {
        marginHorizontal: 8,
        paddingRight: 5,
        color: COLORS.semiDark,
        fontSize: 14,
        fontFamily: fonts.InterMedium
    },
    shopnameText: {
        color: COLORS.darkgreen,
        fontSize: 24,
        fontFamily: fonts.PoppinsBold
    },
    errorText: {
        marginTop: 5,
        fontSize: 10,
        color: COLORS.fadeRrrorRed,
        fontFamily: fonts.InterMedium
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
    profileImage: {
        height: 44,
        width: 44,
        borderRadius: 50
    },
    editContainer: {
        backgroundColor: 'white',
        borderRadius: 100,
        width: 18,
        height: 18,
        position: 'absolute',
        bottom: 0,
        right: 0
    },
    editImage: {
        height: 10,
        width: 10,
        alignSelf: 'center',
        top: 4
    },
    item: {
        padding: 17,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'red'
    },
    selectedTextStyle: {
        fontFamily: fonts.PoppinsMedium,
        fontSize: 14,
    },
    dropdown: {
        marginTop: -10,
        height: 45,
        paddingHorizontal: ms(0),
    },
    placeholderStyle: {
        color: 'grey',
        fontFamily: fonts.PoppinsMedium,
        fontSize: 16,
    },
    // selectedTextStyle: {
    //     color: '#0D3E51',
    //     fontFamily: fonts.PoppinsMedium,
    //     fontSize: 14,
    // },
    selectedTextStyle2: {
        color: COLORS.lightGreen,
        opacity: 0.7,
        fontFamily: fonts.PoppinsMedium,
        fontSize: 12,
    },
    iconStyle: {
        width: 25,
        height: 25,
    },
    inputSearchStyle: {
        height: 40,
        color: '#0D3E51',
        fontFamily: fonts.PoppinsMedium,
        fontSize: 12,
    },
    inputView: {
        flex: 1,
    },
    inputBox: {
        // height: 60,
        borderRadius: 4,
        backgroundColor: COLORS.white,
        marginTop: ms(0),
    },
    textGuide: {
        fontSize: 12,
        paddingTop: 8,
        color: COLORS.lightGreen,
        paddingHorizontal: ms(0),
        fontFamily: fonts.PoppinsRegular, opacity: 0.7,
    },
    selectedStyle: {
        flexDirection: 'row',
        // alignItems: 'center',
        backgroundColor: '#f2f2f2',
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 16,
        margin: 4,
    },
    textSelectedStyle: {
        marginRight: 8,
        color: COLORS.lightGreen,
        fontSize: 14,
        fontFamily: 'Roboto-Bold',
    },
    permissionContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'

    },

    centerBox1: {
        width: '90%',
        // height: "25%",
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 5,
    },
    permissionTextDesc: {
        fontSize: 16,
        color: '#000',
        fontFamily: fonts.PoppinsMedium,
        marginHorizontal: 10,
        marginVertical: -10,
        textAlign: 'center'
    },
    permissionHeading: {
        fontSize: 18,
        color: '#000',
        textAlign: 'center',
        fontFamily: fonts.PoppinsBold,
        marginVertical: 10
    },
    actionText: {
        fontSize: 19,
        color: '#014776',
        textAlign: 'center',
        fontFamily: fonts.PoppinsBold,
        marginVertical: 10
    },
    actionBox: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginHorizontal: 30
    },
    footer:{
        marginVertical: 30
    },
    camera:{
        flexDirection: 'row', marginVertical: 10
    },
    modal:{
        backgroundColor: 'rgba(0,0,0,0.9)', 
        flex: 1,
    }
})
