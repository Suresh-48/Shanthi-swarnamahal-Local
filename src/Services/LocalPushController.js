import PushNotification from 'react-native-push-notification';

PushNotification.configure({
  onNotification: function (notification) {
    console.log('Local Notification', notification);
  },
  popInitialNotification: true,
  requestPermissions: true,
});

PushNotification.createChannel(
  {
    channelId: 'channel-id',
    channelName: 'my channel',
    playSound: true,
    soundName: 'default',
    // importance: 'default',
    vibrate: true,
    vibration: 1000,
  },
  created => console.log(`channel created ${created}`),
);

export const LocalNotification = () => {
  PushNotification.localNotification({
    channelId: 'channel-id',
    channelName: 'my channel',
    autoCancel:true,
    bigText:"This is Shanthi Swarna Mahal notification Demo testing, it will shown when expanded",
    subText:"Shanthi Swarna Mahal",
    title:"Shanthi Swarna Mahal Title",
    message:"Hey, Expand me !!!",
    playSound: true,
    soundName: 'default',
    vibrate: true,
    vibration: 1000,
    // importance:'default'
    // actions:'[Yes,No]',
  });
};
