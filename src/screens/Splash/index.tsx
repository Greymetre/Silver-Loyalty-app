import { View, ImageBackground, Image, SafeAreaView } from 'react-native'
import React from 'react'
import { styles } from './styles'

const Splash = () => {
    return (
   
            <View style={styles.container}>
                <ImageBackground source={require('../../../assets/image/splashImage.png')} style={styles.bgImg}>
                    <View style={styles.mainContainer}>
                        <Image source={require('../../../assets/image/bediyaImage.png')} style={styles.img1} resizeMode='contain' />
                        <Image source={require('../../../assets/image/bediyaProductImage.png')} style={styles.img2} resizeMode='contain' />
                        <Image source={require('../../../assets/image/silverImage.png')} style={styles.img3} resizeMode='contain' />
                    </View>
                    <View style={styles.imageContainer}>
                        <Image source={require('../../../assets/image/saarthiImage.png')} style={styles.saarthiimg} resizeMode='contain' />
                    </View>
                    <View style={styles.backgroundContainer}>
                        <Image source={require('../../../assets/image/imageBackground.png')} style={styles.imgBackground} resizeMode='contain' />
                    </View>
                </ImageBackground>
            </View>
       
    )
}

export default Splash