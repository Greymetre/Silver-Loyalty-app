import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { CancelIcon } from '../svgImg';
import { COLORS } from '../../style';
import { fonts, height, width } from '../../utils/misc';

const AddServiceCard = ({ item, crossPress }: any) => {
  const serviceDetails = [
    { label: 'Service Type', value: item?.serviceType?.value },
    { label: 'Job Type/Description/HP', value: item?.jobType?.product_name?item?.jobType?.product_name:item?.jobType },
    { label: 'Quantity', value: item?.quantity },
    { label: 'Distance (KM)', value: item?.distance },
    { label: 'Appreciation Charges', value: item?.charges },
    { label: 'Charge Value', value: item?.chargeValue },
    { label: 'SubTotal', value: item?.subTotal },
  ];

  return (
    <View style={styles.whiteBoxWrapper}>
      {serviceDetails.map((detail, index) => (
        <View key={index} style={styles.boxWrapper}>
          <View style={styles.row}>
            <View style={styles.leftColumn}>
              <Text style={styles.label}>{detail.label}</Text>
            </View>
            <View style={styles.rightColumn}>
              <Text style={styles.value}>{detail.value}</Text>
            </View>
          </View>
        </View>
      ))}

      {/* Cross Button */}
      <TouchableOpacity style={styles.cross} onPress={crossPress}>
        <CancelIcon height={25} width={25} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  whiteBoxWrapper: {
    backgroundColor: COLORS.graySteps,
    borderRadius: 6,
    marginTop: height * 0.02,
    padding: width * 0.03,
    paddingHorizontal: width * 0.04,
    paddingTop: 30,
    position: 'relative',
  },
  boxWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: height * 0.01,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  leftColumn: {
    width: '48%',
  },
  rightColumn: {
    width: '48%',
  },
  label: {
    fontFamily: fonts.PoppinsRegular,
    fontSize: 14,
    color: COLORS.black,
    marginBottom: 5,
  },
  value: {
    fontFamily: fonts.PoppinsRegular,
    fontSize: 14,
    color: COLORS.black,
  },
  cross: {
    position: 'absolute',
    right: 10,
    top: 10,
  },
});

export default AddServiceCard;
