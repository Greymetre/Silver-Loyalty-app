import { Dimensions, StyleSheet } from "react-native";
import { COLORS, ms } from "../../../style";
import { fonts } from "../../../utils/misc";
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
        backgroundColor: COLORS.white, 
        paddingVertical: ms(1),
        borderRadius: 4, 
        marginTop: -30, 
        paddingHorizontal: ms(0),
    },
    monthContainer: {
        flexDirection: 'row', justifyContent: 'space-between', width: '100%'
    },
    monthText: {
        color: COLORS.lightGreen,
        fontSize: 14,
        fontFamily: fonts.PoppinsBold,
    },
    dateContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        borderRadius: 4,
        paddingVertical: 10,
        marginVertical: 6,
        backgroundColor: '#F8F7FC',
        alignItems: 'center'
    },
    currentContainer: {
        borderRadius: 4,
        backgroundColor: '#F8F7FC',
        marginVertical: ms(0),
        paddingVertical: 5,
    },
    filterContainer: {
        paddingHorizontal: 10,
        borderRadius: 4,
        paddingVertical: 17,
        // marginVertical:6,
        backgroundColor: '#F8F7FC',
        alignItems: 'center'
    },
    dateText: {
        color: COLORS.lightGreen,
        fontSize: 12,
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7
    },
    totalContainer: {
        flexWrap: 'wrap',
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 5
    },
    pointContaine: {
        height: windowHeight / 8,
        width: windowWidth / 3.8,
        marginVertical: 5,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    points: {
        color: COLORS.white,
        fontSize: 20,
        fontFamily: fonts.PoppinsBold,
    },
    title: {
        color: COLORS.white,
        fontSize: 12,
        fontFamily: fonts.PoppinsMedium,
    },
    datetitle: {
        color: COLORS.lightGreen,
        fontSize: 12,
        fontFamily: fonts.PoppinsRegular,
        opacity: 0.7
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
    dropdown: {
        height: 45,
        paddingHorizontal: ms(0),
    },
    placeholderStyle: {
        color: 'grey',
        fontFamily: fonts.PoppinsMedium,
        fontSize: 16,
    },
    selectedTextStyle: {
        color: '#0D3E51',
        fontFamily: fonts.PoppinsMedium,
        fontSize: 14,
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
    item: {
        padding: 17,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    selectedTextStyles: {
        fontFamily: fonts.PoppinsMedium,
        fontSize: 14,
    },
    linecontainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 5,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: 'black',
    },
    text: {
        paddingHorizontal: 10,
        fontSize: 16,
        fontFamily: fonts.PoppinsBold,
        color: COLORS.grey
    },
})
