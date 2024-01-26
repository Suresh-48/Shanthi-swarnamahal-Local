import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Modal,
  PermissionsAndroid,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {Formik} from 'formik';
import * as yup from 'yup';
import {HelperText, Checkbox, TextInput as Input} from 'react-native-paper';
import Icon from 'react-native-vector-icons/FontAwesome';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import Api from '../../Api';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment-timezone';
import AsyncStorage from '@react-native-async-storage/async-storage';

function EditSocialMedia(props) {
  const [isId, setId] = useState(props?.route?.params?.id);
  const [isLoading, setIsLoading] = useState(false);
  const [isFB, setFB] = useState(false);
  const [isInsta, setInsta] = useState(false);
  const [isYouTube, setYouTube] = useState(false);
  const [isGoogleReview, setGoogleReview] = useState(false);
  const [imagesUrlData, setImagesUrlData] = useState([]);
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState();
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [imgData, setImgData] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [data, setData] = useState();
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState();
  const [selectedDate, setSelectedDate] = useState();
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [userRole, setUserRole] = useState('');

  //Date
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    setSelectedDate(date);
    hideDatePicker();
  };

  const validateSchema = yup.object().shape({
    name: yup.string().required('Name is Required'),
    phoneNumber: yup
      .string()
      .min(10, 'Enter valid phone number')
      .required('Phone Number is Required'),
    alternatePhoneNumber: yup
      .string()
      .min(10, 'Enter valid phone number')
      .nullable(),
  });

  const openGallery = () => {
    let options = {
      storageOptions: {
        path: 'images',
      },
      maxWidth: 1000,
      maxHeight: 1000,
      quality: 1,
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
        const nextId = imagesUrlData.length + 1;
        setImagesUrlData(prevData => [
          ...prevData,
          {
            id: nextId,
            imagePreview: imagePreview,
            source: source,
            imageType: response.assets[0].type,
          },
        ]);
        setImagePreview(imagePreview);
        setImageUrl(source);
        setImageType(response.assets[0].type);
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
          const source = response.assets[0].base64;
          const imagePreview = {
            uri: 'data:image/jpeg;base64,' + response.assets[0].base64,
          };

          const nextId = imagesUrlData.length + 1;
          setImagesUrlData(prevData => [
            ...prevData,
            {
              id: nextId,
              imagePreview: imagePreview,
              source: source,
              imageType: response.assets[0].type,
            },
          ]);

          setImagePreview(imagePreview);
          setImageUrl(source);
          setImageType(response.assets[0].type);
        }
      });
    } else {
      console.log('Camera permission denied');
    }
  };

  const handleRemoveRow = () => {
    if (deleteId) {
      setImagesUrlData(prevData =>
        prevData.filter(item => item.id !== deleteId),
      );
      setDeleteModal(false);
    } else {
      Api.patch(`/api/v1/socialmedia/delete/${isId}`, {
        imagesUrl: imgData,
      }).then(res => {
        setImagesUrlData(prevData => prevData.filter(item => item !== imgData));
        setDeleteModal(false);
      });
    }
  };

  const confirmDelete = () => {
    setOpenModal(false);
    setDeleteModal(true);
  };

  const submit = values => {
    if (values.phoneNumber === values.alternatePhoneNumber) {
      alert('Phone Number and Alternate Phone Number should not be same!');
    } else {
      setIsLoading(true);
      const convertDate = moment(
        selectedDate ? selectedDate : values?.date,
      ).format('DD MMM YYYY');
      Api.patch(`/api/v1/socialmedia/details/${isId}`, {
        fb: isFB,
        insta: isInsta,
        yt: isYouTube,
        gr: isGoogleReview,
        date: convertDate,
        name: values.name,
        Fname_Hname: values.Fname_Hname,
        phoneNumber: values.phoneNumber,
        alternatePhoneNumber: values.alternatePhoneNumber,
        remarks: values.remarks,
        paidAmount: values.paidAmount,
        imagesUrl: imagesUrlData,
      })
        .then(res => {
          if (res?.status === 201) {
            alert('Updated');
            setIsLoading(false);
            props?.navigation.goBack();
          } else {
            setIsLoading(false);
            alert('Phone Number alreay exist');
          }
        })
        .catch(error => {
          setIsLoading(false);
          if (error.response && error.response.status >= 400) {
            let errorMessage;
            const errorRequest = error.response.request;
            if (errorRequest && errorRequest.response) {
              errorMessage = JSON.parse(errorRequest.response).message;
            }
            alert('User Phone Number Already Exist!!');
          }
        });
    }
  };

  const getSocialMediaDetails = () => {
    Api.get(`/api/v1/socialmedia/details/${isId}`).then(res => {
      const data = res?.data?.data?.getOne;
      setImagesUrlData(res?.data?.data?.getOne?.imagesUrl);
      setData(data);
      setFB(data?.fb);
      setInsta(data?.insta);
      setYouTube(data?.yt);
      setGoogleReview(data?.gr);
    });
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const userRole = await AsyncStorage.getItem('role');
        setUserRole(userRole);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
    getSocialMediaDetails();
  }, []);

  return (
    <View style={styles.mainView}>
      <Formik
        enableReinitialize={true}
        initialValues={{
          name: data?.name,
          selectedDate: selectedDate ? selectedDate : data?.date,
          Fname_Hname: data?.Fname_Hname,
          phoneNumber: data?.phoneNumber?.toString(),
          alternatePhoneNumber: data?.alternatePhoneNumber?.toString(),
          remarks: data?.remarks,
          paidAmount: data?.paidAmount,
        }}
        validationSchema={validateSchema}
        onSubmit={values => submit(values)}>
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          touched,
          setFieldValue,
        }) => (
          <View style={{flex: 1, justifyContent: 'center'}}>
            {isLoading ? (
              <ActivityIndicator size={38} color={'#0D59A9'} />
            ) : (
              <ScrollView
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}>
                <View style={styles.topStyle}>
                  <KeyboardAvoidingView enabled>
                    <View style={styles.checkBoxAlign}>
                      <View
                        style={{
                          paddingBottom: 10,
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}>
                        <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                          FaceBook
                        </Text>
                        <Checkbox
                          status={isFB ? 'checked' : 'unchecked'}
                          color={'green'}
                          onPress={() => setFB(!isFB)}
                        />
                      </View>
                      <View
                        style={{
                          paddingBottom: 10,
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}>
                        <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                          Instagram
                        </Text>
                        <Checkbox
                          status={isInsta ? 'checked' : 'unchecked'}
                          color={'green'}
                          onPress={() => setInsta(!isInsta)}
                        />
                      </View>
                    </View>
                    <View style={styles.checkBoxAlign}>
                      <View
                        style={{
                          paddingBottom: 10,
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}>
                        <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                          YouTube
                        </Text>
                        <Checkbox
                          status={isYouTube ? 'checked' : 'unchecked'}
                          color={'green'}
                          onPress={() => setYouTube(!isYouTube)}
                        />
                      </View>
                      <View
                        style={{
                          paddingBottom: 10,
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}>
                        <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                          Google Review
                        </Text>
                        <Checkbox
                          status={isGoogleReview ? 'checked' : 'unchecked'}
                          color={'green'}
                          onPress={() => setGoogleReview(!isGoogleReview)}
                        />
                      </View>
                    </View>

                    <Text style={styles.label}>Date</Text>
                    <View style={styles.SectionStyle}>
                      <TouchableOpacity
                        style={styles.inputStyle}
                        onPress={showDatePicker}>
                        <IconCalendar
                          name="calendar"
                          size={22}
                          color="#0D59A9"
                        />
                        <Text
                          style={{
                            paddingLeft: 10,
                            color: 'black',
                            fontSize: 15,
                          }}>
                          {` ${
                            selectedDate
                              ? moment(selectedDate).format('DD MMM YYYY')
                              : moment(values.selectedDate).format(
                                  'DD MMM YYYY',
                                )
                          }`}
                        </Text>
                        <DateTimePickerModal
                          isVisible={isDatePickerVisible}
                          mode="date"
                          maximumDate={new Date()}
                          onConfirm={handleDateConfirm}
                          onCancel={hideDatePicker}
                          value={values.selectedDate}
                          minimumDate={
                            userRole === 'super_admin' ? null : new Date()
                          }
                        />
                      </TouchableOpacity>
                    </View>
                    <HelperText
                      type="error"
                      visible={!selectedDate ? errors.selectedDate : null}
                      style={styles.errorText}>
                      {touched.selectedDate && errors.selectedDate}
                    </HelperText>

                    <Text style={styles.label}>Name</Text>
                    <View style={styles.SectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Name"
                        name="name"
                        onChangeText={handleChange('name')}
                        onBlur={handleBlur('name')}
                        value={values.name}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.name}
                      style={styles.errorText}>
                      {touched.name && errors.name}
                    </HelperText>

                    <Text style={styles.label}>F.Name / H.Name</Text>
                    <View style={styles.SectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Fname/Hname"
                        name="Fname_Hname"
                        onChangeText={handleChange('Fname_Hname')}
                        onBlur={handleBlur('Fname_Hname')}
                        value={values.Fname_Hname}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.Fname_Hname}
                      style={styles.errorText}>
                      {touched.Fname_Hname && errors.Fname_Hname}
                    </HelperText>

                    <Text style={styles.label}>Phone Number</Text>
                    <View style={styles.SectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Phone Number"
                        name="phoneNumber"
                        onChangeText={text => {
                          // Remove commas and dots from the input
                          const cleanedText = text.replace(/[,\.]/g, '');
                          handleChange('phoneNumber')(cleanedText);
                        }}
                        onBlur={handleBlur('phoneNumber')}
                        value={values.phoneNumber}
                        keyboardType="numeric"
                        maxLength={10}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.phoneNumber}
                      style={styles.errorText}>
                      {touched.phoneNumber && errors.phoneNumber}
                    </HelperText>

                    <Text style={styles.label}> Alternate Phone Number</Text>
                    <View style={styles.SectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder=" Alternate Phone Number"
                        name="alternatePhoneNumber"
                        onChangeText={text => {
                          // Remove commas and dots from the input
                          const cleanedText = text.replace(/[,\.]/g, '');
                          handleChange('alternatePhoneNumber')(cleanedText);
                        }}
                        onBlur={handleBlur('alternatePhoneNumber')}
                        value={values.alternatePhoneNumber}
                        keyboardType="numeric"
                        maxLength={10}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.alternatePhoneNumber}
                      style={styles.errorText}>
                      {touched.alternatePhoneNumber &&
                        errors.alternatePhoneNumber}
                    </HelperText>

                    <Text style={styles.label}>Remarks</Text>
                    <View style={styles.SectionStyle}>
                      <Input
                        name="remarks"
                        onChangeText={handleChange('remarks')}
                        onBlur={handleBlur('remarks')}
                        value={values.remarks}
                        mode="outlined"
                        multiline
                        numberOfLines={5}
                        underlineColor="transparent"
                        style={styles.addressTextInput}
                        placeholder="Remarks"
                        placeholderTextColor="gray"
                        theme={{
                          roundness: 5,
                          colors: 'black',
                        }}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.remarks}
                      style={styles.errorText}>
                      {touched.remarks && errors.remarks}
                    </HelperText>

                    <View>
                      <Text style={styles.label}>Upload Image</Text>
                      <View style={styles.uploadImage}>
                        {imagesUrlData?.length === 0 ? (
                          <TouchableOpacity
                            onPress={() => {
                              setLaunchModalOpen(true);
                            }}
                            name="image"
                            style={styles.eventImage}>
                            <Icon
                              name="cloud-upload"
                              size={40}
                              color="#0D59A9"
                            />
                            <Text name="image" style={styles.eventImageText}>
                              Add Image
                            </Text>
                          </TouchableOpacity>
                        ) : (
                          <View style={styles.alignWidth}>
                            <ScrollView showsVerticalScrollIndicator={false}>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  flexWrap: 'wrap',
                                  height: '100%',
                                  justifyContent: 'center',
                                }}>
                                {imagesUrlData?.map(item => (
                                  <TouchableOpacity
                                    style={styles.touch}
                                    onPress={() => {
                                      setImgData(item);
                                      setOpenModal(true);
                                    }}>
                                    <Image
                                      source={
                                        item?.imagePreview
                                          ? item?.imagePreview
                                          : {uri: item}
                                      }
                                      style={styles.uploadImageStyle}
                                    />
                                  </TouchableOpacity>
                                ))}
                              </View>
                            </ScrollView>
                          </View>
                        )}
                      </View>
                      <View style={styles.ImgUpload}>
                        <TouchableOpacity
                          style={styles.ImgUploadButton}
                          onPress={() => {
                            setLaunchModalOpen(true);
                          }}>
                          <Text style={styles.createButtonText}>Add Image</Text>
                        </TouchableOpacity>
                      </View>
                    </View>

                    <Text style={styles.label}>Paid Amount</Text>
                    <View style={styles.SectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder=" Paid Amount"
                        name="paidAmount"
                        onChangeText={handleChange('paidAmount')}
                        onBlur={handleBlur('paidAmount')}
                        value={values.paidAmount}
                        keyboardType="numeric"
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.paidAmount}
                      style={styles.errorText}>
                      {touched.paidAmount && errors.paidAmount}
                    </HelperText>

                    <View style={styles.createSectionStyle}>
                      <TouchableOpacity
                        style={styles.createButton}
                        onPress={handleSubmit}>
                        <Text style={styles.createButtonText}>
                          Save Changes
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </KeyboardAvoidingView>
                </View>
              </ScrollView>
            )}
          </View>
        )}
      </Formik>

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

      <Modal
        animationType="fade"
        transparent={true}
        visible={openModal}
        onRequestClose={() => setOpenModal(false)}>
        <View style={styles.imgCenteredView}>
          <View style={styles.imgModalView}>
            <Image
              source={
                imgData?.imagePreview ? imgData?.imagePreview : {uri: imgData}
              }
              style={styles.empDoc}
            />
          </View>
          <View
            style={{
              marginTop: 50,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setOpenModal(false)}>
              <Text style={styles.imageUpload}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => {
                confirmDelete();
                setDeleteId(imgData?.id);
              }}>
              <Text style={styles.imageUpload}>Delete Image</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={deleteModal}
        onRequestClose={() => setDeleteModal(false)}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={{fontSize: 16, padding: 10}}>
              Are you sure want to Delete?
            </Text>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 100,
                  height: 40,
                  borderRadius: 5,
                  backgroundColor: 'gray',
                  margin: 5,
                }}
                onPress={() => {
                  setDeleteModal(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 100,
                  height: 40,
                  borderRadius: 5,
                  backgroundColor: '#D22B2B',
                  margin: 5,
                }}
                onPress={() => handleRemoveRow()}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Ok</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default EditSocialMedia;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topStyle: {marginTop: 10},
  checkBoxAlign: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    paddingRight: 10,
    paddingBottom: 10,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
  addressTextInput: {
    width: '100%',
  },
  uploadImage: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingBottom: 0,
    paddingTop: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  eventImage: {
    width: '100%',
    height: 150,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    borderColor: 'gray',
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  eventImageText: {
    justifyContent: 'center',
    alignSelf: 'center',
    color: 'gray',
    padding: 10,
  },
  alignWidth: {width: '100%', height: 190, borderWidth: 1, borderRadius: 5},
  uploadImageStyle: {
    width: '100%',
    padding: 15,
    height: '100%',
    borderRadius: 5,
  },
  ImgUpload: {
    width: '100%',
    padding: 20,
    alignItems: 'flex-end',
  },
  ImgUploadButton: {
    backgroundColor: '#0D59A9',
    width: '50%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  centeredViewAudio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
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
  imgModalView: {
    width: 300,
    height: 300,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 5,
  },
  imgCenteredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.98,
  },
  imageUpload: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
  removeButton: {
    width: 120,
    backgroundColor: '#D22B2B',
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    marginLeft: 10,
  },
  empDoc: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    resizeMode: 'stretch',
  },
  touch: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 5,
    width: '27%',
    height: 80,
    elevation: 9,
    margin: '2%',
  },
  cancelButton: {
    width: 120,
    backgroundColor: '#0D59A9',
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    marginRight: 10,
  },
  createSectionStyle: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingTop: 0,
    paddingBottom: 10,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  createButton: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
});
