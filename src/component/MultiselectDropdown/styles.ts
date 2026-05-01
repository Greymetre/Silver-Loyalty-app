import {StyleSheet} from 'react-native'
import { COLORS, ms } from '../../style'
import { fonts } from '../../utils/misc'
export const styles = StyleSheet.create({
  
    dropdown: {
        marginTop: -10,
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
    inputView: {
        flex: 1,
    },
    inputBox: {
        // height: 60,
        borderRadius: 4,
        backgroundColor: COLORS.white,
        marginTop: ms(0),
    },
    textGuide: {
        fontSize: 12,
        paddingTop: 8,
        color: COLORS.lightGreen,
        paddingHorizontal: ms(0),
        fontFamily: fonts.PoppinsRegular, opacity: 0.7,
    },
    selectedStyle: {
        flexDirection: 'row',
        // alignItems: 'center',
        backgroundColor: '#f2f2f2',
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 16,
        margin: 4,
    },
    textSelectedStyle: {
        marginRight: 8,
        color: COLORS.lightGreen,
        fontSize: 14,
        fontFamily: 'Roboto-Bold',
    },
  
})
