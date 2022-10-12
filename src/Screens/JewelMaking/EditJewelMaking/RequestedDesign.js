import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  Platform,
  PermissionsAndroid,
  ActivityIndicator,
} from 'react-native';
import {Formik} from 'formik';
import {launchImageLibrary} from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Card} from 'react-native-paper';
import Api from '../../../Api';
import CancelIcon from 'react-native-vector-icons/Feather';
import RNFetchBlob from 'rn-fetch-blob';

export default function RequestedDesign(props) {
  const [imageUrl, setImageUrl] = useState();
  const [imageName, setImageName] = useState();
  const [attchtmentData, setAttachmentData] = useState([]);
  const [jewelMakingId, setJewelMakingId] = useState(
    props?.route?.params?.jewelDetails?.id,
  );
  const [imageType, setImageType] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [imagePreview, setImagePreview] = useState();
  const [role, setRole] = useState();
  const [isLoading, setIsLoading] = useState(true);

  const checkPermission = async () => {
    if (Platform === 'ios') {
      downloadImage();
    } else {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'Storage Permission Required',
            message: 'App needs access to your storage to download photos',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          downloadImage('Storage Permission Not Granted');
        } else {
          alert();
        }
      } catch (error) {
        console.warn(error);
      }
    }
  };

  const downloadImage = () => {
    let date = new Date();
    let image_URL = imagePreview;
    let ext = getExtension(image_URL);
    ext = '.' + ext[0];

    //Get Config and fs from RNFetchBlob
    const {config, fs} = RNFetchBlob;
    let PictureDir = fs.dirs.PictureDir;
    let options = {
      fileCache: true,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        path:
          PictureDir +
          '/image_' +
          Math.floor(date.getTime() + date.getSeconds() / 2) +
          ext,
        description: 'Image',
      },
    };
    config(options)
      .fetch('GET', image_URL)
      .then(res => {
        // Showing alert after successful downloading
        alert('Image Downloaded Successfully.');
      });
  };

  const getExtension = filename => {
    return /[.]/.exec(filename) ? /[^.]+$/.exec(filename) : undefined;
  };

  const getUserRole = async () => {
    const userRole = await AsyncStorage.getItem('role');
    setRole(userRole);
  };

  useEffect(() => {
    getUserRole();
    getImageDocumnet();
  }, []);

  const getImageDocumnet = async () => {
    Api.get(`/api/v1/jewel/request/design/${jewelMakingId}`).then(res => {
      const data = res?.data?.data;
      setAttachmentData(data);
      setIsLoading(false);
    });
  };

  const imageUpload = async () => {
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
        setIsLoading(true);
        const source = response.assets[0].base64;

        setImageUrl(source);
        setImageName(response.assets[0].fileName);
        setImageType(response.assets[0].type);

        Api.put('/api/v1/jewel/request/design/upload', {
          name: response.assets[0].fileName,
          image: source,
          imageType: imageType,
          jewelMakingId: jewelMakingId,
        }).then(res => {
          getImageDocumnet();
        });
      }
    });
  };
  //delete image
  const deleteImage = jewelMakingId => {
    Api.delete(`/api/v1/jewel/request/design/${jewelMakingId}`).then(res => {
      getImageDocumnet();
    });
  };
  return (
    <View style={styles.mainBody}>
      {isLoading ? (
        <View style={{flex: 1, justifyContent: 'center'}}>
          <ActivityIndicator size={38} color={'#0D59A9'} />
        </View>
      ) : (
      <ScrollView
        keyboardShouldPersistTaps="handled"
        style={{height: '90%', flex: 1, marginTop: 10}}>
        {attchtmentData.length > 0 ? (
          attchtmentData.map(list => (
            <>
              <View style={styles.imageCard}>
                <TouchableOpacity
                  onPress={() => {
                    setOpenModal(true);
                    setImagePreview(list.imageUrl);
                  }}>
                  <Image
                    source={{uri: list.imageUrl}}
                    style={styles.imageView}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.imageNameAndRemoveButton}>
                <Text name="image" style={styles.imageNameText}>
                  {list.name}
                </Text>
                {role === 'admin' || role === 'super_admin' ? (
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => deleteImage(list.id)}>
                    <Text style={styles.removeButtonText}>Remove</Text>
                  </TouchableOpacity>
                ) : null}
              </View>
            </>
          ))
        ) : (
          <View
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              height: 500,
            }}>
            <Text style={{fontWeight: 'bold', fontSize: 18}}>
             No Items To Display...!
            </Text>
          </View>
        )}
      </ScrollView>
       )}
      {role === 'admin' || role === 'super_admin' ? (
        <View style={styles.sectionStyle}>
          <TouchableOpacity
            style={styles.buttonStyle}
            activeOpacity={0.5}
            onPress={() => imageUpload()}>
            <Text style={styles.buttonTextStyle}>Upload Documents</Text>
          </TouchableOpacity>
        </View>
      ) : null}
      <Modal
        animationType="fade"
        transparent={true}
        visible={openModal}
        onRequestClose={() => setOpenModal(false)}>
        <View style={styles.centeredView}>
          <View
            style={{
              width: '100%',
              alignItems: 'center',
              padding: 20,
            }}>
            <CancelIcon
              name="x-circle"
              size={40}
              style={styles.iconStyle}
              onPress={() => setOpenModal(false)}
            />
          </View>
          <View style={styles.modalView}>
            <Image
              source={{uri: imagePreview}}
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 10,
                resizeMode: 'stretch',
              }}
            />
          </View>
          <View style={styles.sectionStyle}>
            <TouchableOpacity
              style={styles.buttonStyle}
              activeOpacity={0.5}
              onPress={checkPermission}>
              <Text style={styles.buttonTextStyle}>Download</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
    backgroundColor: 'white',
    height: '100%',
  },
  imageView: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },

  buttonStyle: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonTextStyle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  sectionStyle: {
    width: '100%',
    height: '10%',
    padding: 30,
    marginBottom: 30,
  },
  imageCard: {
    elevation: 5,
    borderRadius: 10,
    width: '85%',
    height: 200,
    alignSelf: 'center',
    marginTop: 20,
  },

  imageNameText: {
    fontWeight: '500',
    fontSize: 15,
    textAlign: 'center',
    color: '#0D59A9',
  },
  imageNameAndRemoveButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 27,
    marginRight: 28,
    marginTop: 10,
  },
  imageNameText: {
    fontWeight: '500',
    fontSize: 15,
    textAlign: 'left',
    color: '#0D59A9',
    width: '70%',
  },
  removeButton: {
    width: 100,
    backgroundColor: '#D22B2B',
    height: 35,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  removeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
  centeredView: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
    justifyContent: 'center',
  },
  modalView: {
    width: 350,
    height: 410,
    backgroundColor: '#fff',
    borderRadius: 10,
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
  iconStyle: {
    backgroundColor: 'gray',
    borderRadius: 100,
    color: 'black',
  },
});
