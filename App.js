import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  Image,
  AppState,
  BackHandler,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import Routes from './src/Routes.js';
import RemotePushController from './src/NotificationServices/RemotePushController.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from './src/Api.js';
import ssmImg from './src/Images/ssmSplashImage.png';
// import ReactNativeBiometrics from 'react-native-biometrics';

export default function App(props) {
  const [isVisible, setIsVisible] = useState(true);
  const [sessionId, setSessionId] = useState(false);
  let lastActiveTime = new Date();

  const fetchData = async () => {
    try {
      const userId = await AsyncStorage.getItem('userId');
      const userRole = await AsyncStorage.getItem('role');
      if (userRole !== 'super_admin' && userRole !== null) {
        const res = await Api.get(
          `api/v1/specialUser/permission/get/access/${userId}`,
        );
        const data = res?.data?.getPermissionDetails?.userSpecialPermission;
        const stringValue = JSON.stringify(data);
        await AsyncStorage.setItem('dataAccess', stringValue);

        AsyncStorage.getItem('sessionId').then(token => {
          if (token) {
            setSessionId(true);
          }
        });
        const currentTime = new Date();
        const timeDiff = currentTime - lastActiveTime;
        const minutesDiff = Math.floor(timeDiff / 60000);
        if (minutesDiff >= 2) {
          const phone = await AsyncStorage.getItem('phone');
          const password = await AsyncStorage.getItem('password');
          Api.post('api/v1/user/login', {
            phone: phone,
            password: password,
            fcmToken: '',
          }).then(res => {});
          await AsyncStorage.clear();

          BackHandler.exitApp();
        } else {
          setTimeout(() => {
            setIsVisible(false);
          }, 3000);
        }
      } else {
        // super admin
        setSessionId(true);
        setTimeout(() => {
          setIsVisible(false);
        }, 3000);
      }
    } catch (error) {
      console.error('Error...', error);
    }
  };

  // const authenticateWithFingerprint = async () => {
  //   try {
  //     const rnBiometrics = new ReactNativeBiometrics();
  //     const resultObject = await rnBiometrics.simplePrompt({
  //       promptMessage: 'Confirm fingerprint',
  //     });
  //     const {success} = resultObject;
  //     if (success) {
  //       fetchData();
  //     } else {
  //       console.log('User cancelled biometric prompt');
  //       BackHandler.exitApp();
  //     }
  //   } catch (error) {
  //     console.log('Biometrics failed');
  //   }
  // };

  // useEffect(() => {
  //   const handleAppStateChange = async nextAppState => {
  //     if (nextAppState === 'active') {
  //       const userId = await AsyncStorage.getItem('userId');
  //       if (userId) {
  //         const isFingerprintEnabled = await AsyncStorage.getItem(
  //           'fingerprintEnabled',
  //         );

  //         if (isFingerprintEnabled === 'true') {
  //           await authenticateWithFingerprint();
  //         } else {
  //           await authenticateWithFingerprint();
  //         }
  //       } else {
  //         setTimeout(() => {
  //           setIsVisible(false);
  //         }, 3000);
  //       }
  //     } else {
  //       const currentTime = new Date();
  //       lastActiveTime = currentTime;
  //       console.log('App Running Backgroud...');
  //     }
  //   };

  //   AppState.addEventListener('change', handleAppStateChange);

  //   return () => {
  //     AppState.removeEventListener('change', handleAppStateChange);
  //   };
  // }, []);

  useEffect(() => {
    async function permissionData() {
      try {
        await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'App Camera Permission',
            message: 'App needs access to your camera ',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'App Camera Permission',
            message: 'App needs access to your camera ',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
      } catch (err) {
        console.log('err', err);
      }
    }
    permissionData();
    fetchData();
  }, []);

  let Splash_Screen = (
    <View style={styles.SplashScreen_RootView}>
      <View style={styles.SplashScreen_ChildView}>
        <Image source={ssmImg} style={styles.imageStyle} />
      </View>
    </View>
  );

  return (
    <View style={{flex: 1, paddingTop: Platform.OS === 'ios' ? 20 : 0}}>
      {console.log("sessionId.....",sessionId)}
      {isVisible === true ? Splash_Screen : <Routes data={sessionId} />}
      <RemotePushController />
    </View>
  );
}

const styles = StyleSheet.create({
  SplashScreen_RootView: {
    justifyContent: 'center',
    flex: 1,
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  SplashScreen_ChildView: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    flex: 1,
  },
});
