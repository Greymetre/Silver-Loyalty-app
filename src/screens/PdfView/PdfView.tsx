import { Dimensions, Image, Platform, SafeAreaView, StyleSheet, TouchableOpacity, View } from 'react-native';
import PDFView from 'react-native-view-pdf';
import Header from '../../component/header/Header';
import { COLORS } from '../../style';
import Video from 'react-native-video';
import { useState } from 'react';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const PdfView = ({ navigation, route }: any) => {
    const resources = {
        url: route.params.data,
    };
    const resourceType = 'url';
    const rightHeaderIcon = () => {
        return (
            <View style={styles.rightIcon} />
        )
    }
    console.log(route.params.type,'090909009090')
    const [isPaused, setIsPaused] = useState(true);

    const togglePlayPause = () => {
        setIsPaused(!isPaused);
    };
    return (
        <View style={styles.container}>
            <SafeAreaView />
            <Header
                navigation={navigation}
                centerView={true}
                title={route.params.title}
                rightView={true}
                rightHeaderButton={rightHeaderIcon}
                onBackPress={() => {
                    navigation.goBack()
                }}
                leftView={true} />
            {
                route.params.type == 'image/png' ? (
                    <>
                        <View style={styles.imageContainer}>
                            <Image source={{
                                uri: route.params.data
                            }} style={styles.image} />
                        </View>
                    </>
                ) : (

                    route.params.type == 'video/mp4' ? (
                        <TouchableOpacity onPress={togglePlayPause} style={styles.imageContainer}>
                            <Video
                                source={{ uri: route.params.data }}
                                style={styles.image}
                                paused={isPaused}
                                resizeMode="contain"
                            />
                            {isPaused && (
                                <View style={styles.overlay}>
                                    <Image
                                        source={require('../../../assets/image/play.png')}
                                        style={{ height: 100, width: 100, }}
                                    />
                                </View>
                            )}
                        </TouchableOpacity>
                    ) : (
                        <PDFView
                            fadeInDuration={250.0}
                            style={styles.pdfContainer}
                            resource={resources[resourceType]}
                            resourceType={resourceType}
                            onLoad={() => console.log(`PDF rendered from ${resourceType}`)}
                            onError={(error) => console.log('Cannot render PDF', error)}
                        />

                    )
                )
            }

        </View>
    );

}

const styles = StyleSheet.create({
    rightIcon: {
        paddingLeft: 30
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.white
    },
    pdfContainer: {
        flex: 1,
        backgroundColor: COLORS.offwhite
    },
    image: {
        height: windowHeight / 1.2,
        width: windowWidth / 1.2,
    },
    imageContainer: {
        justifyContent: 'center',
        alignSelf: 'center',
        flex: 1,
        alignItems: 'center'
    },
    overlay: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },

})
export default PdfView
