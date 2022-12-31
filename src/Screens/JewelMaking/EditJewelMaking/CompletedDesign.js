import React, {useEffect, useState, useRef} from 'react';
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
  Pressable,
  RefreshControl,
} from 'react-native';
import {HelperText, TextInput as Input} from 'react-native-paper';
import {launchImageLibrary, launchCamera} from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from '../../../Api';
import CancelIcon from 'react-native-vector-icons/Feather';
import RNFetchBlob from 'rn-fetch-blob';
import AudioRecorderPlayer, {
  AVEncoderAudioQualityIOSType,
  AVEncodingOption,
  AudioEncoderAndroidType,
  AudioSet,
  AudioSourceAndroidType,
} from 'react-native-audio-recorder-player';
import Pause from 'react-native-vector-icons/FontAwesome';
import Triangle from 'react-native-vector-icons/Entypo';
import {useIsFocused} from '@react-navigation/native';
import Send from 'react-native-vector-icons/MaterialCommunityIcons';

export default function CompletedDesign(props) {
  const [imageUrl, setImageUrl] = useState();
  const [imageName, setImageName] = useState();
  const [attachtmentData, setAttachmentData] = useState([]);
  const [jewelMakingId, setJewelMakingId] = useState(
    props?.route?.params?.jewelDetails?.id,
  );
  const [imageType, setImageType] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [imagePreview, setImagePreview] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [role, setRole] = useState();
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [recordTime, SetRecordTime] = useState('00:00:00');
  const [isPlay, setIsPlay] = useState(true);
  const [isPause, setIsPause] = useState(false);
  const [isResume, setIsResume] = useState(false);
  const [audioResult, setAudioResult] = useState('');
  const [completeDesignId, setCompleteDesignId] = useState('');
  const [isRecordPlay, setIsRecordPlay] = useState(true);
  const [isRecordPause, setIsRecordPause] = useState(false);
  const [isRecordResume, setIsRecordResume] = useState(false);
  const [openAudioModal, setOpenAudioModal] = useState(false);
  const [recordIndex, setRecordIndex] = useState('');
  const [playIndex, setPlayIndex] = useState('');
  const [playTime, setPlayTime] = useState('00:00:00');
  const [duration, setDuration] = useState('00:00:00');
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState('');
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [remarks, setRemarks] = useState('');
  const [remarksIndex, setRemarksIndex] = useState('');
  const [openRemarks, setOpenRemarks] = useState(false);
  const [remarksDetails, setRemarksDetails] = useState('');
  const [msg, setMsg] = useState(false);
  const [refreshScreen, setRefreshScreen] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const isFocused = useIsFocused();

  const audioRecorderPlayer = useRef(new AudioRecorderPlayer()).current;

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

  const onStartRecord = async (item, index) => {
    onStopPlay();
    setRecordIndex(index);
    setCompleteDesignId(item.id);
    setIsPlay(false);
    setIsPause(true);
    const dirs = RNFetchBlob.fs.dirs;
    const path = Platform.select({
      ios: 'hello.m4a',
      android: `${dirs.CacheDir}/hello.mp3`,
    });
    const audioSet = {
      AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
      AudioSourceAndroid: AudioSourceAndroidType.MIC,
      AVEncoderAudioQualityKeyIOS: AVEncoderAudioQualityIOSType.high,
      AVNumberOfChannelsKeyIOS: 2,
      AVFormatIDKeyIOS: AVEncodingOption.aac,
    };
    const uri = await audioRecorderPlayer.startRecorder(path, audioSet);
    setAudioResult(uri);
    audioRecorderPlayer.addRecordBackListener(e => {
      setRecordSeconds(e.currentPosition);
      SetRecordTime(audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)));
    });
  };
  const onPauseRecord = async () => {
    setIsPause(false);
    setIsResume(true);
    await audioRecorderPlayer.pauseRecorder();
  };
  const onResumeRecord = async () => {
    setIsPause(true);
    setIsResume(false);
    await audioRecorderPlayer.resumeRecorder();
  };

  const onSendRecord = async () => {
    setIsPlay(true);
    const result = await audioRecorderPlayer.stopRecorder();
    audioRecorderPlayer.removeRecordBackListener();
    setRecordSeconds(0);
    SetRecordTime('00:00:00');
    setAudioResult(result);
    fetchAudio();
  };

  const onCancelRecord = async () => {
    setIsPlay(true);
    const result = await audioRecorderPlayer.stopRecorder();
    audioRecorderPlayer.removeRecordBackListener();
    setRecordSeconds(0);
    SetRecordTime('00:00:00');
    setAudioResult('');
  };

  const onStartPlay = async (item, index) => {
    audioRecorderPlayer.stopPlayer();
    audioRecorderPlayer.removePlayBackListener();
    onCancelRecord();
    setPlayIndex(index);
    setIsRecordPlay(false);
    setIsRecordPause(true);
    const uri = item.audioFile;
    const msg = await audioRecorderPlayer.startPlayer(uri);
    audioRecorderPlayer.setVolume(1.0);
    audioRecorderPlayer.addPlayBackListener(e => {
      if (e.currentPosition === e.duration) {
        setIsRecordPlay(true);
      }
      setPlayTime(audioRecorderPlayer.mmssss(Math.floor(e.currentPosition)));
      setDuration(audioRecorderPlayer.mmssss(Math.floor(e.duration)));
    });
  };

  const onPausePlay = async (item, index) => {
    setIsRecordPause(false);
    setIsRecordResume(true);
    audioRecorderPlayer.pausePlayer();
  };

  const onResumePlay = async (item, index) => {
    setIsRecordResume(false);
    setIsRecordPause(true);
    audioRecorderPlayer.resumePlayer();
  };

  const onStopPlay = async (item, index) => {
    setIsRecordPlay(true);
    audioRecorderPlayer.stopPlayer();
    audioRecorderPlayer.removePlayBackListener();
    setPlayTime('00:00:00');
    setDuration('00:00:00');
  };

  const fetchAudio = async () => {
    setIsLoading(true);
    const data = new FormData();
    data.append('completeDesignId', completeDesignId);
    data.append('fileUpload', {
      name: 'audio.mp3',
      type: 'audio/mpeg',
      uri: audioResult,
      completeDesignId: completeDesignId,
    });
    Api.post("api/v1/jewel/complete/design/audio/upload/",data,
    {  
     headers: {
         accept: 'application/json',
         'content-type': 'multipart/form-data',
         },
     params:{
      completeDesignId: completeDesignId
     }
   }).then(res => {
     getImageDocumnet();
     setIsLoading(false);
   });

    await fetch(
      `https://shanthi-node.el.r.appspot.com/api/v1/jewel/complete/design/audio/upload/${completeDesignId}`,
      {
        method: 'post',
        body: data,
        headers: {
          accept: 'application/json',
          'content-type': 'multipart/form-data',
        },
      },
    ).then(res => {
      getImageDocumnet();
      setIsLoading(false);
    });
  };

  const getImageDocumnet = async () => {
    Api.get(`/api/v1/jewel/complete/design/${jewelMakingId}`).then(res => {
      const data = res?.data?.data;
      setAttachmentData(data);
      setRefreshScreen(data.length + 1)
      setIsLoading(false);
      setRefreshing(false);
    });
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

        Api.put('/api/v1/jewel/complete/design/upload', {
          name: response.assets[0].fileName,
          image: source,
          imageType: response.assets[0].type,
          jewelMakingId: jewelMakingId,
        }).then(res => {
          Api.get(`/api/v1/jewel/complete/design/${jewelMakingId}`).then(res => {
            const data = res?.data?.data;
            setAttachmentData(data);
            setRefreshScreen(data.length + 1)
            setIsLoading(false);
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
          const source = response.assets[0].base64;

          setImageUrl(source);
          setImageName(response.assets[0].fileName);
          setImageType(response.assets[0].type);

          Api.put('/api/v1/jewel/complete/design/upload', {
            name: response.assets[0].fileName,
            image: source,
            imageType: response.assets[0].type,
            jewelMakingId: jewelMakingId,
          }).then(res => {
            Api.get(`/api/v1/jewel/complete/design/${jewelMakingId}`).then(res => {
              const data = res?.data?.data;
              setAttachmentData(data);
              setRefreshScreen(data.length + 1)
              setIsLoading(false);
            });
          });
        }
      });
    } else {
      console.log('Camera permission denied');
    }
  };

  const onSendRemarks = e => {
    setIsLoading(true);
    const completedDesignId = e.id;
    Api.post(
      `/api/v1/jewel/complete/design/remark/upload/${completedDesignId}`,
      {
        remarks: remarks,
      },
    ).then(res => {
      getImageDocumnet();
      setMsg(false);
      alert('Message Sent Successfully!!');
      setIsLoading(false);
    });
  };

  //delete image
  const deleteImage = jewelMakingId => {
    setIsLoading(true);
    Api.delete(`/api/v1/jewel/complete/design/${jewelMakingId}`).then(res => {
      getImageDocumnet();
      setIsLoading(false);
    });
  };

  useEffect(() => {
    if (isFocused) {
      getUserRole();
      getImageDocumnet();
    }
    return () => {
      setIsLoading(true);
    };
  }, [isFocused, refreshScreen]);
  return (
    <View style={styles.mainBody}>
      {isLoading ? (
        <View style={{flex: 1, justifyContent: 'center'}}>
          <ActivityIndicator size={38} color={'#0D59A9'} />
        </View>
      ) : (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          style={{height: '90%', flex: 1}}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                getImageDocumnet();
              }}
              colors={['#0D59A9']}
              progressBackgroundColor="#fff"
            />
          }>
          {attachtmentData?.length > 0 ? (
            attachtmentData?.map((list, index) => (
              <View
                style={{
                  backgroundColor: '#fff',
                  margin: 10,
                  borderRadius: 5,
                  elevation: 6,
                  flex: 1,
                }}>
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

                <View style={{padding: 20}}>
                  <Text style={styles.label}>Remarks</Text>
                  <View
                    style={
                      role !== 'aachari'
                        ? styles.createSectionStyleDis
                        : styles.createSectionStyle
                    }>
                    <Pressable
                      onPress={() => {
                        setOpenRemarks(role === 'aachari' ? false : true);
                        setRemarksDetails(list?.remarks);
                      }}
                      style={{width: '82%'}}>
                      <Input
                        name="remarks"
                        onChangeText={e => {
                          setMsg(true);
                          setRemarks(e);
                          setRemarksIndex(index);
                        }}
                        value={
                          msg ? remarksIndex === index && remarks : list.remarks
                        }
                        multiline
                        numberOfLines={5}
                        underlineColor="transparent"
                        style={
                          role !== 'aachari'
                            ? styles.addressTextInputDis
                            : styles.addressTextInput
                        }
                        placeholder="Remarks"
                        placeholderTextColor="gray"
                        theme={{
                          roundness: 5,
                          colors: 'black',
                        }}
                        disabled={role === 'aachari' ? false : true}
                      />
                    </Pressable>
                    {role === 'aachari' ? (
                      <View
                        style={{
                          width: '18%',
                          height: '100%',
                          alignItems: 'center',
                          justifyContent: 'flex-end',
                        }}>
                        <TouchableOpacity onPress={() => onSendRemarks(list)}>
                          <Send
                            name="send-circle"
                            size={50}
                            color={'#0D59A9'}
                          />
                        </TouchableOpacity>
                      </View>
                    ) : null}
                  </View>
                </View>

                <View style={styles.imageNameAndRemoveButton}>
                  {role === 'aachari' ? (
                    <View
                      style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <View
                        style={{
                          flexDirection: 'row',
                          padding:
                            audioResult && recordIndex === index ? 5 : 10,
                          paddingTop: 0,
                          paddingBottom: 0,
                        }}>
                        <TouchableOpacity
                          key={index}
                          onPress={() =>
                            isPlay
                              ? onStartRecord(list, index)
                              : isPause && recordIndex === index
                              ? onPauseRecord(list, index)
                              : isResume && recordIndex === index
                              ? onResumeRecord(list, index)
                              : onStartRecord(list, index)
                          }
                          style={{
                            backgroundColor: '#0D59A9',
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 50,
                            borderRadius: 30,
                            height: 40,
                            marginRight:
                              audioResult && recordIndex === index ? 5 : 0,
                          }}>
                          {isPlay ? (
                            <Pause
                              name="microphone"
                              color={'white'}
                              size={20}
                            />
                          ) : isPause && recordIndex === index ? (
                            <Pause name="pause" color={'white'} size={13} />
                          ) : isResume && recordIndex === index ? (
                            <Pause
                              name="microphone"
                              color={'white'}
                              size={20}
                            />
                          ) : (
                            <Pause
                              name="microphone"
                              color={'white'}
                              size={20}
                            />
                          )}
                        </TouchableOpacity>
                        {audioResult && recordIndex === index ? (
                          <TouchableOpacity
                            onPress={() => {
                              recordIndex === index ? onPauseRecord() : null;
                              recordIndex === index
                                ? setOpenAudioModal(true)
                                : null;
                            }}
                            style={{
                              backgroundColor: '#D22B2B',
                              flexDirection: 'row',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: 50,
                              borderRadius: 30,
                              height: 40,
                            }}>
                            <Pause name="square" color={'white'} size={13} />
                          </TouchableOpacity>
                        ) : null}
                      </View>
                      <View>
                        <Text style={{fontWeight: '500', fontSize: 12}}>
                          {recordIndex === index ? recordTime : '00:00:00'}
                        </Text>
                      </View>
                    </View>
                  ) : null}
                  {list.audioFile ? (
                    <View
                      style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <View
                        style={{
                          flexDirection: 'row',
                          paddingTop: 0,
                          paddingBottom: 0,
                        }}>
                        <TouchableOpacity
                          onPress={() =>
                            isRecordPlay
                              ? onStartPlay(list, index)
                              : isRecordPause && playIndex === index
                              ? onPausePlay(list, index)
                              : isRecordResume && playIndex === index
                              ? onResumePlay(list, index)
                              : onStartPlay(list, index)
                          }
                          style={{
                            backgroundColor: '#50C878',
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 50,
                            borderRadius: 30,
                            height: 40,
                            marginRight: 5,
                          }}>
                          {isRecordPlay ? (
                            <Triangle
                              name="triangle-right"
                              color={'white'}
                              size={25}
                            />
                          ) : isRecordPause && playIndex === index ? (
                            <Pause name="pause" color={'white'} size={13} />
                          ) : isRecordResume && playIndex === index ? (
                            <Triangle
                              name="triangle-right"
                              color={'white'}
                              size={25}
                            />
                          ) : (
                            <Triangle
                              name="triangle-right"
                              color={'white'}
                              size={25}
                            />
                          )}
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() =>
                            playIndex === index ? onStopPlay(list, index) : null
                          }
                          style={{
                            backgroundColor: 'gray',
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 50,
                            borderRadius: 30,
                            height: 40,
                            marginRight:
                              audioResult && recordIndex === index ? 3 : 10,
                          }}>
                          <Pause name="square" color={'white'} size={13} />
                        </TouchableOpacity>
                      </View>
                      <View style={{width: '100%'}}>
                        <Text style={{fontWeight: '500', fontSize: 12}}>
                          {playIndex === index
                            ? `${playTime}/${duration}`
                            : `${'00:00:00'}/${'00:00:00'}`}
                        </Text>
                      </View>
                    </View>
                  ) : null}
                  {role === 'aachari' ? (
                    <TouchableOpacity
                      style={styles.removeButton}
                      onPress={() => {
                        setDeleteId(list.id);
                        setOpenDeleteModal(true);
                      }}>
                      <Text style={styles.removeButtonText}>Remove</Text>
                    </TouchableOpacity>
                  ) : null}
                </View>
              </View>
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
      {role === 'aachari' ? (
        <View style={styles.sectionStyle}>
          <TouchableOpacity
            style={styles.buttonStyle}
            activeOpacity={0.5}
            onPress={() => setLaunchModalOpen(true)}>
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

      <Modal animationType="slide" transparent={true} visible={openAudioModal}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={{color: 'black', fontSize: 18, fontWeight: 'bold'}}>
              Are you sure want to send Audio ?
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
                  setOpenAudioModal(false);
                  onCancelRecord();
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#0D59A9',
                  borderRadius: 10,
                  margin: 30,
                  marginLeft: 10,
                  marginBottom: 0,
                }}
                onPress={() => {
                  setOpenAudioModal(false);
                  onSendRecord();
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Ok</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal animationType="slide" transparent={true} visible={openDeleteModal}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={{color: 'black', fontSize: 18, fontWeight: 'bold'}}>
              Are you sure want to Remove Image ?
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
                  marginBottom: 0,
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

      <Modal animationType="slide" transparent={true} visible={openRemarks}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <ScrollView>
              <Text style={{color: 'black', fontSize: 16}}>
                {remarksDetails ? remarksDetails : '_'}
              </Text>
            </ScrollView>
            <TouchableOpacity
              style={{
                width: 80,
                height: 40,
                backgroundColor: '#0D59A9',
                margin: 20,
                marginBottom: 0,
                borderRadius: 5,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={() => setOpenRemarks(false)}>
              <Text style={{color: '#fff', fontWeight: 'bold'}}>Ok</Text>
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
    fontSize: 15,
    fontWeight: 'bold',
  },

  sectionStyle: {
    width: '100%',
    padding: 30,
    paddingTop: 10,
    paddingBottom: 10,
  },
  imageCard: {
    elevation: 5,
    borderRadius: 10,
    width: '90%',
    height: 200,
    alignSelf: 'center',
    marginTop: 20,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    color: '#0D59A9',
  },
  imageNameText: {
    fontWeight: '500',
    fontSize: 15,
    textAlign: 'center',
    color: '#0D59A9',
  },
  imageNameAndRemoveButton: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 0,
    margin: 10,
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
  createSectionStyle: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    height: 140,
    borderWidth: 1,
    borderRadius: 5,
  },
  createSectionStyleDis: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    height: 140,
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: '#dddddd',
  },
  addressTextInput: {
    width: '100%',
    backgroundColor: '#fff',
  },
  addressTextInputDis: {
    width: '100%',
    backgroundColor: '#dddddd',
  },
});
