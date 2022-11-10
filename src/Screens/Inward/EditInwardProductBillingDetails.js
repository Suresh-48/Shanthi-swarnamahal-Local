import React, {useState, useEffect} from 'react';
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
} from 'react-native';
import {Formik} from 'formik';
import * as yup from 'yup';
import {HelperText} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/FontAwesome';
import {launchImageLibrary, launchCamera} from 'react-native-image-picker';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import moment from 'moment';
import Api from '../../Api';

export default function EditInwardProductBillingDetails(props) {
  const [billingData, setBillingData] = useState(props.route.params.billing);
  const [billingId, setBillingId] = useState(props.route.params.billing.id);
  const [productId, setProductId] = useState(
    props.route.params.billing.productId._id,
  );
  const [selectedDate, setSelectData] = useState(
    props.route.params.billing.date,
  );
  const [productInwardData, setProductInwardData] = useState([]);
  const [imageUrl, setImageUrl] = useState(props.route.params.billing.imageUrl);
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  // validation

  const productBillingEditSchema = yup.object().shape({
    productName: yup
      .string()
      .typeError('Product is required')
      .required('Product is required'),
    agencyName: yup.string().required('Agent Name is required'),
    damageProduct: yup
      .string()
      .required('Number Of Damage Products is required'),
    quantity: yup.string().required('Product Quantity is required'),
    selectedDate: yup.string().required('Product Billing Date is required'),
    image: imageUrl ? null : yup.string().required('Image is required'),
  });
  const getInwardProducts = () => {
    Api.get(`api/v1/product/list`).then(res => {
      setProductInwardData(res.data.data);
    });
  };

  useEffect(() => {
    getInwardProducts();
  }, []);

  //Date
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    setSelectData(date);
    hideDatePicker();
  };

  const openGallery = () => {
    let options = {
      storageOptions: {
        path: 'images',
      },
      maxWidth: 500,
      maxHeight: 500,
      quality: 1.5,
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
        Api.put('api/v1/inward/product/billing/upload', {
          billingId: billingId,
          image: source,
          imageType: response.assets[0].type,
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
        maxWidth: 500,
        maxHeight: 500,
        quality: 1.5,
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
          Api.put('api/v1/inward/product/billing/upload', {
            billingId: billingId,
            image: source,
            imageType: response.assets[0].type,
          });
        }
      });
    } else {
      console.log('Camera permission denied');
    }
  };
  //delete image
  const deleteImage = () => {
    Api.delete(`/api/v1/inward/product/billing/image/remove/${billingId}`).then(
      res => {
        setImageUrl('');
        setImageType('');
      },
    );
  };

  const submit = async values => {
    const userId = await AsyncStorage.getItem('userId');
    Api.put(`/api/v1/inward/product/billing/${billingId}`, {
      productName: values.productName,
      agencyName: values.agencyName,
      damageProduct: values.damageProduct,
      quantity: values.quantity,
      date: values.selectedDate,
      createdBy: userId,
    }).then(res => {
      alert(res.data.message);
      props.navigation.navigate('inward_product_billing_list');
    });
  };

  return (
    <View style={styles.mainView}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <Formik
          initialValues={{
            productName: billingData.productId.productName
              ? billingData.productId.productName
              : '',
            agencyName: billingData.agencyName ? billingData.agencyName : '',
            damageProduct: billingData.damageProduct
              ? billingData.damageProduct
              : '',
            quantity: billingData.quantity ? billingData.quantity : '',
            selectedDate: billingData.selectedDate
              ? billingData.selectedDate
              : '',
          }}
          enableReinitialize={true}
          validationSchema={productBillingEditSchema}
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
                <KeyboardAvoidingView enabled>
                  <View style={styles.productSection}>
                    <Text style={styles.label}>Select Product</Text>
                    <View style={styles.pickerSelectView}>
                      <RNPickerSelect
                        placeholder={{
                          label: values.productName,
                          value: productId,
                        }}
                        style={{placeholder: {color: 'black'}}}
                        items={productInwardData.map(list => ({
                          label: list?.productName,
                          value: list?.id,
                        }))}
                        onValueChange={(itemValue, itemIndex) => {
                          setFieldValue('productName', itemValue);
                        }}
                        disabled={true}
                        name="productName"
                        value={values.productName}
                        useNativeAndroidPickerStyle={true}
                      />
                    </View>
                    <Text
                      type="error"
                      style={styles.errorText}
                      visible={errors.productName}>
                      {touched.productName && errors.productName}
                    </Text>
                  </View>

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

                  <Text style={styles.label}>Products Quantity</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.textInputBoxStyle}
                      placeholder="Number of Product Quantity"
                      name="quantity"
                      value={values.quantity}
                      onChangeText={handleChange('quantity')}
                      onBlur={handleBlur('quantity')}></TextInput>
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
                              source={
                                imagePreview ? imagePreview : {uri: imageUrl}
                              }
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
                              onPress={() => {
                                setOpenDeleteModal(true);
                              }}>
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
                      <Text style={styles.createButtonText}>Save Changes</Text>
                    </TouchableOpacity>
                  </View>
                </KeyboardAvoidingView>
              </ScrollView>
            </View>
          )}
        </Formik>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={openDeleteModal}
        onRequestClose={() => setOpenDeleteModal(false)}>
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
                  deleteImage();
                  setOpenDeleteModal(false);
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
  mainView: {
    flex: 1,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
  pickerSelectView: {
    width: '89%',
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
    paddingTop: 10,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  eventImage: {
    marginTop: 5,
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
  uploadImageStyle: {
    width: '100%',
    padding: 15,
    height: 200,
    borderRadius: 10,
  },
  imageView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    padding: 16,
  },
  alignWidth: {width: '100%'},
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
  removeButton: {
    width: 100,
    backgroundColor: '#D22B2B',
    height: 40,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  uploadText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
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
