import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Image,
  Modal,
  PermissionsAndroid,
  ActivityIndicator,
} from 'react-native';
import {Formik} from 'formik';
import * as yup from 'yup';
import {HelperText} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import {launchImageLibrary, launchCamera} from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/FontAwesome';
import Api from '../../Api';

export default function CreateInwardProduct(props) {
  const [productDetail, setProducDetail] = useState(
    props?.route?.params?.productDetail,
  );

  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [openCreateModal, setOpenCreateModal] = useState(false);

  const productInwardSchema = yup.object().shape({
    productName: yup
      .string()
      .typeError('Select Product Name')
      .required('Product is required'),
    agencyName: yup.string().required('Agency Name is required'),
    damageProduct: yup
      .string()
      .required('Number Of Damage Products is required'),
    quantity: yup
      .number()
      .typeError('This Field Contain Numbers Only')
      .required('Product Quantity is required'),
    selectedDate: yup.string().required('Product Billing Date is required'),
  });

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
  const submit = async values => {
    setOpenCreateModal(true);
    const userId = await AsyncStorage.getItem('userId');

    Api.post('api/v1/inward/product/billing/create', {
      productName: productDetail._id,
      agencyName: values.agencyName,
      parcelService: values.parcelService,
      damageProduct: values.damageProduct,
      quantity: values.quantity,
      date: values.selectedDate,
      createdBy: userId,
      image: imageUrl,
      imageType: imageType,
    }).then(res => {
      setOpenCreateModal(false);
      if (res?.data?.status == 'Created') {
        props.navigation.navigate('inward_product_billing_list');
        alert(res.data.message);
      } else {
        alert(res.data.message);
      }
    });
  };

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
          setImagePreview(imagePreview);
          setImageUrl(source);
          setImageType(response.assets[0].type);
        }
      });
    } else {
      console.log('Camera permission denied');
    }
  };

  return (
    <View style={styles.mainView}>
      <Formik
        initialValues={{
          productName: productDetail?.productName,
          agencyName: '',
          parcelService: '',
          damageProduct: '',
          quantity: '',
          selectedDate: '',
        }}
        validationSchema={productInwardSchema}
        onSubmit={(values, {resetForm}) => {
          submit(values, {resetForm});
        }}>
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          touched,
          setFieldValue,
        }) => (
          <View style={{flex: 1}}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View style={styles.topStyle}>
                <KeyboardAvoidingView enabled>
                  <Text style={styles.label}>Product Name</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.textInputBoxStyleDis}
                      placeholder="Product Name"
                      name="productName"
                      value={values.productName}
                      onChangeText={handleChange('productName')}
                      onBlur={handleBlur('productName')}
                      editable={false}></TextInput>
                  </View>
                  <Text
                    type="error"
                    style={styles.errorText}
                    visible={errors.productName}>
                    {touched.productName && errors.productName}
                  </Text>

                  <Text style={styles.label}>Agency Name</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.textInputBoxStyle}
                      placeholder="Agency Name"
                      name="agencyName"
                      value={values.agencyName}
                      onChangeText={handleChange('agencyName')}
                      onBlur={handleBlur('agencyName')}></TextInput>
                  </View>
                  <Text
                    type="error"
                    style={styles.errorText}
                    visible={errors.agencyName}>
                    {touched.agencyName && errors.agencyName}
                  </Text>

                  <Text style={styles.label}>Parcel Service</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.textInputBoxStyle}
                      placeholder="Parcel Service"
                      name="parcelService"
                      value={values.parcelService}
                      onChangeText={handleChange('parcelService')}
                      onBlur={handleBlur('parcelService')}></TextInput>
                  </View>
                  <Text
                    type="error"
                    style={styles.errorText}
                    visible={errors.parcelService}>
                    {touched.parcelService && errors.parcelService}
                  </Text>

                  <Text style={styles.label}>Damage Products</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.textInputBoxStyle}
                      placeholder="Number of Damage Products"
                      name="damageProduct"
                      value={values.damageProduct}
                      onChangeText={handleChange('damageProduct')}
                      onBlur={handleBlur('damageProduct')}></TextInput>
                  </View>
                  <Text
                    type="error"
                    style={styles.errorText}
                    visible={errors.damageProduct}>
                    {touched.damageProduct && errors.damageProduct}
                  </Text>

                  <Text style={styles.label}>Product Quantity</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.textInputBoxStyle}
                      placeholder="Number of Product Quantity"
                      name="quantity"
                      value={values.quantity}
                      onChangeText={handleChange('quantity')}
                      onBlur={handleBlur('quantity')}
                      keyboardType="numeric"></TextInput>
                  </View>
                  <Text
                    type="error"
                    style={styles.errorText}
                    visible={errors.quantity}>
                    {touched.quantity && errors.quantity}
                  </Text>

                  <Text style={styles.label}>Date</Text>
                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.inputStyle}
                      onPress={showDatePicker}>
                      <IconCalendar name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={
                          !selectedDate
                            ? {paddingLeft: 10, color: 'gray', fontSize: 15}
                            : {
                                paddingLeft: 10,
                                color: 'black',
                                fontSize: 15,
                              }
                        }>
                        {` ${
                          selectedDate
                            ? moment(selectedDate).format('DD MMM YYYY')
                            : 'Select Date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isDatePickerVisible}
                        mode="date"
                        onConfirm={handleDateConfirm}
                        onCancel={hideDatePicker}
                        value={(values.selectedDate = selectedDate)}
                      />
                    </TouchableOpacity>
                  </View>
                  <HelperText
                    type="error"
                    visible={!selectedDate ? errors.selectedDate : null}
                    style={styles.errorText}>
                    {touched.selectedDate && errors.selectedDate}
                  </HelperText>
                  <View>
                    <Text style={styles.label}>Upload Billing Image</Text>
                    <View style={styles.uploadImage}>
                      {imageUrl === '' ? (
                        <TouchableOpacity
                          name="image"
                          onPress={() => {
                            setLaunchModalOpen(true);
                          }}
                          style={styles.eventImage}>
                          <Icon name="cloud-upload" size={40} color="#0D59A9" />
                          <Text name="image" style={styles.eventImageText}>
                            Upload Image
                          </Text>
                        </TouchableOpacity>
                      ) : (
                        <View style={styles.alignWidth}>
                          <TouchableOpacity>
                            <Image
                              source={imagePreview}
                              style={styles.uploadImageStyle}
                            />
                          </TouchableOpacity>
                          <View style={styles.imageView}>
                            <TouchableOpacity
                              style={styles.uploadButton}
                              onPress={() => setLaunchModalOpen(true)}>
                              <Text style={styles.imageUpload}>
                                Upload Image
                              </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                              style={styles.removeButton}
                              onPress={() => setImageUrl('')}>
                              <Text style={styles.imageUpload}>
                                Remove Image
                              </Text>
                            </TouchableOpacity>
                          </View>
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
                  </View>

                  <View style={styles.createSectionStyle}>
                    <TouchableOpacity
                      style={styles.createButton}
                      onPress={handleSubmit}>
                      <Text style={styles.createButtonText}>Create</Text>
                    </TouchableOpacity>
                  </View>
                </KeyboardAvoidingView>
              </View>
            </ScrollView>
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
        visible={openCreateModal}
        onRequestClose={() => setOpenCreateModal(false)}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <ActivityIndicator size={30} color={'#0D59A9'} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  topStyle: {marginTop: 10},
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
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
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  textInputBoxStyleDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    backgroundColor: '#dddddd',
    color: 'black',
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
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  textInputBoxStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
  },

  productSection: {
    marginTop: '10%',
    width: '100%',
  },
  createSectionStyle: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
  },

  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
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
  uploadImageStyle: {
    width: '100%',
    padding: 15,
    height: 200,
    borderRadius: 10,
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
  alignWidth: {width: '100%'},
  imageView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    padding: 16,
  },
  removeButton: {
    width: 100,
    backgroundColor: '#D22B2B',
    height: 40,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  imageUpload: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
  uploadButton: {
    width: 100,
    backgroundColor: '#0D59A9',
    height: 40,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderRadius: 5,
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
  centeredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.8,
  },
  modalView: {
    width: 80,
    height: 80,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});
