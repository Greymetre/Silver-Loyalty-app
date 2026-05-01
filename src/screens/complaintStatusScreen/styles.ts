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
        // paddingTop: Platform.OS == 'ios'? ms(4): 0,
    },
    mainContainer: {
        marginVertical: ms(3),
        marginHorizontal: ms(1),
        marginBottom: ms(8)
    },
    SearchBox: {
        backgroundColor: COLORS.white,
        borderRadius: 4,
        paddingHorizontal: 10,
        marginBottom: ms(1),
        flexDirection: 'row',
        // justifyContent: 'center',
        alignItems: 'center',
        marginTop: 5,
        // paddingVertical: 2,
    },
    inputBox: {
        // flex: 1,
        alignItems: 'flex-start',
        paddingHorizontal: 5,
        paddingTop: 6,
        width: '85%',
    },
    input: {
        width: '100%',
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7,
        fontSize: 14,
        height: 40,
    },
    filterContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 4,
        alignItems: 'center',
        paddingVertical: 8,
        marginBottom: 8,
        justifyContent: 'space-between',
        flexDirection: 'row',
        paddingHorizontal: 15
    },
    filterText: {
        color: COLORS.lightGreen,
        fontSize: 18,
        paddingHorizontal: 10,
        textAlign: 'center',
        paddingTop: 3,
        fontFamily: fonts.PoppinsBold
    },
    daterangeText: {
        fontSize: 14,
        color: COLORS.lightGreen,
        marginTop: 5,
        fontFamily: fonts.PoppinsBold
    },
    filterTouchView: {
        backgroundColor: COLORS.white,
        borderRadius: 4,
        paddingVertical: 8,
        paddingHorizontal: 15, marginBottom: 10
    },
    monthContainer: {
        marginVertical: 3
    },
    monthText: {
        color: COLORS.lightGreen,
        fontSize: 14,
        fontFamily: fonts.PoppinsBold,
    },
    allfilterView: {
        flexDirection: 'row',
        width: '100%',
        flexWrap: 'wrap'
    },
    filterSelectView: {
        paddingHorizontal: 16,
        marginTop: 10,
        borderRadius: 24,
        paddingVertical: 8,
        marginRight: 8
    },
    filterSelect: {
        fontSize: 14,
        // color: COLORS.lightGreen,
        // marginTop:3,
        fontFamily: fonts.PoppinsRegular,
        // opacity: 0.7

    },
    dateContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderRadius: 4,
        height: ms(6),
        marginVertical: 6,
        backgroundColor: COLORS.offgrey,
        alignItems: 'center'
    },
    dateText2: {
        color: COLORS.lightGreen,
        fontSize: 16,
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7,
        marginTop: 10
    },
    placholderdateText: {
        color: COLORS.lightGreen,
        fontSize: 16,
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7,
        paddingHorizontal: 10,
    },
    submitButton: {
        height: 29,
        width: 87,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 14,
        marginVertical: ms(1)
    },
    text: {
        color: COLORS.white,
        fontSize: 16,
        fontFamily: fonts.InterBold
    },
    noRecordFound: {
        borderRadius: 8, backgroundColor: COLORS.white, height: 150,
        flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    },
    noRecordText: {
        textAlign: 'center', color: COLORS.darkgreen,
        fontSize: 16,
        fontFamily: fonts.PoppinsBold,
    },
    loaderContainer: {
        marginVertical: 20,
        marginHorizontal: 20
    },
    loaderView: {
        height: 175,
        borderRadius: 10,
        justifyContent: 'space-between',
        width: '100%',
        flexDirection: 'row'
    },
    view1: {
        height: 250,
        borderRadius: 20,
        overflow: "hidden",
        marginVertical: 10
    },
    loaderDataView: {
        width: '100%',
        height: 96,
        borderRadius: 20,
        overflow: "hidden",
        marginVertical: 10
    },
    mainView: {
        backgroundColor: COLORS.white,
        width: windowWidth / 1.13,
        marginVertical: 8,
        borderRadius: 4,
    },
    serailContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderBottomWidth: 1, borderBottomColor: COLORS.offwhite, paddingHorizontal: ms(0), paddingVertical: 12
    },
    serialType: {
        color: COLORS.bluish,
        fontSize: 14,
        fontFamily: fonts.PoppinsBold
    },
    serial: {
        color: COLORS.productBlue,
        fontSize: 13,
        opacity: 0.7,
        fontFamily: fonts.PoppinsBold
    },
    statusView: {
        // paddingVertical: 2,
        paddingHorizontal: ms(-1.5),
        borderRadius: 50,
        height:35,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf:'center'
    },
    status: {
        color: COLORS.white,
        fontSize: 13,
        fontFamily: fonts.PoppinsMedium
    },
    nameContainer: {
        flexDirection: 'row',
        alignItems: 'center', 

    },
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap:'wrap',
        paddingHorizontal: ms(0), paddingTop: ms(0)
    },
    icon: {
        height: 28,
        width: 28,
        borderRadius: 100,
        backgroundColor: COLORS.grey001,
        justifyContent: 'center',
        alignItems: 'center'
    },
    nametext: {
        color: COLORS.productName,
        fontSize: 13,
        fontFamily: fonts.PoppinsRegular
    },
    mainText: {
        color: COLORS.black,
        fontSize: 13,
        fontFamily: fonts.PoppinsMedium
    },
    right: {
        paddingHorizontal: 8,
    },
    secondContainer: {
        marginTop: 15,
        flexDirection: 'row',
        width: '100%',
        justifyContent:'space-between'
    },
    getDetailsButton: {
        height: 31,
        width: 129,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 14,
        marginVertical: ms(1)
    },
    getText:{
        color: COLORS.white,
        fontSize: 13,
        fontFamily: fonts.PoppinsBold   
    },
    action:{
        borderTopLeftRadius: 32, 
        borderTopRightRadius: 32,
        marginBottom: ms(0), 
        backgroundColor: COLORS.offwhite
    },
    actionView: {
        justifyContent: 'center',
        padding: 20
    },
    modalText: {
        color: COLORS.blue,
        fontSize: 24,
        fontFamily: fonts.PoppinsBold,
    },
    titleText: {
        color: COLORS.darkgreen,
        fontSize: 16,
        fontFamily: fonts.PoppinsBold,
    },
    okButton: {
        height: 50,
        width: 80,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 14,
    },
    okContainer: {
        flex: 1, alignItems: 'flex-end',
        // marginVertical:ms(1)
    },


})