import { Dimensions, Platform, StyleSheet } from "react-native";
import { COLORS, ms } from "../../../style";
import { fonts } from "../../../utils/misc";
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
    linearContainer: {
        height: 230
    },
    scrollContainer:{
        flexGrow: 1, 
        backgroundColor: COLORS.offwhite 
    },
    mainContainer: {
        marginVertical: ms(5),
        marginHorizontal: ms(2),
        marginBottom:ms(8)
    },
    scanContainer:{
        backgroundColor:COLORS.white,
        borderRadius:20,
        paddingVertical:ms(1),
        alignItems:'center',
    },
    scanText:{
        color: COLORS.darkgreen,
        fontSize: 24,
        fontFamily: fonts.PoppinsBold
    },
    cameraCode:{
        color: COLORS.lightBlack,
        fontSize: 13,
        textAlign:'center',
        width:'70%',
        fontFamily: fonts.PoppinsRegular
    },
    img1:{
        height:263,
        width:270,
        marginTop:20
    },
    linearGradient: {
        height: 56,
        width: windowWidth/1.15,
        borderRadius: 28,
        marginVertical:ms(2)
    },
    innerContainer: {
        borderRadius: 28,
        flex: 1,
        margin: 2.5,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
    },
    buttonText: {
        color: COLORS.bluish,
        fontSize: 16,
        fontFamily: fonts.PoppinsBold,
        textAlign: 'center',
        backgroundColor: 'transparent',
    },
    damageContainer:{
        height: 56,
        width: windowWidth/1.15,
        borderRadius: 28,
        justifyContent:'center',
        backgroundColor: COLORS.white,
    },
    modalView:{
        backgroundColor: 'rgba(0,0,0,0.9)', flex: 1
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
        textAlign:'center'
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
    privacy:{
        marginTop: 10
    }

})