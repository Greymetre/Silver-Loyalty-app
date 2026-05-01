import React, { useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  useWindowDimensions,
  StyleProp,
  ViewStyle,
} from 'react-native';
import MultiSlider, { LabelProps } from '@ptomasroos/react-native-multi-slider';
import { COLORS } from '../../style';
import { fonts } from '../../utils/misc';

const customMarker = (triangleStyle: StyleProp<ViewStyle>) => (
  <View style={styles.shadowBg}>
    <View style={styles.markerStyle}>
      {/* <View style={triangleStyle} /> */}
    </View>
  </View>
);
type RangeSliderViewProps = {
  setMiniMum: any
  setMaximum: any
  maximum:any
  miniMum:any
}

const RangeSliderView = ({setMiniMum, setMaximum,maximum,miniMum}:RangeSliderViewProps) => {
  const { width } = useWindowDimensions();
  const mainWidth: any = width * 0.85
  const { containerStyle, trackStyle, selectedStyle } = styles;
  const customLabel = useCallback(
    (prop: LabelProps) => {
      const {
        oneMarkerValue,
        twoMarkerValue,
        oneMarkerLeftPosition,
        twoMarkerLeftPosition,
      } = prop;
      
      const leftLabelDistance = oneMarkerLeftPosition - (mainWidth - 32) / 2 + 3;
      const rightLabelDistance = twoMarkerLeftPosition - 18 / 2 + 3;

      return (
        <>
        <View style={{
            flexDirection: 'row', paddingTop: 10
          }}>
            <Text style={styles.rangeText}>{oneMarkerValue} min</Text>
            <Text style={styles.rangeText}> - </Text>
            <Text style={styles.rangeText}>{twoMarkerValue} max </Text>
          </View>
        <View>
          
          {/* {Number.isFinite(oneMarkerLeftPosition) &&
            Number.isFinite(oneMarkerValue) && (
              <View style={[styles.sliderLabel, { left: leftLabelDistance }]}>
                <Text style={styles.sliderLabelText}>{oneMarkerValue}</Text>
              </View>
            )}

          {Number.isFinite(twoMarkerLeftPosition) &&
            Number.isFinite(twoMarkerValue) && (
              <View
                style={[
                  styles.sliderLabel,
                  { left: rightLabelDistance - 8, position: 'absolute' },
                ]}
              >
                <Text style={styles.sliderLabelText}>{twoMarkerValue}</Text>
              </View>
            )} */}
        </View>
        </>
      );
    },
    [mainWidth],
  );

  return (
    <MultiSlider
      {...{ containerStyle, trackStyle, selectedStyle }}
      markerContainerStyle={{ height: 52 }}
      values={[miniMum, maximum]}
      sliderLength={mainWidth - 60}
      max={150000}
      allowOverlap
      isMarkersSeparated
      customMarkerLeft={_ => customMarker(styles.triangleLeftStyle)}
      customMarkerRight={_ => customMarker(styles.triangleRightStyle)}
      enableLabel
      customLabel={(props)=>customLabel(props)}
      // onValuesChange={(values)=>console.log(values)}
      onValuesChangeFinish={(values)=>{
        setMiniMum(values[0])
        setMaximum(values[1])
      }}
    />
  );
};

const styles = StyleSheet.create({
  containerStyle: {
    flex: 1,
    justifyContent: 'center',
    marginHorizontal: 16,
    marginBottom: 8,
    alignSelf: 'center',
  },
  trackStyle: {
    backgroundColor: 'lightgrey',
    height: 4,
    borderRadius: 8,
  },
  rangeText: {
    color: 'rgba(2, 36, 45, 0.7)',
    fontFamily: fonts.PoppinsRegular,
    opacity: 0.7,
    fontSize: 16,
},
  selectedStyle: {
    backgroundColor: COLORS.bluish,
    height: 6,
    borderRadius: 8,
  },
  sliderLabel: { minWidth: 50, padding: 8 },
  sliderLabelText: {
    color: 'black',
    textAlign: 'center',
  },
  triangleRightStyle: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderBottomWidth: 5,
    borderTopWidth: 5,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderLeftColor: 'white',
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
    marginLeft: 7,
  },
  triangleLeftStyle: {
    width: 0,
    height: 0,
    borderRightWidth: 8,
    borderBottomWidth: 5,
    borderTopWidth: 5,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderRightColor: 'white',
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
    marginLeft: 5,
  },
  markerStyle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.green,
    borderColor: 'white',
    borderWidth: 2,
    justifyContent: 'center',
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 7.49,
  },
  shadowBg: {
    width: 30,
    height: 30,
    borderRadius: 15,
    // backgroundColor: 'rgba(128, 128, 128, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 12,
  },
});

export default RangeSliderView;
