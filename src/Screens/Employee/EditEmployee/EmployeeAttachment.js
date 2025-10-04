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
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import Api from '../../../Api';
import CancelIcon from 'react-native-vector-icons/Feather';
import RNFetchBlob from 'rn-fetch-blob';

export default function EmployeeAttachment(props) {
  const [imageUrl, setImageUrl] = useState();
  const [imageName, setImageName] = useState();
  const [attchtmentData, setAttachmentData] = useState([]);
  const [employeeId, setEmployeeId] = useState(
    props?.route?.params.employeeDetails?.id,
  );
  const [imageType, setImageType] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [imagePreview, setImagePreview] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState('');
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [userRole, setUserRole] = useState(props?.route?.params?.userRole);
  const [dataAccess, setDataAccess] = useState(
    props?.route?.params?.dataAccess,
  );

  const isPermission =
    userRole === 'super_admin' ||
    dataAccess[0]?.empAttachmentsCreate ||
    dataAccess[0].empAttachmentsDelete
      ? true
      : false;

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

  const getKycDocument = async () => {
    Api.get(`api/v1/employee/attachment/${employeeId}`).then(res => {
      setAttachmentData(res.data.data);
      setIsLoading(false);
      setRefreshing(false);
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
          const source = response.assets[0].base64;

          setImageUrl(source);
          setImageName(response.assets[0].fileName);
          setImageType(response.assets[0].type);

          Api.post('/api/v1/employee/attachment/upload', {
            name: response.assets[0].fileName,
            image: source,
            imageType: response.assets[0].type,
            userId: employeeId,
          }).then(res => {
            setShowMessage();
          });
        }
      });
    } else {
      console.log('Camera permission denied');
    }
  };

  const openGallery = async () => {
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
        const source = response.assets[0].base64;

        setImageUrl(source);
        setImageName(response.assets[0].fileName);
        setImageType(response.assets[0].type);

        Api.post('/api/v1/employee/attachment/upload', {
          name: response.assets[0].fileName,
          image: source,
          imageType: response.assets[0].type,
          userId: employeeId,
        }).then(res => {
          setShowMessage();
        });
      }
    });
  };

  const setShowMessage = () => {
    setIsLoading(true);
    setTimeout(() => {
      getKycDocument();
    }, 1000);
  };

  //delete image
  const deleteImage = imageId => {
    setIsLoading(true);
    Api.delete(`api/v1/employee/attachment/${imageId}`).then(res => {
      getKycDocument();
      setIsLoading(false);
    });
  };

  useEffect(() => {
    getKycDocument();
  }, []);

  return (
    <View style={styles.mainBody}>
      {userRole === 'super_admin' ||
      dataAccess[0]?.empAttachmentsView ||
      dataAccess[0]?.empAttachmentsCreate ||
      dataAccess[0].empAttachmentsDelete ? (
        isLoading ? (
          <View style={{flex: 1, justifyContent: 'center'}}>
            <ActivityIndicator size={38} color={'#0D59A9'} />
          </View>
        ) : (
          <View style={{flex: 1}}>
            <View style={{height: '90%', flex: 1, marginTop: 10}}>
              <ScrollView
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={() => {
                      setRefreshing(true);
                      getKycDocument();
                    }}
                    colors={['#0D59A9']}
                    progressBackgroundColor="#fff"
                  />
                }>
                {attchtmentData?.length > 0 ? (
                  attchtmentData?.map(list => (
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
                          disabled={
                            userRole === 'super_admin' ||
                            dataAccess[0]?.empAttachmentsDelete
                              ? false
                              : true
                          }
                          style={[
                            styles.removeButton,
                            {
                              backgroundColor:
                                userRole === 'super_admin' ||
                                dataAccess[0]?.empAttachmentsDelete
                                  ? '#D22B2B'
                                  : 'gray',
                            },
                          ]}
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
                    <Text style={styles.noText}>No Items To Display...!</Text>
                  </View>
                )}
              </ScrollView>
            </View>
            <View style={styles.sectionStyle}>
              <TouchableOpacity
                disabled={
                  userRole === 'super_admin' ||
                  dataAccess[0]?.empAttachmentsCreate
                    ? false
                    : true
                }
                style={[
                  styles.buttonStyle,
                  {
                    backgroundColor:
                      userRole === 'super_admin' ||
                      dataAccess[0]?.empAttachmentsCreate
                        ? '#0D59A9'
                        : 'gray',
                  },
                ]}
                activeOpacity={0.5}
                onPress={() => setLaunchModalOpen()}>
                <Text style={styles.buttonTextStyle}>Upload Documents</Text>
              </TouchableOpacity>
            </View>
          </View>
        )
      ) : (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text>No Permission!</Text>
        </View>
      )}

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
  noText: {fontWeight: 'bold', fontSize: 20},
  noItem: {
    height: 300,
    alignItems: 'center',
    justifyContent: 'flex-end',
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
