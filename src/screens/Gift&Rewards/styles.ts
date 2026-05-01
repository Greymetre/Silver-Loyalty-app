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
  linearcontainer: {
    flex: 1,
  },
  mainContainer: {
    marginVertical: ms(3),
    flex: 1,
    marginHorizontal: 15,
  },
  giftnrewardContainer: {
    flex: 1,
  },
  topView: {
    marginTop: 30,
    marginBottom:ms(3),
    alignSelf:'center'
  },
  giftContainer:{
    position: 'absolute',top:20,left:windowWidth/3.7

  },
  gift:{
    color: COLORS.white,
    fontSize: 22,
    fontFamily: fonts.PoppinsBold,
  },
  rewards:{
    color: COLORS.green,
    fontSize: 22,
    fontFamily: fonts.PoppinsBold,
  },
  right: {
    left: 15,
  },
  giftbuttonContainer:{
    height: 60,
    borderRadius: 10,
    marginHorizontal:ms(2),
    marginBottom:10,
    alignItems:'center',
    flexDirection:'row',
    justifyContent:'space-between',
    paddingHorizontal:ms(1)
  },
  buttonContainer: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
    alignSelf: 'center',
    // marginVertical:ms(1)
  },
  view: {
    flexDirection: 'row', alignItems: 'center'
  },
  text: {
    color: COLORS.white,
    fontSize: 16,
    paddingHorizontal:ms(0),
    fontFamily: fonts.InterBold
  },
  icon:{
    backgroundColor:COLORS.white,
    height:28,
    width:28,
    borderRadius:50,
    justifyContent:'center',
    alignItems:'center'
  },
  modalText2: {
    color: COLORS.black,
    fontSize: 18,
    fontFamily: fonts.InterRegular,
    marginBottom: 15,
    textAlign: 'center',
  },
  modelTouch: {
    alignSelf: 'flex-end',
    top: -15, right: -10,
    position: 'absolute',
    borderRadius: 50,
  },
  alert:{
    color: COLORS.fadeRrrorRed,
    fontSize: 14,
    fontFamily: fonts.PoppinsBold,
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


})