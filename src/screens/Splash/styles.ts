import { Dimensions, Platform, StyleSheet } from "react-native";
import { ms } from "../../style";
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
export const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    mainContainer: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        marginTop: Platform.OS == "ios" ? ms(4) : ms(1),
    },
    bgImg: {
        height: '100%',
        width: "100%",
    },
    img1: {
        width: windowWidth/3.34,
        height: windowHeight/30,
    },
    img2: {
        width: windowWidth/4.75,
        height: windowHeight/9,
    },
    img3: {
        width: windowWidth/3.54,
        height: windowHeight/20,
    },
    imageContainer: {
        alignItems: 'center',
        marginTop:ms(4),
        flex:1
    },
    saarthiimg: {
        width: 214,
        height: 71,
    },
    imgBackground: {
        // width: 354,
        width:windowWidth/1,
        // height: 554,
        height: windowHeight/1.5,
    },
    backgroundContainer:{
        justifyContent:'flex-end',alignItems:'center',marginBottom:ms(0)
    }
})
