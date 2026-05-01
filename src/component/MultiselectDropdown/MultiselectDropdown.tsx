import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { MultiSelect } from 'react-native-element-dropdown'
import { styles } from './styles';
import { CancelIcon, CloseIcon } from '../svgImg';

type multiselectProps = {
  label: any,
  value: any,
  data: any,
  onChange: any,
  name: any
  renderItem: any
  placeholder:any
  searchPlaceholder:any
}

const MultiselectDropdown = ({
  label,
  data,
  value,
  onChange,
  renderItem,
  name,
  placeholder,
  searchPlaceholder
}: multiselectProps) => {
  return (
    <View style={[styles.inputBox,]}>
      <View style={[styles.inputView]}>
        <Text style={styles.textGuide}>{name}</Text>
        <MultiSelect
          style={styles.dropdown}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          itemTextStyle={styles.selectedTextStyle}
          containerStyle={{}}
          label={label}
          data={data}
          value={value}
          onChange={onChange}
          labelField="label"
          valueField="value"
          placeholder={placeholder}
          searchPlaceholder={searchPlaceholder}
          // dropdownPosition='top'
          multiple={true}
          search
          renderItem={renderItem}
          renderSelectedItem={(item, unSelect) => (

            <TouchableOpacity
              onPress={() => unSelect && unSelect(item)}
              style={{}}
            >
              <View style={styles.selectedStyle}>
                <Text style={styles.textSelectedStyle}>{item.label}</Text>
                <CloseIcon />
              </View>
            </TouchableOpacity>
          )}
          dropdownPosition='top'
        />
      </View>
    </View>
  );
};

export default MultiselectDropdown