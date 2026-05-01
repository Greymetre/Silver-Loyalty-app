import { View, Text, StyleSheet, TouchableOpacity, Image, Platform } from 'react-native'
import React from 'react'
import { COLORS, ms } from '../../style'
import { BackIcon } from '../svgImg'
import { shadowStyle } from '../../style/typography'
import { fonts, width } from '../../utils/misc'

type Header1Props = {
  navigation: any
  rightHeaderButton?: () => void
  centerView: boolean
  title?: string
  rightView: boolean
  leftView: boolean
  leftCustomPress?: any
  backPress?: any,
  onBackPress: any;

}

const Header1 = ({ navigation, rightHeaderButton, centerView, title, rightView, leftView, onBackPress }: Header1Props) => {
  return (
    <View style={[styles.container, shadowStyle]}>
      <View style={styles.menuContainer}>
        {
          leftView && (
            <TouchableOpacity onPress={() => onBackPress()}>
              <BackIcon />
            </TouchableOpacity>
          )
        }
      </View>
      <View style={[rightView == true ? null:styles.title,{width:'70%',alignItems:'center'}]}>
        {
          centerView && (
            <Text style={[styles.titletext,{width:'70%'}]}>{title}</Text>
          )
        }
      </View>
      <View>
        {
          rightView && rightHeaderButton && (
            <>
              {rightHeaderButton()}
            </>
          )
        }
      </View>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: ms(0),
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    height: Platform.OS == 'ios' ? 60 : 65,
    // marginBottom:Platform.OS == 'ios' ? 5:0
  },
  menuContainer: {
    width: '15%',
    alignItems: 'center',
  
  },
  title: {
    alignSelf: 'center',
    alignItems: 'center',
    width: '70%',
  },
  titletext: {
    fontSize: width*0.05,
    color: COLORS.blue,
    fontFamily: fonts.PoppinsBold,
    textAlign: 'center'
  },
  rightContainer: {
    alignSelf: 'center',
    alignItems: 'center',
    width: "15%"
  },
  rightViewContainer:{
    alignSelf: 'center',
    alignItems: 'center',
    width: "15%"
  }

})
// style={rightView == true ? styles.rightViewContainer :styles.rightContainer}
export default Header1

