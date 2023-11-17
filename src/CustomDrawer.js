import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import EditIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import LogoutIcon from 'react-native-vector-icons/FontAwesome';
import {Avatar} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from './Api';
import {useIsFocused} from '@react-navigation/native';

const CustomDrawer = props => {
  const [imageUrl, setImageUrl] = useState('');
  const [userName, setUserName] = useState('');
  const [openLogoutModal, setOpenLogoutModal] = useState(false);
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const getUserData = async () => {
    const userId = await AsyncStorage.getItem('userId');
    Api.get(`api/v1/user/${userId}`).then(res => {
      setImageUrl(res.data.userData.imageUrl);
      setUserName(res.data.userData.name);
      setData(res?.data?.userData);
      setIsLoading(false);
    });
  };

  const userLogout = async () => {
    try {
      const phone = await AsyncStorage.getItem('phone');
      const password = await AsyncStorage.getItem('password');
      Api.post('api/v1/user/login', {
        phone: phone,
        password: password,
        fcmToken: '',
      }).then(res => {});

      // Clear AsyncStorage
      await AsyncStorage.clear();

      // Reset the navigation stack and navigate to the login screen
      props.navigation.reset({
        index: 0,
        routes: [{name: 'login'}], // Replace 'LoginScreen' with your login screen name
      });

      // Close the app
      // BackHandler.exitApp();
    } catch (error) {
      console.log('Error while logging out:', error);
    }
  };

  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      getUserData();
    }
    return () => {
      setIsLoading(true);
    };
  }, [isFocused]);

  return (
    <View
      style={{flex: 1, backgroundColor: '#c8c9ca', justifyContent: 'center'}}>
      <View style={{flex: 1}}>
        <View style={styles.imageContent}>
          {isLoading ? (
            <View style={{height: '20%'}}>
              <ActivityIndicator size={38} color={'#0D59A9'} />
            </View>
          ) : (
            <View style={styles.viewSec}>
              {imageUrl === '' || imageUrl === undefined ? (
                <Avatar.Text
                  size={126}
                  label={userName.toUpperCase().substring(0, 2)}
                  style={styles.avatarImage}
                />
              ) : (
                <Avatar.Image
                  source={{uri: imageUrl}}
                  size={126}
                  style={styles.avatarImage}
                />
              )}
              <View style={styles.iconContent}>
                <EditIcon
                  name="pencil-circle"
                  size={30}
                  style={styles.iconAlign}
                  color="black"
                  onPress={() => {
                    props.navigation.navigate('admin_edit', {
                      adminDetails: data,
                    });
                    // setLaunchModalOpen(true);
                  }}
                />
              </View>
              <Text style={styles.iconText}>{userName}</Text>
            </View>
          )}
        </View>
        <DrawerContentScrollView
          {...props}
          contentContainerStyle={{backgroundColor: '#c8c9ca'}}>
          <View style={styles.drawerItemStyle}>
            <DrawerItemList {...props} />
          </View>
        </DrawerContentScrollView>
        <View style={styles.logoutContent}>
          <View style={styles.logOutStyle}>
            <TouchableOpacity
              style={styles.logOutButton}
              onPress={() => {
                setOpenLogoutModal(true);
              }}>
              <LogoutIcon name="power-off" size={22} color="black" />
              <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <Modal animationType="slide" transparent={true} visible={openLogoutModal}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={{color: 'black', fontSize: 18, fontWeight: 'bold'}}>
              Are you sure want to "Logout" ?
            </Text>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'gray',
                  borderRadius: 10,
                  margin: 30,
                  marginRight: 10,
                  marginBottom: 0,
                }}
                onPress={() => {
                  setOpenLogoutModal(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#D22B2B',
                  borderRadius: 10,
                  margin: 30,
                  marginLeft: 10,
                  marginBottom: 0,
                }}
                onPress={() => {
                  userLogout();
                  setOpenLogoutModal(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Ok</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};
export default CustomDrawer;

const styles = StyleSheet.create({
  drawerItemStyle: {flex: 1, paddingTop: 10},
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewSec: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
  },
  logOutButton: {padding: 16, flexDirection: 'row'},
  logOutStyle: {flexDirection: 'row', alignItems: 'center'},
  modalView: {
    width: 250,
    height: 250,
    backgroundColor: 'white',
    borderRadius: 20,
    paddingTop: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  createButtonText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 15,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  imageContent: {
    borderBottomWidth: 0.8,
    borderBottomColor: 'gray',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
    padding: 10,
  },
  logoutContent: {
    padding: 20,
    paddingLeft: 5,
    borderTopWidth: 0.8,
    borderTopColor: 'gray',
  },
  logoutText: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: 'black',
    fontWeight: 'bold',
    paddingLeft: 16,
  },
  avatarImage: {
    height: 130,
    width: 130,
    borderRadius: 65,
    marginBottom: 10,
    borderColor: 'white',
    borderWidth: 2,
    backgroundColor: '#c8c9ca',
  },
  iconContent: {
    width: 180,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 70,
  },
  iconAlign: {
    marginTop: -45,
    backgroundColor: 'white',
    borderRadius: 100,
  },
  iconText: {
    color: 'black',
    fontSize: 18,
    fontFamily: 'Roboto-Medium',
    fontWeight: 'bold',
  },
  modalViewAudio: {
    width: 300,
    // height: 200,
    backgroundColor: 'white',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: '#dfe0e2',
    padding: 30,
  },
  centeredViewAudio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
  },
});
