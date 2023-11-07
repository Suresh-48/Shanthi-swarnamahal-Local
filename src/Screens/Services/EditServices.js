import React, {useEffect, useState} from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  TouchableOpacity,
  Text,
  TextInput,
  Modal,
  Image,
  PermissionsAndroid,
  ActivityIndicator,
} from 'react-native';
import {Formik} from 'formik';
import * as yup from 'yup';
import Icon from 'react-native-vector-icons/FontAwesome';
import {HelperText, TextInput as Input} from 'react-native-paper';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import {Dropdown} from 'react-native-element-dropdown';
import Api from '../../Api';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

function EditServices(props) {
  const [serviceTableId, setServiceTableId] = useState(
    props?.route?.params?.id,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [serviceImagesData, setServiceImagesData] = useState([]);
  const [serviceDetails, setServiceDetails] = useState([]);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [servicesDate, setServicesDate] = useState();
  const [agencyId, setAgencyId] = useState();
  const [data, setData] = useState([]);
  const [isNextDueDatePickerVisible, setNextDueDatePickerVisibility] =
    useState(false);
  const [serviceNextDueDate, setServiceNextDueDate] = useState();
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [imgData, setImgData] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [deleteId, setDeleteId] = useState();
  const [deleteModal, setDeleteModal] = useState(false);
  const [userRole, setUserRole] = useState('');

  const validateSchema = yup.object().shape({
    agencyName: yup.string().required('Agency Name is Required'),
    technicianName: yup.string().required('Technician Name is Required'),
    services: yup.string().required('Services is Required'),
  });

  const getSingleServiceData = () => {
    Api.get(`/api/v1/services/get/single/${serviceTableId}`).then(res => {
      const data = res?.data?.data;
      setServiceImagesData(res?.data?.data?.serviceImages);
      setServiceDetails(data);
      setIsLoading(false);
    });
  };

  const updateService = values => {
    setIsLoading(true);
    Api.patch(`/api/v1/services/get/single/${serviceTableId}`, {
      servicesDate: servicesDate ? servicesDate : values.servicesDate,
      technicianName: values.technicianName,
      services: values.services,
      paidAmount: values.paidAmount,
      nextDueDate: serviceNextDueDate ? serviceNextDueDate : values.nextDueDate,
      remarks: values.remarks,
      serviceImages: serviceImagesData,
    }).then(res => {
      props.navigation.navigate('services_list');
      setIsLoading(false);
      if (res?.status === 201) {
        alert('Updated');
      }
    });
  };

  //Date
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const handleDateConfirm = date => {
    setServicesDate(date);
    hideDatePicker();
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  //Next Due Date
  const showNextDueDatePicker = () => {
    setNextDueDatePickerVisibility(true);
  };

  const handleNextDueDateConfirm = date => {
    setServiceNextDueDate(date);
    hideNextDueDatePicker();
  };

  const hideNextDueDatePicker = () => {
    setNextDueDatePickerVisibility(false);
  };

  const getAllMasterData = () => {
    Api.get('/api/v1/master/').then(res => {
      const data = res?.data?.data;
      setData(data);
    });
  };

  const technicianDealer = data.filter(item => item.category === 'Technician');

  const categoryData = technicianDealer?.map(item => ({
    label: item.agencyName,
    value: item.agencyName,
    id: item.id,
  }));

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
        const nextId = data.length + 1;
        setServiceImagesData(prevData => [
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

          const nextId = data.length + 1;
          setServiceImagesData(prevData => [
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
      setServiceImagesData(prevData =>
        prevData.filter(item => item.id !== deleteId),
      );
      setDeleteModal(false);
    } else {
      Api.patch(`/api/v1/services/image/delete/${serviceTableId}`, {
        serviceImages: imgData,
      }).then(res => {
        setServiceImagesData(prevData =>
          prevData.filter(item => item !== imgData),
        );
        setDeleteModal(false);
      });
    }
  };

  const confirmDelete = () => {
    setOpenModal(false);
    setDeleteModal(true);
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
    getSingleServiceData();
    getAllMasterData();
  }, []);

  return (
    <View style={styles.mainView}>
      <Formik
        enableReinitialize={true}
        initialValues={{
          servicesDate: serviceDetails?.servicesDate,
          agencyName: serviceDetails?.agencyName,
          technicianName: serviceDetails?.technicianName,
          services: serviceDetails?.services,
          paidAmount: serviceDetails?.paidAmount,
          nextDueDate: serviceDetails?.nextDueDate,
          remarks: serviceDetails?.remarks,
        }}
        validationSchema={validateSchema}
        onSubmit={values => updateService(values)}>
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
                    <Text style={styles.label}>Date</Text>
                    <View style={styles.SectionStyle}>
                      <TouchableOpacity
                        style={styles.dateInputStyle}
                        onPress={showDatePicker}>
                        <Icon name="calendar" size={22} color="#0D59A9" />
                        <Text
                          style={{
                            paddingLeft: 10,
                            color: 'black',
                            fontSize: 15,
                          }}>
                          {moment(
                            servicesDate ? servicesDate : values.servicesDate,
                          ).format('DD MMM YYYY')}
                        </Text>
                        <DateTimePickerModal
                          isVisible={isDatePickerVisible}
                          mode="date"
                          onConfirm={handleDateConfirm}
                          onCancel={hideDatePicker}
                          value={
                            servicesDate ? servicesDate : values.servicesDate
                          }
                          maximumDate={Date.now()}
                          minimumDate={
                            userRole === 'super_admin' ? null : Date.now()
                          }
                        />
                      </TouchableOpacity>
                    </View>
                    <HelperText
                      type="error"
                      visible={!servicesDate ? errors.servicesDate : null}
                      style={styles.errorText}>
                      {touched.servicesDate && errors.servicesDate}
                    </HelperText>

                    <Text style={styles.label}>Agency Name</Text>
                    {/* <View style={styles.pickerSelectView}>
                      <Dropdown
                        style={styles.button1}
                        dropdownPosition="vertical"
                        placeholderStyle={styles.placeholderStyle1}
                        selectedTextStyle={styles.selectedTextStyle1}
                        itemTextStyle={styles.styleText}
                        inputSearchStyle={styles.inputSearchStyle}
                        containerStyle={styles.containerStyle}
                        iconStyle={styles.iconStyle1}
                        data={categoryData ? categoryData : null}
                        search
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder="Select Agency"
                        searchPlaceholder="Search..."
                        value={values.agencyName}
                        onChange={e => {
                          setFieldValue('agencyName', e.label);
                          setAgencyId(e.id);
                        }}
                      />
                    </View> */}
                    <View style={styles.SectionStyle}>
                      <TextInput
                        style={styles.inputStyleDis}
                        placeholder="Enter Agencny Name"
                        name="agencyName"
                        onChangeText={handleChange('agencyName')}
                        onBlur={handleBlur('agencyName')}
                        value={values.agencyName}
                        editable={false}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.agencyName}
                      style={styles.errorText}>
                      {touched.agencyName && errors.agencyName}
                    </HelperText>

                    <Text style={styles.label}>Technician Name</Text>
                    <View style={styles.SectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Technician"
                        name="technicianName"
                        onChangeText={handleChange('technicianName')}
                        onBlur={handleBlur('technicianName')}
                        value={values.technicianName}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.technicianName}
                      style={styles.errorText}>
                      {touched.technicianName && errors.technicianName}
                    </HelperText>

                    <Text style={styles.label}>Services</Text>
                    <View style={styles.SectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Services"
                        name="services"
                        onChangeText={handleChange('services')}
                        onBlur={handleBlur('services')}
                        value={values.services}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.services}
                      style={styles.errorText}>
                      {touched.services && errors.services}
                    </HelperText>

                    <Text style={styles.label}>Paid Amount</Text>
                    <View style={styles.SectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Paid Amount"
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

                    <Text style={styles.label}>Next Due Date</Text>
                    <View style={styles.SectionStyle}>
                      <TouchableOpacity
                        style={styles.dateInputStyle}
                        onPress={showNextDueDatePicker}>
                        <Icon name="calendar" size={22} color="#0D59A9" />
                        <Text
                          style={
                            serviceNextDueDate || values.nextDueDate
                              ? {
                                  paddingLeft: 10,
                                  color: 'black',
                                  fontSize: 15,
                                }
                              : {
                                  paddingLeft: 10,
                                  color: 'black',
                                  fontSize: 15,
                                }
                          }>
                          {` ${
                            serviceNextDueDate || values.nextDueDate
                              ? moment(
                                  serviceNextDueDate
                                    ? serviceNextDueDate
                                    : values.nextDueDate,
                                ).format('DD MMM YYYY')
                              : 'Select Next Due date'
                          }`}
                        </Text>
                        <DateTimePickerModal
                          isVisible={isNextDueDatePickerVisible}
                          mode="date"
                          onConfirm={handleNextDueDateConfirm}
                          onCancel={hideNextDueDatePicker}
                          value={
                            serviceNextDueDate
                              ? serviceNextDueDate
                              : values.nextDueDate
                          }
                          minimumDate={
                            userRole === 'super_admin' ? null : Date.now()
                          }
                        />
                      </TouchableOpacity>
                    </View>
                    <HelperText
                      type="error"
                      visible={
                        !serviceNextDueDate || !values.nextDueDate
                          ? errors.nextDueDate
                          : null
                      }
                      style={styles.errorText}>
                      {touched.nextDueDate && errors.nextDueDate}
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
                      <Text style={styles.label}>Upload Product Image</Text>
                      <View style={styles.uploadImage}>
                        {serviceImagesData?.length === 0 ? (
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
                                {serviceImagesData?.map(item => (
                                  <TouchableOpacity
                                    style={styles.touch}
                                    onPress={() => {
                                      setImgData(item);
                                      setOpenModal(true);
                                    }}>
                                    {console.log('item', item)}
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
                      {imageUrl === '' ? (
                        <HelperText
                          type="error"
                          visible={errors.image}
                          style={styles.errorText}>
                          {touched.image && errors.image}
                        </HelperText>
                      ) : null}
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

export default EditServices;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topStyle: {marginTop: 10},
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
  dateInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  button1: {
    borderRadius: 5,
    paddingLeft: 10,
    color: 'black',
    width: '100%',
    height: '100%',
  },
  placeholderStyle1: {
    fontSize: 14,
    color: '#A6A6A6',
  },
  selectedTextStyle1: {
    fontSize: 14,
    color: 'black',
  },
  iconStyle1: {
    width: 20,
    height: 20,
    marginRight: 15,
  },
  styleText: {fontSize: 15},
  pickerSelectView: {
    width: '90%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 45,
    marginTop: 2,
  },
  inputSearchStyle: {
    height: 45,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  containerStyle: {
    borderWidth: 0.5,
    borderColor: 'black',
    borderRadius: 5,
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
  imageUpload: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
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
  uploadImageStyle: {
    width: '100%',
    padding: 15,
    height: '100%',
    borderRadius: 5,
  },
  ImgUpload: {
    width: '100%',
    padding: 20,
    paddingTop: 0,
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
  inputStyleDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    backgroundColor: '#dddddd',
    color: 'black',
  },
});
