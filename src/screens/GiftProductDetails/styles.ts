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
    scrollContainer:{
        flexGrow: 1,
        backgroundColor: COLORS.offwhite
    },
    mainContainer: {
        marginVertical: ms(3),
        marginHorizontal: ms(0),
        marginBottom: ms(8)
    },
    productImageCOntainer: {
        backgroundColor: COLORS.white,
        paddingVertical: ms(4),
        alignItems: 'center',
        borderRadius: 12
    },
    productImage: {
        height: 181,
        width: 285
    },
    productView: {
        marginVertical: ms(1),
        flexDirection: 'row',
        width: '100%'
    },
    widthView:{
        width: '70%'
    },
    productName: {
        color: COLORS.productBlue,
        fontSize: 20,
        fontFamily: fonts.PoppinsBold,
    },
    brandName: {
        color: COLORS.productBlue,
        fontSize: 13,
        // marginTop:5,
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7
    },
    pointText: {
        color: COLORS.bluish,
        fontSize: 24,
        // marginTop:5,
        fontFamily: fonts.PoppinsBold,
    },
    productDataView:{
        marginVertical: 20, 
        flexDirection: 'row'
    },
    pointContainer:{
        width: '30%', 
        alignItems: 'center', 
        justifyContent: 'center'
    },
    productDescription: {
        color: COLORS.productBlue,
        fontSize: 16,
        // marginTop:5,
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7
    },
    mainView: {
        backgroundColor: COLORS.white,
        marginVertical: 8,
        borderRadius: 4,
        paddingHorizontal: 15,
        paddingVertical: 5,
        width: 200,
        marginHorizontal: 5

    },
    imageContainer: {
        backgroundColor: COLORS.lightpurple,
        height: 100,
        width: 151,
        justifyContent: 'center',
        alignItems: 'center'
    },
    productViews:{
        width: '100%', paddingHorizontal: 2, paddingTop: 8
    },
    giftContainer: {
        flexDirection: 'row', width: '100%', marginVertical: ms(0)
    },
    image: {
        height: 87,
        width: 94
    },
    titleText: {
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsBold,
        fontSize: 16,
        // width:'50%'
    },
    brandText: {
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsRegular,
        fontSize: 13,
        opacity: 0.7,
    },
    point: {
        color: COLORS.green,
        fontFamily: fonts.PoppinsMedium,
        fontSize: 13,
        marginBottom: 8
    },
    buttonContainer: {
        paddingVertical: 2,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 50,
        width:ms(9.5)
    },
    redeemView: {
        marginBottom: 8,
        marginTop: 5
    },
    text: {
        color: COLORS.white,
        fontSize: 16,
        fontFamily: fonts.InterBold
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
    redeemContainer:{
        flex: 1, alignItems: 'flex-end',
        marginVertical:ms(1)
    },
    modalText: {
        color: COLORS.blue,
        fontSize: 24,
        fontFamily: fonts.PoppinsBold,
    },
    imageContainer1: {
        backgroundColor: COLORS.lightpurple,
        height: 55,
        width: 55,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 50
    },
    image1: {
        height: 47,
        width: 47,
        borderRadius: 50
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
    cancelContainer:{
        alignSelf: 'flex-end', 
        top: -15, 
        right: -10, 
        position: 'absolute', 
        borderRadius: 50
    },
    buttonContainerAlert: {
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 50,
        alignSelf: 'center',
        // marginVertical:ms(1)
      },
      modalText2Alert:{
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