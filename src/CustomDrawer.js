import React, {useState} from 'react';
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
import CancelIcon from 'react-native-vector-icons/Feather';
import {Avatar} from 'react-native-paper';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';

const CustomDrawer = props => {
  const [openModal, setOpenModal] = useState(false);
  const [imageuri, setImageuri] = useState('');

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
        const source = {
          uri: 'data:image/jpeg;base64,' + response.assets[0].base64,
        };
        setImageuri(source);
        setOpenModal(false);
      }
    });
  };

  return (
    <View style={{flex: 1, backgroundColor: '#c8c9ca'}}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{backgroundColor: '#c8c9ca'}}>
        <View
          style={{
            borderBottomWidth: 1,
            color: 'black',
            justifyContent: 'center',
            alignItems: 'center',
            alignSelf: 'center',
            width: '100%',
            padding: 10,
          }}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              alignSelf: 'center',
              width: '100%',
            }}>
            {imageuri === '' ? (
              <Avatar.Text
                size={126}
                label={
                  'dhuruvan'.toUpperCase().substring(0, 1) +
                  'vikram'.toUpperCase().substring(0, 1)
                }
                style={{
                  height: 130,
                  width: 130,
                  borderRadius: 65,
                  marginBottom: 10,
                  borderColor: 'white',
                  borderWidth: 2,
                  backgroundColor: '#c8c9ca',
                }}
              />
            ) : (
              <Avatar.Image
                source={imageuri}
                size={126}
                style={{
                  height: 130,
                  width: 130,
                  borderRadius: 65,
                  marginBottom: 10,
                  borderColor: 'white',
                  borderWidth: 2,
                  backgroundColor: '#c8c9ca',
                }}
              />
            )}
            <View
              style={{
                width: 180,
                justifyContent: 'center',
                alignItems: 'center',
                marginLeft: 70,
              }}>
              <EditIcon
                name="pencil-circle"
                size={30}
                style={{
                  marginTop: -45,
                  backgroundColor: 'white',
                  borderRadius: 100,
                }}
                color="black"
                onPress={() => {
                  setOpenModal(true);
                }}
              />
            </View>
            <Text
              style={{
                color: 'black',
                fontSize: 18,
                fontFamily: 'Roboto-Medium',
                fontWeight: 'bold',
              }}>
              Dhuruvan Vikram
            </Text>
          </View>
        </View>
        <View style={{flex: 1, paddingTop: 10}}>
          <DrawerItemList {...props} />
        </View>
      </DrawerContentScrollView>
      <View style={{padding: 20, borderTopWidth: 1, borderTopColor: 'black'}}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <EditIcon name="location-exit" size={22} color="black" />
          <TouchableOpacity style={{padding: 15}}>
            <Text
              style={{
                fontSize: 16,
                fontFamily: 'Roboto-Medium',
                marginLeft: -5,
                color: 'black',
                fontWeight: 'bold',
              }}>
              Log Out
            </Text>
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
                onPress={() => imageUpload()}>
                <Text style={styles.createButtonText}>Choose Profile</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalButtonOne}>
              <TouchableOpacity
                style={[styles.button, styles.modalCloseButton]}
                onPress={() => {
                  setImageuri('');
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
    </View>
  );
};
export default CustomDrawer;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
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
});
