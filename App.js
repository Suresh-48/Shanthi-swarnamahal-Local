import React, {useEffect, useState} from 'react';
import {StyleSheet, View, Image} from 'react-native';
import Routes from './src/Routes.js';
import RemotePushController from './src/Services/RemotePushController.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from './src/Api.js';

export default function App(props) {
  const [isVisible, setIsvisible] = useState(true);
  const [sessionId, setSessionId] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const userId = await AsyncStorage.getItem('userId');
        console.log('userId', userId);

        Api.get(`api/v1/specialUser/permission/get/access/${userId}`).then(
          async res => {
            console.log('res', res);
            const data = res?.data?.getPermissionDetails?.userSpecialPermission;

            const stringValue = JSON.stringify(data);
            await AsyncStorage.setItem('dataAccess', stringValue);
          },
        );
        // setUserRole(userRole);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();

    AsyncStorage.getItem('sessionId').then(token => {
      if (token) {
        setSessionId(true);
      }
    });
    setTimeout(function () {
      Hide_Splash_Screen();
    }, 3000);
  }, []);

  const Hide_Splash_Screen = () => {
    setIsvisible(false);
  };
  let Splash_Screen = (
    <View style={styles.SplashScreen_RootView}>
      <View style={styles.SplashScreen_ChildView}>
        <Image
          source={require('./src/Images/ssmSplashImage.png')}
          style={styles.imageStyle}
        />
      </View>
    </View>
  );
  return (
    <View style={{flex: 1, paddingTop: Platform.OS === 'ios' ? 20 : 0}}>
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
