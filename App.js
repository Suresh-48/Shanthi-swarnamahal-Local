import React, {useEffect, useState} from 'react';
import {StyleSheet, View, Image} from 'react-native';
import Routes from './src/Routes.js';
import RemotePushController from './src/Services/RemotePushController.js';

export default function App(props) {
  const [isVisible, setIsvisible] = useState(true);

  useEffect(() => {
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
      
      {isVisible === true ? Splash_Screen : <Routes />}
      <RemotePushController/>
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
