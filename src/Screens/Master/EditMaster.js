import {Formik} from 'formik';
import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Image,
  Modal,
  PermissionsAndroid,
  ActivityIndicator,
} from 'react-native';
import {TextInput as Input, HelperText} from 'react-native-paper';
import {Dropdown} from 'react-native-element-dropdown';
import Icon from 'react-native-vector-icons/FontAwesome';
import * as yup from 'yup';
import {styles} from '../../CascadingStyleSheet/commonStyles';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';

const phoneRegExp =
  /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

const regexPancard = /([A-Z]){5}([0-9]){4}([A-Z]){1}$/;
const tanCard = /([A-Z]){4}([0-9]){5}([A-Z]){1}$/;

function MasterCreate(props) {
  const [imageUrl, setImageUrl] = useState();
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const isFocused = useIsFocused();
  const [data, setData] = useState([]);
  const [categoryDetails, setCategoryDetails] = useState([]);
  const [openModel, setOpenModel] = useState(false);
  const [categoryName, setCategoryName] = useState();

  const masterId = props?.route?.params?.MasterId?.id;

  const getMasterDetails = () => {
    setIsLoading(true);
    Api.get(`/api/v1/master/${masterId}`).then(res => {
      setIsLoading(false);
      setData(res?.data?.data?.getOne);
      setImageUrl(res?.data?.data?.getOne?.image);
      // setImagePreview(res?.data?.data?.getOne?.image);
    });
  };

  const getMasterCategories = () => {
    Api.get('/api/v1/master/category/getAll').then(res => {
      const data = res?.data?.data?.data;
      setCategoryDetails(data);
    });
  };

  const createMasterCategory = () => {
    Api.post('/api/v1/master/category/create', {
      categoryName: categoryName,
    }).then(res => {
      alert(res?.data?.message);
      getMasterCategories();
      setOpenModel(false);
      setCategoryName('');
    });
  };

  useEffect(() => {
    getMasterDetails();
    getMasterCategories();
  }, [masterId]);

  const emailValidation =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  const errorHandlingSchema = yup.object().shape({
    agnecyName: yup.string().required('Agnecy Name is required'),
    typeOfService: yup.string().required('Type of Service is required'),
    phoneNumber: yup
      .string()
      .required('Phone Number is required')
      .min(10, 'Enter Valid Phone Number')
      .max(10, 'Enter Valid Phone Number'),
    // email: yup.string()
    // .required('Email is required'),
    AlternativeNumber: yup
      .string()
      .min(10, 'Enter Valid Phone Number')
      .max(10, 'Enter Valid Phone Number'),
    alterNativePhoneNum: yup
      .string()
      .min(10, 'Enter Valid Phone Number')
      .max(10, 'Enter Valid Phone Number'),
    email: yup
      .string()
      .required('E-Mail Address is Required')
      .matches(emailValidation, 'E-mail is Not Valid')
      .typeError('Enter Valid E-mail'),

    category: yup
      .string()
      .typeError('Category is required')
      .required('Category is required'),
    alterNativePhoneNum: yup
      .string()
      .nullable('Enter Valid Alternative Phone Number')
      .min(10, 'Enter Valid Phone Number')
      .max(10, 'Enter Valid Phone Number'),
    address: yup.string(),
    remarks: yup.string(),
    aadharNum: yup.string().nullable(),

    panCard: yup
      .string()
      .matches(regexPancard, 'Enter Valid Pan Number')
      .nullable(),
    tancardNum: yup.string().matches(tanCard, 'Enter Valid Tan Card Numbers'),
    gst: yup.string(),
    seal: yup.string(),
    jobTitle: yup.string(),
    image: imageUrl ? null : yup.string().nullable(),
  });

  const openGallery = () => {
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

  const submit = (values, {resetForm}) => {
    if (values.phoneNumber === values.alterNativePhoneNum) {
      alert('Phone Number and Alternative Phone Number should not be same!');
    } else {
      setIsLoading(true);
      Api.patch(`/api/v1/master/${masterId}`, {
        agencyName: values.agnecyName,
        email: values.email,
        alterNativePhoneNum: values.alterNativePhoneNum,
        phoneNum: values.phoneNumber,
        address: values.address,
        remarks: values.remarks,
        aadharNum: values.aadhar,
        panCard: values.panCard,
        tancardNum: values.tanCard,
        gst: values.gstNum,
        seal: values.seal,
        jobTitle: values.jobTitle,
        typeOfServices: values.typeOfService,
        image: imageUrl,
        category: values.category,
        imageType: imageType,
      }).then(res => {
        resetForm({values: ''});
        setIsLoading(false);
        alert('Master Updated Successfully');
        props?.navigation.navigate('master');
      });
    }
  };

  const staticData = [
    {categoryName: 'Create New Category'},
    {categoryName: 'Complementary Dealer'},
    {categoryName: 'Hoarding Dealer'},
    {categoryName: 'Technician'},
  ];

  const concatData = staticData.concat(categoryDetails);

  const renderDropdownItem = (item, index, isSelected) => {
    return (
      <View
        style={{
          backgroundColor: item.bold ? '#dddddd' : '#fff',
          justifyContent: item.bold ? 'center' : 'flex-start',
          alignItems: item.bold ? 'center' : 'flex-start',
        }}>
        <Text
          style={{
            fontWeight: item.bold ? 'bold' : 'normal',
            padding: item.bold ? 15 : 20,
            paddingBottom: 10,
            fontSize: 14,
          }}>
          {item.label}
        </Text>
      </View>
    );
  };

  const categoryData = concatData?.map(item => ({
    label: item.categoryName,
    value: item.categoryName,
    bold: item.categoryName === 'Create New Category',
  }));

  return (
    <View style={style.contentMain}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <View>
          <Formik
            enableReinitialize={true}
            initialValues={{
              agnecyName: data?.agencyName,
              email: data?.email,
              phoneNumber: data?.phoneNum,
              alterNativePhoneNum: data?.alterNativePhoneNum,
              remarks: data?.remarks,
              address: data?.address,
              aadhar: data?.aadharNum,
              panCard: data?.panCard,
              gstNum: data?.gst,
              tanCard: data?.tancardNum,
              jobTitle: data?.jobTitle,
              seal: data?.seal,
              typeOfService: data?.typeOfServices,
              image: imageUrl ? null : data?.image,
              category: data?.category,
            }}
            validationSchema={errorHandlingSchema}
            onSubmit={(values, {resetForm}) => {
              submit(values, {resetForm});
            }}>
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              resetForm,
              values,
              errors,
              isValid,
              setFieldValue,
              touched,
            }) => (
              <View style={styles.topView}>
                <ScrollView
                  keyboardShouldPersistTaps="handled"
                  showsVerticalScrollIndicator={false}>
                  <KeyboardAvoidingView enabled>
                    <Text style={style.labels}>Agency Name</Text>
                    <View style={styles.sectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Agnecy Name"
                        name="agnecyName"
                        onChangeText={handleChange('agnecyName')}
                        onBlur={handleBlur('agnecyName')}
                        value={values.agnecyName}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.agnecyName}
                      style={style.errorText}>
                      {touched.agnecyName && errors.agnecyName}
                    </HelperText>

                    <Text style={styles.label}>Category</Text>
                    <View style={style.pickerSelectView}>
                      <Dropdown
                        style={style.button1}
                        dropdownPosition="vertical"
                        placeholderStyle={style.placeholderStyle1}
                        selectedTextStyle={style.selectedTextStyle1}
                        itemTextStyle={style.styleText}
                        inputSearchStyle={style.inputSearchStyle}
                        containerStyle={style.containerStyle}
                        iconStyle={style.iconStyle1}
                        data={categoryData ? categoryData : null}
                        search
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder="Select Category"
                        searchPlaceholder="Search..."
                        value={values.category}
                        renderItem={renderDropdownItem}
                        onChange={e => {
                          if (e.value === 'Create New Category') {
                            setOpenModel(true);
                          } else {
                            setFieldValue('category', e.value);
                          }
                        }}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.category}
                      style={styles.errorText}>
                      {touched.category && errors.category}
                    </HelperText>

                    <Text style={style.labels}>Email</Text>
                    <View style={styles.sectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Email"
                        name="email"
                        onChangeText={handleChange('email')}
                        onBlur={handleBlur('email')}
                        value={values.email}
                        autoCapitalize="none"
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.email}
                      style={style.errorText}>
                      {touched.email && errors.email}
                    </HelperText>
                    <Text style={style.labels}>Phone Number</Text>
                    <View style={styles.sectionStyle}>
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
                        maxLength={10}
                        keyboardType="numeric"
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.phoneNumber}
                      style={styles.errorText}>
                      {touched.phoneNumber && errors.phoneNumber}
                    </HelperText>
                    <Text style={style.labels}>Alternative Phone Number</Text>
                    <View style={styles.sectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Alter Native Phone Number"
                        name="alterNativePhoneNum"
                        onChangeText={text => {
                          // Remove commas and dots from the input
                          const cleanedText = text.replace(/[,\.]/g, '');
                          handleChange('alterNativePhoneNum')(cleanedText);
                        }}
                        onBlur={handleBlur('alterNativePhoneNum')}
                        value={values.alterNativePhoneNum}
                        maxLength={10}
                        keyboardType="numeric"
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.alterNativePhoneNum}
                      style={styles.errorText}>
                      {touched.alterNativePhoneNum &&
                        errors.alterNativePhoneNum}{' '}
                    </HelperText>
                    <Text style={style.labels}>Address</Text>
                    <View style={styles.SectionStyle}>
                      <Input
                        name="address"
                        onChangeText={handleChange('address')}
                        onBlur={handleBlur('address')}
                        value={values.address}
                        mode="outlined"
                        multiline
                        numberOfLines={5}
                        underlineColor="transparent"
                        style={styles.addressTextInput}
                        placeholder="Address"
                        placeholderTextColor="gray"
                        theme={{
                          roundness: 5,
                          colors: 'black',
                        }}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.address}
                      style={style.errorText}>
                      {touched.address && errors.address}
                    </HelperText>
                    <Text style={styles.label}>Upload Image</Text>
                    <View style={styles.uploadImage}>
                      {imageUrl === '' || imageUrl === undefined ? (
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
                              // source={imagePreview}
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
                    <Text style={style.labels}>Aadhar Card</Text>
                    <View style={styles.SectionStyle}>
                      <TextInput
                        name="aadhar"
                        onChangeText={handleChange('aadhar')}
                        onBlur={handleBlur('aadhar')}
                        value={values.aadhar}
                        underlineColor="transparent"
                        style={styles.inputStyle}
                        placeholder="Aadhar Card Number"
                        maxLength={12}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.aadhar}
                      style={style.errorText}>
                      {touched.aadhar && errors.aadhar}
                    </HelperText>
                    <Text style={style.labels}>Pan Card</Text>
                    <View style={styles.SectionStyle}>
                      <TextInput
                        name="panCard"
                        onChangeText={handleChange('panCard')}
                        onBlur={handleBlur('panCard')}
                        value={values.panCard}
                        style={styles.inputStyle}
                        placeholder="Pan Card"
                        maxLength={10}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.panCard}
                      style={style.errorText}>
                      {touched.panCard && errors.panCard}
                    </HelperText>
                    <Text style={style.labels}>Tan Card</Text>
                    <View style={styles.SectionStyle}>
                      <TextInput
                        name="tanCard"
                        onChangeText={handleChange('tanCard')}
                        onBlur={handleBlur('tanCard')}
                        value={values.tanCard}
                        style={styles.inputStyle}
                        placeholder="Pan Card"
                        maxLength={10}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.tanCard}
                      style={style.errorText}>
                      {touched.tanCard && errors.tanCard}
                    </HelperText>
                    <Text style={style.labels}>GST Number</Text>
                    <View style={styles.sectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="GST Number"
                        name="gstNum"
                        onChangeText={handleChange('gstNum')}
                        onBlur={handleBlur('gstNum')}
                        value={values.gstNum}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.gstNum}
                      style={style.errorText}>
                      {touched.gstNum && errors.gstNum}
                    </HelperText>
                    <Text style={style.labels}>Seal</Text>
                    <View style={styles.sectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Seal"
                        name="seal"
                        onChangeText={handleChange('seal')}
                        onBlur={handleBlur('seal')}
                        value={values.seal}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.seal}
                      style={style.errorText}>
                      {touched.seal && errors.seal}
                    </HelperText>
                    <Text style={style.labels}>Job Title</Text>
                    <View style={styles.sectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Job Title"
                        name="jobTitle"
                        onChangeText={handleChange('jobTitle')}
                        onBlur={handleBlur('jobTitle')}
                        value={values.jobTitle}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.jobTitle}
                      style={style.errorText}>
                      {touched.jobTitle && errors.jobTitle}
                    </HelperText>
                    <Text style={style.labels}>Type of Services</Text>
                    <View style={styles.sectionStyle}>
                      <TextInput
                        style={styles.inputStyle}
                        placeholder="Type of Service"
                        name="typeOfService"
                        onChangeText={handleChange('typeOfService')}
                        onBlur={handleBlur('typeOfService')}
                        value={values.typeOfService}
                      />
                    </View>
                    <HelperText
                      type="error"
                      visible={errors.typeOfService}
                      style={styles.errorText}>
                      {touched.typeOfService && errors.typeOfService}
                    </HelperText>
                    <Text style={style.labels}>Remarks</Text>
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
                      style={style.errorText}>
                      {touched.remarks && errors.remarks}
                    </HelperText>
                    <View style={styles.createSectionStyle}>
                      <TouchableOpacity
                        style={style.createButton}
                        onPress={handleSubmit}>
                        <Text style={styles.createButtonText}>
                          Update Master
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </KeyboardAvoidingView>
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
                    <Text style={{color: '#fff', fontWeight: 'bold'}}>
                      Camera
                    </Text>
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
                    <Text style={{color: '#fff', fontWeight: 'bold'}}>
                      Gallery
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>

          <Modal
            animationType="slide"
            transparent={true}
            visible={openModel}
            onRequestClose={() => {
              setOpenModel(false);
            }}>
            <View style={style.centeredViewAudio}>
              <View style={style.modalViewAudio}>
                <Text style={style.txtLabel}>Category</Text>
                <TextInput
                  style={style.inputStyleDis}
                  placeholder="Enter Category Name"
                  name="createHeader"
                  value={categoryName}
                  onChangeText={e => setCategoryName(e)}
                />
                <View style={style.modView}>
                  <TouchableOpacity
                    style={style.modBtn1}
                    onPress={() => {
                      setOpenModel(false);
                    }}>
                    <Text style={{color: '#fff', fontWeight: 'bold'}}>
                      Cancel
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={style.modBtn2}
                    onPress={() => createMasterCategory()}>
                    <Text style={style.modTxt}>Create</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        </View>
      )}
    </View>
  );
}

export default MasterCreate;

const style = StyleSheet.create({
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
  contentMain: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  SectionStyle: {
    width: '100%',
    paddingTop: 3,
  },
  labels: {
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
    width: '90%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 45,
    marginTop: 2,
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
  modView: {
    width: '100%',
    height: 40,
    marginTop: 20,
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modBtn1: {
    width: 100,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    borderRadius: 5,
    marginRight: 10,
  },
  modBtn2: {
    width: 100,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0D59A9',
    borderRadius: 5,
  },
  modTxt: {
    color: '#fff',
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
  txtLabel: {
    width: '100%',
    fontWeight: '500',
    fontSize: 15,
    paddingBottom: 5,
    color: '#0D59A9',
  },
});
