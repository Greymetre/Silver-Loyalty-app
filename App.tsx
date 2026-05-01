// import React, { useEffect, useState } from 'react'
// import Routes from './src/component/navigations/Routes'
// import { SafeAreaProvider } from 'react-native-safe-area-context'
// import { PermissionsAndroid, Platform, StatusBar } from 'react-native'
// import { Provider } from 'react-redux'
// import { store } from './src/component/redux'
// import { AuthProvider } from './src/component/auth/AuthContext'
// import AlertPage from './src/component/emitter/AlertPage'
// import Splash from './src/screens/Splash'
// import { notificationListener, notificationListenerdummy, requestUserPermission } from './src/services/pushnotification_helper'
// import { ForegroundHandler } from './src/services/foregroundHandler'
// import ForegroundHandlerIOS from './src/services/foregroundHandlerIOS'

// const App = ({ navigation }: any) => {
//   const [loading, setLoading] = useState(true);
//   const navigationRef = React.useRef(null)
//   useEffect(() => {
//     checkApplicationPermission()
//     requestUserPermission()
//     notificationListener(navigation)
//     notificationListenerdummy()
//     setTimeout(() => {
//       setLoading(false);
//     }, 3000);
//   }, []);
//   const checkApplicationPermission = async () => {
//     if (Platform.OS === 'android') {
//       try {
//         await PermissionsAndroid.request(
//           PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
//         );
//       } catch (error) {
//       }
//     }
//   };
//   return (
//     <AuthProvider>
//       <Provider store={store}>
//         <SafeAreaProvider>
//           <StatusBar backgroundColor="#0B2850" barStyle="light-content" />
//           {
//             loading == false && (
//              Platform.OS == 'ios' ?  <ForegroundHandlerIOS navigation={navigationRef.current} /> :<ForegroundHandler navigation={navigationRef.current} />
//             )
//           }
//           {loading === true ? <Splash /> : <Routes />}
//           <AlertPage />
//         </SafeAreaProvider>
//       </Provider>
//     </AuthProvider>
//   )
// }

// export default App

import React, { useEffect, useState } from 'react'
import Routes from './src/component/navigations/Routes'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { PermissionsAndroid, Platform, StatusBar, StyleSheet } from 'react-native'
import { Provider } from 'react-redux'
import { store } from './src/component/redux'
import { AuthProvider } from './src/component/auth/AuthContext'
import AlertPage from './src/component/emitter/AlertPage'
import Splash from './src/screens/Splash'
import { notificationListener, notificationListenerdummy, requestUserPermission } from './src/services/pushnotification_helper'
import { ForegroundHandler } from './src/services/foregroundHandler'
import ForegroundHandlerIOS from './src/services/foregroundHandlerIOS'
import { COLORS } from './src/style'


const App = ({ navigation }: any) => {
  const [loading, setLoading] = useState(true);
  const navigationRef = React.useRef(null)
  useEffect(() => {
    checkApplicationPermission()
    requestUserPermission()
    notificationListener(navigation)
    notificationListenerdummy()
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);
  const checkApplicationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        );
      } catch (error) {
      }
    }
  };
  return (
    <AuthProvider>
      <Provider store={store}>
        <SafeAreaProvider>
          <SafeAreaView style={styles.container} edges={['top', 'bottom', 'left', 'right']}
          >
            <StatusBar
              translucent
              backgroundColor="transparent"
              barStyle="light-content"   
            />
            {/* <SystemBars style="light" /> */}
            {/* <StatusBar backgroundColor={COLORS.darkBlue} barStyle="light-content" /> */}
            {
              loading == false && (
                Platform.OS == 'ios' ? <ForegroundHandlerIOS navigation={navigationRef.current} /> : <ForegroundHandler navigation={navigationRef.current} />
              )
            }
            {loading === true ? <Splash /> : <Routes />}
            <AlertPage />
          </SafeAreaView>
        </SafeAreaProvider>
      </Provider>
    </AuthProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor:  COLORS.darkBlue, 
    backgroundColor: COLORS.darkBlue,
  },

});

export default App
