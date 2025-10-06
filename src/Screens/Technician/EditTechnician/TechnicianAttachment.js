import React, {useEffect, useState} from 'react';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Image,
  Modal,
  Platform,
  PermissionsAndroid,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import {Formik} from 'formik';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Card} from 'react-native-paper';
import Api from '../../../Api';
import CancelIcon from 'react-native-vector-icons/Feather';
import RNFetchBlob from 'rn-fetch-blob';

export default function TechnicianAttachment(props) {
  const [imageUrl, setImageUrl] = useState();
  const [imageName, setImageName] = useState();
  const [attchtmentData, setAttachmentData] = useState([]);
  const [technicianId, setTechnicianId] = useState(
    props?.route?.params?.techData?.id,
  );
  const [imageType, setImageType] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [imagePreview, setImagePreview] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [deleteId, setDeleteId] = useState('');
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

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

  useEffect(() => {
    getKycDocument();
  }, []);

  const getKycDocument = async () => {
    Api.get(`api/v1/technician/attachment/${technicianId}`).then(res => {
      setAttachmentData(res.data.data);
      setIsLoading(false);
      setRefreshing(false);
    });
  };

  const openGallery = async () => {
    const userId = await AsyncStorage.getItem('userId');
    let options = {
      storageOptions: {
        path: 'images',
      },
      maxWidth: 1000,
      maxHeight: 1000,
      quality: 0.8,
      includeBase64: true,
    };
    launchImageLibrary(options, response => {
      if (response.didCancel) {
        null;
      } else {
        setIsLoading(true);
        const userId = technicianId;
        const source = response.assets[0].base64;
        setImageUrl(source);
        setImageName(response.assets[0].fileName);
        setImageType(response.assets[0].type);

        Api.post('/api/v1/technician/attachment/upload', {
          name: response.assets[0].fileName,
          image: source,
          imageType: response.assets[0].type,
          userId: technicianId,
        }).then(res => {
          const technicianAttachmentId = res?.data?.attachmentData?.id;
          setShowMessage();
          Api.put(`api/v1/technician/${userId}`, {
            technicianAttachmentId: technicianAttachmentId,
          });
        });
      }
    });
  };

  const openCamera = async () => {
    const grantedcamera = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: 'App Camera Permission',
        message: 'App needs access to your camera ',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    const grantedstorage = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      {
        title: 'App Camera Permission',
        message: 'App needs access to your camera ',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    if (
      grantedcamera === PermissionsAndroid.RESULTS.GRANTED &&
      grantedstorage === PermissionsAndroid.RESULTS.GRANTED
    ) {
      let options = {
        storageOptions: {
          path: 'images',
        },
        maxWidth: 1000,
        maxHeight: 1000,
        quality: 0.8,
        includeBase64: true,
      };
      launchCamera(options, response => {
        if (response.didCancel) {
          null;
        } else {
          setIsLoading(true);
          const userId = technicianId;
          const source = response.assets[0].base64;
          setImageUrl(source);
          setImageName(response.assets[0].fileName);
          setImageType(response.assets[0].type);

          Api.post('/api/v1/technician/attachment/upload', {
            name: response.assets[0].fileName,
            image: source,
            imageType: response.assets[0].type,
            userId: technicianId,
          }).then(res => {
            const technicianAttachmentId = res?.data?.attachmentData?.id;
            setShowMessage();
            Api.put(`api/v1/technician/${userId}`, {
              technicianAttachmentId: technicianAttachmentId,
            });
          });
        }
      });
    } else {
      console.log('Camera permission denied');
    }
  };

  const setShowMessage = () => {
    setIsLoading(true);
    setTimeout(() => {
      getKycDocument();
    }, 1000);
  };

  //delete image
  const deleteImage = imageId => {
    Api.delete(`api/v1/technician/attachment/${imageId}`).then(res => {
      getKycDocument();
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
          showsVerticalScrollIndicator={false}
          style={{height: '90%', flex: 1, marginTop: 10}}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                getKycDocument();
              }}
            />
          }>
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
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => {
                      setOpenDeleteModal(true);
                      setDeleteId(list.id);
                    }}>
                    <Text style={styles.removeButtonText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              </>
            ))
          ) : (
            <View style={styles.noItem}>
              <Text style={{fontWeight: 'bold', fontSize: 18}}>
                Image Documents Yet To Be Created...!
              </Text>
            </View>
          )}
        </ScrollView>
      )}
      <View style={styles.sectionStyle}>
        <TouchableOpacity
          style={styles.buttonStyle}
          activeOpacity={0.5}
          onPress={() => setLaunchModalOpen(true)}>
          <Text style={styles.buttonTextStyle}>Upload Billing</Text>
        </TouchableOpacity>
      </View>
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
            <Image source={{uri: imagePreview}} style={styles.empDoc} />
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

      <Modal animationType="slide" transparent={true} visible={openDeleteModal}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={{color: 'black', fontSize: 18, fontWeight: 'bold'}}>
              Are you sure want to Delete Image ?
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
                }}
                onPress={() => {
                  setOpenDeleteModal(false);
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
                }}
                onPress={() => {
                  setOpenDeleteModal(false);
                  deleteImage(deleteId);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={launchModalOpen}
        onRequestClose={() => setLaunchModalOpen(false)}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <View style={{alignItems: 'center'}}>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'gray',
                  borderRadius: 10,
                  margin: 10,
                }}
                onPress={() => {
                  openCamera();
                  setLaunchModalOpen(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Camera</Text>
              </TouchableOpacity>
              <Text style={{fontWeight: 'bold'}}>OR</Text>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#0D59A9',
                  borderRadius: 10,
                  margin: 10,
                }}
                onPress={() => {
                  openGallery();
                  setLaunchModalOpen(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Gallery</Text>
              </TouchableOpacity>
            </View>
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
  empDoc: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    resizeMode: 'stretch',
  },
  noItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 500,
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
    fontSize: 15,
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
    justifyContent: 'center',
    opacity: 0.9,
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
