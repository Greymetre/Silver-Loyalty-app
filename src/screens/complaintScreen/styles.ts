import { Dimensions, StyleSheet } from "react-native";
import { COLORS, ms } from "../../style";
import { fonts } from "../../utils/misc";
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.darkBlue
    },
    mainContainer: {
        marginBottom: 80, marginHorizontal: 20
    },
    pointContainer: {
        backgroundColor: COLORS.white, paddingVertical: 5,
        borderRadius: 4, marginTop: -25, paddingHorizontal: ms(0),
    },
    inputView: {
        flex: 1,
    },
    view: {
        paddingVertical: 7,
        flexDirection: 'row', justifyContent: 'space-between'
    },
    inputBox: {
        height: 61,
        borderRadius: 4,
        paddingHorizontal: ms(0),
        backgroundColor: COLORS.offwhite,
        marginTop: ms(0),
    },
    inputBox2: {
        borderRadius: 4,
        paddingHorizontal: ms(0),
        backgroundColor: COLORS.offwhite,
        marginTop: ms(0),
    },
    textGuide: {
        fontSize: 12,
        paddingTop: 8,
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsBold,
    },
    item: {
        padding: 17,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    selectedTextStyle: {
        fontFamily: fonts.PoppinsMedium,
        fontSize: 14,
    },
    innerBox: {
        marginTop: -8,
        paddingHorizontal: -0.2,
        height: 45,
        color: '#0D3E51',
        fontFamily: fonts.PoppinsRegular,
        fontSize: 14,
        // opacity:0.7
    },
    attactmentView: {
        borderBottomWidth: 1, borderBottomColor: COLORS.darkgreen,
        marginHorizontal: ms(0), width: '70%', marginBottom: 15, marginTop: -38
    },
    attactText: {
        fontSize: 17, color: '#15417E',
        fontFamily: fonts.PoppinsMedium,
    },
    attactText2: {
        marginTop: 6,
        color: '#0D3E51',
        fontFamily: fonts.PoppinsMedium,
        fontSize: 16,
    },
    errorText: {
        marginTop: 5,
        fontSize: 10,
        color: COLORS.fadeRrrorRed,
        fontFamily: fonts.InterMedium
    },
    errorTextInput: {
        borderWidth: 2,
        borderColor: COLORS.fadeRrrorRed,
        borderRadius: 4,
    },
    modalText2: {
        color: COLORS.black,
        fontSize: 18,
        fontFamily: fonts.InterMedium,
        marginBottom: 15,
        textAlign: 'center',
      },
      modalText: {
        color: COLORS.black,
        fontSize: 18,
        fontFamily: fonts.PoppinsMedium,
        marginBottom: 15,
        textAlign: 'center',
      },
      centeredView: {
        flex: 1,
        justifyContent: 'center',
        // alignItems: 'center',
        // marginTop: 22,
        backgroundColor: 'rgba(0,0,0,0.5)',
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
      buttonContainer: {
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 50,
        alignSelf: 'center',
        // marginVertical:ms(1)
      },
      text: {
        color: COLORS.white,
        fontSize: 16,
        paddingHorizontal:ms(0),
        fontFamily: fonts.InterBold
      },
      modelTouch: {
        alignSelf: 'flex-end',
        top: -15, right: -10,
        position: 'absolute',
        borderRadius: 50,
      },
      phone:{
        width:18,
        height:18
    },
    imageContainer:{
        height:41,
        // width:41,
        paddingHorizontal:10,
        backgroundColor:COLORS.lightGreen,
        borderRadius:50,
        alignItems:'center',
        justifyContent:'center',
        marginHorizontal:5,
        flexDirection:'row',
        marginVertical:20
    }
})
