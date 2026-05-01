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
    mainContainer: {
            marginTop: ms(2),
            marginHorizontal: ms(2)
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
    item: {
        padding: 17,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    item1: {
        padding: 10,
        paddingHorizontal: 17,
        // alignItems: 'center',
    },
    selectedTextStyle: {
        fontFamily: fonts.PoppinsMedium,
        fontSize: 14,
    },
    footer:{
        marginVertical: 30
    },


    labelContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
      },
      label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginRight: 10,
      },
      arrow: {
        width: 25,
        height: 25,
        tintColor:'#848484'
      },
      arrowDown: {
        transform: [{ rotate: '0deg' }],
      },
      arrowUp: {
        transform: [{ rotate: '180deg' }],
      },

      centeredView: {
        flex: 1,
        justifyContent: 'center',
        // alignItems: 'center',
        // marginTop: 22,
        backgroundColor: 'rgba(0,0,0,0.5)',
        width:'100%'
      },
      modalView: {
        height:'50%',
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 17,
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

      placeholderStyle: {
        color: 'grey',
        fontFamily: fonts.PoppinsMedium,
        fontSize: 16,
    },
    selectedTextStyle1: {
        color: '#0D3E51',
        fontFamily: fonts.PoppinsMedium,
        fontSize: 14,
    },



  modalBackground:{
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 12,
    maxHeight:'60%'
  },
  modalWrapper:{
    backgroundColor: COLORS.white,
    width: '100%',
    borderRadius: 12,
    padding:12,
    paddingHorizontal: 18,
  },

  mentionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.green,
    borderRadius: 30,
    paddingVertical: 5,
    paddingHorizontal: 10,
    marginRight: 5,
    marginBottom: 5,
  },
  stateContainer: {
    gap: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    width: '100%',
    alignSelf: 'center',
    marginTop: 10,
    backgroundColor:'white',
    paddingHorizontal:'2%',
    
  },
  stateBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f2f2f2',
    borderRadius: 60,
    paddingHorizontal: '6%',
    gap: 12,
   paddingVertical:6,
  },
})
