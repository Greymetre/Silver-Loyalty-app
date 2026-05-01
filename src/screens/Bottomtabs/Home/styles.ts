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
  mainview: {
    flex: 1, paddingTop:
      Platform.OS == 'ios' ? ms(6) : 0,
    backgroundColor: COLORS.darkBlue
  },
  scrollContainer: {
    flexGrow: 1, backgroundColor:
      COLORS.darkBlue,
  },
  moneyBag: {
    height: 30, width: 30
  },
  discount: {
    height: 29, width: 29
  },
  contain: {
    paddingBottom: 80, backgroundColor: COLORS.offwhite
  },
  pointContainer: {
    backgroundColor: COLORS.white,
    marginHorizontal: ms(2), borderRadius: 4, marginTop: -30
  },
  borderView: {
    borderBottomWidth: 1, borderBottomColor: COLORS.offwhite, marginHorizontal: 10
  },
  activePointContainer: {
    flexDirection: 'row', marginHorizontal: ms(0), width: '100%'

  },
  view: {
    flexDirection: 'row', marginVertical: 15,
  },
  moneyBagContainer: {
    paddingVertical: 7,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4
  },
  activetext: {
    color: COLORS.darkgreen,
    fontSize: 14,
    fontFamily: fonts.PoppinsRegular,
    paddingHorizontal: ms(0),
    width: '55%',
    alignSelf: 'center',
  },
  point: {
    color: COLORS.extraskyBlue,
    fontSize: 30,
    fontFamily: fonts.PoppinsBold,
    alignSelf: 'center',
    textAlign: 'center',
    width: '28%',
  },
  viewDetails: {
    marginHorizontal: ms(1),
    marginVertical: 10,
    flexDirection: 'row',
    alignItems: 'center'
  },
  viewDetailsText: {
    color: '#195BB6',
    fontSize: 14,
    fontFamily: fonts.PoppinsMedium,
  },
  modalText2: {
    color: COLORS.black,
    fontSize: 18,
    fontFamily: fonts.InterRegular,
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
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
    alignSelf: 'center',
    // marginVertical:ms(1)
  },
  text: {
    color: COLORS.white,
    fontSize: 16,
    textAlign: 'center',
    fontFamily: fonts.InterBold
  },
  slider: {
    marginVertical: 30,
    marginHorizontal: 10,
  },
  privacy: {
    marginTop: 10
  },
  footer: {
    height: 80
  },
  modelTouch: {
    alignSelf: 'flex-end',
    top: -15, right: -10,
    position: 'absolute',
    borderRadius: 50,
  },
  alertImage:{
    height: 200,
    width: 200,
  }
})
