import { Dimensions, StyleSheet } from "react-native";
import { COLORS, ms } from "../../../style";
import { fonts } from "../../../utils/misc";
const windowWidth = Dimensions.get('screen').width;
const windowHeight = Dimensions.get('window').height;
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0B2850"
    },
    scrollContainer:{
        flexGrow: 1,  
        backgroundColor: COLORS.offwhite
    },
    linearContainer: {
        height: 76,
        width: '100%',
        alignItems: 'center',
        flexDirection: 'row',
    },
    cancelView: {
        width: '20%',
        alignItems: 'center'
    },
    menuView: {
        width: '60%',
        alignItems: 'center',
    },
    menuText: {
        fontSize: 20,
        color: COLORS.white,
        fontFamily: fonts.PoppinsBold,
        textAlign: 'center'
    },
    image: {
        height: 150,
        width:windowWidth/1.1,
    },
    mainContainer:{
        flex:1,
        marginVertical:ms(0),
        marginHorizontal:ms(1)
    },
    view:{
        marginTop: 10
    },
    buttonContainer:{
        marginHorizontal:5,
        marginVertical:11
    },
    buttonText:{
        fontSize: 16,
        color: COLORS.darkgreen,
        fontFamily: fonts.PoppinsMedium,
    },
    borderView:{
        borderBottomWidth: 2, 
        borderBottomColor: '#F5F3F3', 
        marginHorizontal: 10,
        marginTop:10
    },
    logout:{
        flex: 1, paddingHorizontal: ms(1),
    },
    logoutView:{
        flexDirection:'row',
        marginVertical:ms(0),
        alignItems:'center',
    },
    logoutText:{
        fontSize: 16,
        color: COLORS.darkgreen,
        fontFamily: fonts.PoppinsMedium,
        paddingLeft:10,
        top:2
    },
    bottomContainer:{
        height: 70,
        justifyContent:'center'
    },
    bottomContainer2:{
        height: 60,
        justifyContent:'center'
    },
    helpViewoverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)',
        flexDirection:'row',
        paddingHorizontal:ms(2),
        justifyContent:'space-between',
        alignItems:'center',
      },
    helpView:{
        flexDirection:'row',
        marginHorizontal:ms(2),
        justifyContent:'space-between',
        alignItems:'center',
    },
    helpdeshText:{
        fontSize: 16,
        color: COLORS.white,
        fontFamily: fonts.PoppinsMedium, 
    },
    phone:{
        width:18,
        height:18
    },
    imageContainer:{
        height:41,
        width:41,
        backgroundColor:COLORS.white,
        borderRadius:50,
        alignItems:'center',
        justifyContent:'center',
        marginHorizontal:5
    },
    modalContainer: { 
        flex: 1,
        backgroundColor: '#021420b3',
        justifyContent: 'center',
        alignItems: 'center',
        
    },
    modalDataContainer: {
        height: '35%',
        width: '88%',
        backgroundColor: '#ffffff',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    
    yesButton: {
        width: '45%',
        backgroundColor: COLORS.blue,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        paddingVertical:8
    },
    modalBtnContainer: {
        flexDirection: 'row',
        width: '100%',
        paddingHorizontal: 20,
        paddingVertical: 20,
        gap: 20
    },
    noButton: {
        width: '45%',
        borderWidth: 1,
        borderColor: COLORS.blue,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 8,
        borderRadius: 10,
    },
    modalView:{
        fontSize: 18,
        color: COLORS.black,
        textAlign:'center',
        fontFamily: fonts.PoppinsMedium,
    },
    yesText:{
        fontSize: 18,
        color: COLORS.white,
        fontFamily: fonts.PoppinsMedium,
    },
    noText:{
        fontSize: 18,
        color: COLORS.black,
        fontFamily: fonts.PoppinsMedium,
    },

    slider: {
        marginVertical: 30,
        marginHorizontal: 10,
      },
})