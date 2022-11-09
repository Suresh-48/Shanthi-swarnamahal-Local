import React, {useEffect, useState} from 'react';
import {
  Image,
  ImageBackground,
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
import CancelIcon from 'react-native-vector-icons/Feather';
import {Avatar} from 'react-native-paper';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from './Api';

const CustomDrawer = props => {
  const [openModal, setOpenModal] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [userName, setUserName] = useState('');
  const [imageType, setImageType] = useState('');
  const [userId, setUserId] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [openLogoutModal, setOpenLogoutModal] = useState(false);

  const imageUpload = () => {
    let options = {
      storageOPtions: {
        path: 'images',
        mediaType: 'photo',
      },
      includeBase64: true,
    };
    launchImageLibrary(options, response => {
      if (response.didCancel) {
        null;
      } else {
        const source = response.assets[0].base64;
        const imagePreview = {
          uri: 'data:image/jpeg;base64,' + response.assets[0].base64,
        };
        setImagePreview(imagePreview);
        setImageUrl(source);
        setImageType(response.assets[0].type);

        Api.put('/api/v1/user/image/upload', {
          employeeId: userId,
          image: source,
          imageType: response.assets[0].type,
        }).then(res => {
          alert('Image Uploaded successfully');
        });
      }
    });
  };
  //delete image
  const deleteImage = () => {
    Api.delete(`api/v1/user/image/remove/${userId}`);
    getUserData();
  };

  const getUserData = async () => {
    const userId = await AsyncStorage.getItem('userId');
    Api.get(`api/v1/user/${userId}`).then(res => {
      setUserId(res.data.userData.id);
      setImageUrl(res.data.userData.imageUrl);
      setUserName(res.data.userData.name);
    });
  };

  const userLogout = async () => {
    props.navigation.navigate('login');
    await AsyncStorage.clear();
  };

  useEffect(() => {
    getUserData();
  }, []);

  return (
    <View style={{flex: 1, backgroundColor: '#c8c9ca'}}>
      <View style={styles.imageContent}>
        <View style={styles.viewSec}>
          {imageUrl === '' || imageUrl === undefined ? (
            <Avatar.Text
              size={126}
              label={userName.toUpperCase().substring(0, 2)}
              style={styles.avatarImage}
            />
          ) : (
            <Avatar.Image
              source={imagePreview ? imagePreview : {uri: imageUrl}}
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
                setOpenModal(true);
              }}
            />
          </View>
          <Text style={styles.iconText}>{userName}</Text>
        </View>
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
      <Modal
        animationType="slide"
        transparent={true}
        visible={openModal}
        onRequestClose={() => setOpenModal(false)}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.iconMainStyle}>
              <CancelIcon
                name="x-circle"
                size={30}
                style={styles.iconStyle}
                onPress={() => setOpenModal(false)}
              />
            </View>
            <View style={styles.modalButtonOne}>
              <TouchableOpacity
                style={[styles.button, styles.modalCloseButton]}
                onPress={() => {
                  imageUpload();
                  setOpenModal(false);
                }}>
                <Text style={styles.createButtonText}>Choose Profile</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalButtonOne}>
              <TouchableOpacity
                style={[styles.button, styles.modalCloseButton]}
                onPress={() => {
                  setImageUrl('');
                  deleteImage();
                  setOpenModal(false);
                }}>
                <Text style={styles.createButtonText}>Remove Profile</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalButtonOne}>
              <TouchableOpacity
                style={[styles.button, styles.modalCloseButton]}
                onPress={() => setOpenModal(false)}>
                <Text style={styles.createButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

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
                <Text style={{color: '#fff', fontWeight: 'bold'}}>ok</Text>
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
  modalButtonOne: {
    paddingTop: 10,
    paddingBottom: 10,
  },
  createButtonText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 15,
  },
  modalCloseButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 200,
    alignSelf: 'center',
    borderWidth: 0.7,
    borderColor: '#ccc8c8',
    justifyContent: 'center',
    marginBottom: 5,
    borderRadius: 20,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  iconStyle: {
    backgroundColor: 'gray',
    borderRadius: 100,
    color: 'white',
  },
  iconMainStyle: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    paddingRight: 10,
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
