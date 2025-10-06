import React, {useEffect, useRef, useState} from 'react';
import {
  StyleSheet,
  View,
  Image,
  AppState,
  BackHandler,
  Platform,
  PermissionsAndroid,
  Animated,
} from 'react-native';
import Routes from './src/Routes.js';
import RemotePushController from './src/NotificationServices/RemotePushController.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from './src/Api.js';
import ssmImg from './src/Images/ssmSplashImage.png';
import ReactNativeBiometrics from 'react-native-biometrics';
import {useNetInfo} from '@react-native-community/netinfo';
import Toast, {ErrorToast} from 'react-native-toast-message';

export default function App(props) {
  const [isVisible, setIsVisible] = useState(true);
  const [sessionId, setSessionId] = useState(false);
  let lastActiveTime = new Date();

  const netInfo = useNetInfo();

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
          }, 1000);
        }
      } else {
        // super admin
        setSessionId(true);
        setTimeout(() => {
          setIsVisible(false);
        }, 1000);
      }
    } catch (error) {
      console.error('Error...', error);
      alert('Please check your internet connection or Reload again!!');
    }
  };

  const authenticateWithFingerprint = async () => {
    try {
      const rnBiometrics = new ReactNativeBiometrics();
      const resultObject = await rnBiometrics.simplePrompt({
        promptMessage: 'Confirm fingerprint',
      });
      const {success} = resultObject;
      if (success) {
        fetchData();
      } else {
        console.log('User cancelled biometric prompt');
        BackHandler.exitApp();
      }
    } catch (error) {
      fetchData();
      console.log('Biometrics failed');
    }
  };

  useEffect(() => {
    const handleAppStateChange = async nextAppState => {
      if (nextAppState === 'active') {
        const userId = await AsyncStorage.getItem('userId');
        if (userId) {
          const isFingerprintEnabled = await AsyncStorage.getItem(
            'fingerprintEnabled',
          );

          if (isFingerprintEnabled === 'true') {
            await authenticateWithFingerprint();
          } else {
            await authenticateWithFingerprint();
          }
        } else {
          setTimeout(() => {
            setIsVisible(false);
          }, 1000);
        }
      } else {
        const currentTime = new Date();
        lastActiveTime = currentTime;
      }
    };

    AppState.addEventListener('change', handleAppStateChange);

    return () => {
      AppState.removeEventListener('change', handleAppStateChange);
    };
  }, []);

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
    // fetchData();
  }, []);

  useEffect(() => {
    const checkInitialNetworkStatus = async () => {
      await netInfo.fetch(); // Ensure the initial network status is fetched
      if (netInfo.isConnected === false) {
        showToast();
      }
    };

    checkInitialNetworkStatus();
  }, []);

  useEffect(() => {
    if (netInfo.isConnected === null) {
      // Ignore the initial render when the network status is null
      return;
    }

    if (!netInfo.isConnected) {
      showToast();
    }
  }, [netInfo.isConnected]);

  const toastConfig = {
    error: props => (
      <ErrorToast
        {...props}
        style={{
          borderLeftColor: 'red',
          backgroundColor: 'black',
          borderRadius: 5,
        }}
        text1Style={{
          fontSize: 17,
          color: 'red',
        }}
        text2Style={{
          fontSize: 15,
          color: '#fff',
        }}
      />
    ),
  };

  const showToast = () => {
    Toast.show({
      type: 'error',
      position: 'top',
      text1: 'You are Currently Offline! ⛔',
      text2: 'Please check your internet connection!!',
      text1Style: {color: 'red', fontSize: 16},
      topOffset: 100,
      visibilityTime: 5000, // 5 seconds
      autoHide: true,
      bottomOffset: 40,
    });
  };

  const logoOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate the logo from bottom to top
    Animated.timing(logoOpacity, {
      toValue: 1,
      duration: 2000, // Adjust the duration as needed
      useNativeDriver: false, // Set to true if using native driver is required
    }).start();
  }, []);

  let Splash_Screen = (
    <View style={styles.SplashScreen_RootView}>
      <View style={styles.SplashScreen_ChildView}>
        <Animated.View
          style={{
            opacity: logoOpacity,
            transform: [
              {
                translateY: logoOpacity.interpolate({
                  inputRange: [0, 1],
                  outputRange: [50, 0], // Adjust the initial and final positions as needed
                }),
              },
            ],
          }}>
          <Image source={ssmImg} style={styles.imageStyle} />
        </Animated.View>
      </View>
    </View>
  );

  return (
    <View style={{flex: 1, paddingTop: Platform.OS === 'ios' ? 20 : 0}}>
      {isVisible === true ? Splash_Screen : <Routes data={sessionId} />}
      <RemotePushController />
      <Toast config={toastConfig} ref={ref => Toast.setRef(ref)} />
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
