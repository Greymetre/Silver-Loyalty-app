import { View, Text, TextInput, StyleSheet, TouchableOpacity, Keyboard } from 'react-native'
import React, { useState } from 'react'
import { strings } from '../../utils/strings'
import { COLORS, ms } from '../../style'
import { fonts } from '../../utils/misc'
import { shadowStyle } from '../../style/typography'

type InputFieldServiceProps = {
    value: any
    maxLength?: any
    name?: any
    setValue: any
    secure: boolean
    placeHolder: string
    editable?: boolean
    border?: number
    formikValue?: any
    formikError?: any
    numberOfLines?: any
    keyboard?: 'numeric'
    ref?: any
    onKeyPress?: any
    onSubmit?: () => void
    returnKeyType?: any
}

const InputFieldService = ({ value, setValue, name, numberOfLines, placeHolder, editable, keyboard, formikValue, formikError, ref, onSubmit, maxLength,
    returnKeyType }: InputFieldServiceProps) => {
    const [focus, setFocus] = useState(false)
    return (
        <>
            <View style={[styles.inputBox]}>
                <View style={[styles.inputView]}>
                    {name&&<Text style={styles.textGuide}>{name}</Text>}
                    <View style={[{
                        alignItems: 'center',
                        paddingHorizontal: '6%',
                        paddingTop: 6,
                        flexDirection: 'row',
                        borderRadius: 4,
                        backgroundColor: '#F8F7FC',

                        
                    }, formikValue && formikError && styles.errorTextInput]}>
                        <TextInput
                            style={[styles.innerBox]}
                            ref={ref}
                            value={value}
                            placeholder={placeHolder}
                            autoCapitalize='none'
                            maxLength={maxLength}
                            editable={editable}
                            numberOfLines={numberOfLines}
                            keyboardType={keyboard ? keyboard : ''}
                            onChangeText={(text) => setValue(text)}
                            placeholderTextColor={'grey'}
                            onSubmitEditing={onSubmit}
                            returnKeyType={returnKeyType}
                            onBlur={() => setFocus(false)}
                        />
                    </View>
                </View>
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    inputView: {
marginTop:6
    },
    inputBox: {
        // height: 60,
        borderRadius: 4,
        backgroundColor: COLORS.white,
    },
    textGuide: {
        fontSize: 14,
        paddingTop: 4,
        color: COLORS.lightGreen,
        fontFamily: fonts.PoppinsRegular, opacity: 0.7,
    },
    innerBox: {
        paddingLeft: 0,
        width: '100%',
        opacity: 0.7,
        height: 45,
        color: '#0D3E51',
        fontFamily: fonts.PoppinsMedium,
        fontSize: 14,
    },
    errorTextInput: {
        borderWidth: 1,
        borderColor: COLORS.fadeRrrorRed,
        borderRadius: 4,
    },
    activeTextInput: {
        borderWidth: 1,
        borderColor: COLORS.buttonBlue
    },
})

export default InputFieldService