import React, {useEffect} from 'react';
import {View, Text} from 'react-native';
import PushNotification, {Importance} from 'react-native-push-notification';

const RemotePushController = () => {
  useEffect(() => {
    PushNotification.createChannel({
      channelId: '1234', // (required)
      channelName: 'My channel', // (required)
      channelDescription: 'A channel to categorise your notifications', // (optional) default: undefined.
      playSound: true, // (optional) default: true
      soundName: 'default', // (optional) See `soundName` parameter of `localNotification` function
      importance: Importance.HIGH, // (optional) default: Importance.HIGH. Int value of the Android notification importance
      vibrate: true, // (optional) default: true. Creates the default vibration patten if true.
    });
    // (optional) callback returns whether the channel was created, false means it already existed.
    PushNotification.configure({
      // (optional) Called when Token is generated (iOS and Android)
      onRegister: function (token) {},

      // (required) Called when a remote or local notification is opened or received
      onNotification: function (notification) {
        console.log('REMOTE NOTIFICATION ==>', notification);
        // process the notification here
        PushNotification.localNotification({
          channelId: '1234',
          autoCancel: true,
          // bigText:
          //   'This is local notification demo in React Native app. Only shown, when expanded.',
          // subText: 'Local Notification Demo',
          // title: 'notification.data.message',
          // message: notification.message,
          message: notification.message,
          title: "Shanthi Swarna Mahal...!!!",
          vibrate: true,
          vibration: 300,
          playSound: true,
          soundName: 'default',
          smallIcon:"ic_launcher",
          largeIcon:"ic_launcher"
          // actions: '["Yes", "No"]',
        });
      },
      // Android only: GCM or FCM Sender ID
      senderID: '466059378797',
      popInitialNotification: true,
      requestPermissions: true,
    });
  }, []);

  return null;
};

export default RemotePushController;
