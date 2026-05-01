import { Dimensions, StyleSheet } from "react-native";
import { COLORS, ms } from "../../style";
import { fonts } from "../../utils/misc";
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.offwhite
    },
    outerContainer: {
        flex: 1,
        backgroundColor: COLORS.white
    },
    scrollContainer:{
        flex: 1, 
        backgroundColor: COLORS.offwhite
    },
    mainContainer: {
        marginTop: ms(2),
        marginHorizontal: ms(0)
    },
    pointContainer: {
        backgroundColor: COLORS.white, paddingVertical: ms(2),
        borderRadius: 20, paddingHorizontal: ms(1),marginBottom:20
    },
    inputBox: {
        height: 44,
        borderRadius: 4,
        paddingHorizontal: 8,
        backgroundColor: COLORS.white,
        borderWidth: 1,
        marginTop:10
    },
    innerBox: {
        height: 45,
        color: COLORS.lightGreen,
        fontFamily: fonts.InterMedium,
        fontSize: 14,
    },
    ImageViews:{
        flexDirection: 'row', 
        justifyContent: 'space-between'
    },
    image:{
        marginTop: 20
    },
    textContainer: {
        flexDirection: 'row',
        marginTop: ms(0),
        justifyContent: 'space-between',
    },
    titleText: {
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsBold,
        fontSize: 16,
    },
    text: {
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsRegular,
        fontSize: 14,
        opacity: 0.7
    },
    verifiedText: {
        fontFamily: fonts.PoppinsBold,
        fontSize: 14,
    },
    dragContainer: {
        borderWidth: 1,
        borderColor: '#D5D8E2',
        borderStyle: 'dashed',
        alignItems: 'center',
        paddingVertical: 30,
        marginVertical: 20,
        borderRadius: 12,
    },
    dragContainer2: {
        borderWidth: 1,
        borderColor: '#D5D8E2',
        borderStyle: 'dashed',
        alignItems: 'center',
        paddingVertical: 20,
        marginVertical: 20,
        width: '48%',
        borderRadius: 12,
    },
    dragText:{
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsBold,
        fontSize: 14,
        textAlign:'center'
    },
    chooseText:{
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
        marginVertical: 10,
        fontSize: 10,
        color: COLORS.fadeRrrorRed,
        fontFamily: fonts.InterMedium
    },
    view:{
        flexDirection:'row',alignItems:'center',marginVertical:5
    },
    imageView:{
        height:160,borderRadius:10,width:'100%'
    },
    imageView2:{
        height:140,borderRadius:20,
        width: '49%' 
    },
    imageText:{
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsMedium,
        fontSize: 14, 
        opacity:0.7,
        textAlign:'center'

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
    footer:{
        marginTop: 30
    },
    camera:{
        flexDirection: 'row', marginVertical: 10
    },
})
