import { Dimensions, Platform, StyleSheet } from "react-native";
import { COLORS, ms } from "../../../style";
import { fonts } from "../../../utils/misc";
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.darkBlue
    },
    productContainer: {
        backgroundColor: COLORS.darkBlue
    },
    productScrollContainer: {
        flexGrow: 1,
         backgroundColor:COLORS.darkBlue,
        //   paddingTop: Platform.OS == 'ios' ? 35 : 0
    },
    bgCOntainer:{
        backgroundColor: COLORS.offwhite
    },
    scrollContainer: {
        flexGrow: 1,
        backgroundColor: COLORS.offwhite
    },
    mainContainer: {
        marginBottom: 80, marginHorizontal: 20, flex: 1
    },
    pointContainer: {
        backgroundColor: COLORS.white,
        paddingVertical: 10,
        borderRadius: 30, marginTop: -30,
    },
    cameraview: {
        marginBottom: 20,
        alignItems: 'center'
    },
    img1: {
        height: 263,
        width: 270,
        marginTop: 20,
        borderRadius: 27,
        alignSelf: 'center'
    },
    damageContainer: {
        height: 56,
        width: windowWidth / 1.3,
        borderRadius: 28,
        justifyContent: 'center',
        alignSelf: 'center',
        marginBottom: 20,
        backgroundColor: COLORS.offwhite,
    },
    buttonText: {
        color: COLORS.bluish,
        fontSize: 14,
        fontFamily: fonts.PoppinsBold,
        textAlign: 'center',
    },
    textinputContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 4, marginTop: -30,
    },
    textGuide: {
        fontSize: 12,
        paddingTop: 8,
        fontFamily: fonts.PoppinsBold,
    },
    errorText: {
        marginTop: 5,
        fontSize: 10,
        textAlign: 'right',
        color: COLORS.fadeRrrorRed,
        fontFamily: fonts.InterMedium
    },
    innerBox: {
        marginTop: 3,
        paddingHorizontal: -0.2,
        color: '#0D3E51',
        fontFamily: fonts.PoppinsMedium,
        fontSize: 14,
        // opacity:0.7,
        paddingBottom: -10,
        paddingTop: -15, height: 25
    },
    calendar:{
        flexDirection: 'row', 
        alignItems: 'center' 
    },
    dateView:{
        right: 10
    },
    borderView: {
        borderBottomWidth: 1, borderBottomColor: COLORS.offwhite,
        paddingVertical: 7, paddingHorizontal: ms(0),
    },
    view: {
        paddingVertical: 7, 
        paddingHorizontal: ms(0),
        flexDirection: 'row', justifyContent: 'space-between' 
    },
    attactmentView: {
        borderBottomWidth: 1, borderBottomColor: COLORS.darkgreen,flexDirection:'row',
        marginHorizontal: ms(0), width: '70%', marginBottom: 15, marginTop: -15
    },
    attactText: {
        fontSize: 17, color: '#15417E',
        fontFamily: fonts.PoppinsMedium,width: '90%',
    },
    dropdown: {
        // marginTop: -10,
        height: 30,
        marginBottom: 5
    },
    placeholderStyle: {
        color: '#d3d3d3',
        fontFamily: fonts.PoppinsMedium,
        fontSize: 14,
    },
    selectedItemTextStyle:{
        color: '#0D3E51',
        fontFamily: fonts.PoppinsMedium,
        fontSize: 14,
    },
    selectedTextStyle: {
        fontFamily: fonts.PoppinsMedium,
        fontSize: 14,
    },
    item: {
        padding: 17,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
   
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
        height: 60,
        borderRadius: 4,
        backgroundColor: COLORS.white,
        marginTop: ms(0),
    },
    textGuides: {
        fontSize: 12,
        paddingTop: 8,
        color: COLORS.lightGreen,
        paddingHorizontal: ms(0),
        fontFamily: fonts.PoppinsRegular, opacity: 0.7,
    },
    errorTextInput: {
        borderWidth: 2,
        borderColor: COLORS.fadeRrrorRed,
        borderRadius: 4,
    },
    submitView: {
        marginTop: 25
    },
    footer: {
        height: 30
    },
    productFooter:{
        marginTop: 40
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
    camera:{
        flexDirection: 'row', marginVertical: 10
    },


    centerBox1: {
        width: '90%',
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
        textAlign:'center'
    },
})
