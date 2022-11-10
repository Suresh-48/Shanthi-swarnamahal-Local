import React, {useState} from 'react';
import {
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Image,
  Modal,
  PermissionsAndroid,
} from 'react-native';
import {Appbar, TextInput as Input, HelperText} from 'react-native-paper';
import {Formik, Form} from 'formik';
import * as yup from 'yup';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/FontAwesome';
import Api from '../../../Api';
import EyeIcon from 'react-native-vector-icons/FontAwesome5';

export default function AachariGeneral(props) {
  const [passwordShown, setPasswordShown] = useState(false);
  const [aachariDetails, setAachariDetails] = useState(
    props?.route?.params?.aachariDetails,
  );

  const [aachariId, setAachariId] = useState(
    props?.route?.params?.aachariDetails.id,
  );
  const [imageUrl, setImageUrl] = useState(
    props?.route?.params?.aachariDetails.imageUrl,
  );
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  const phoneRegExp =
    /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

  const regexPancard = /([A-Z]){5}([0-9]){4}([A-Z]){1}$/;

  const errorHandlingSchema = yup.object().shape({
    name: yup.string().required('Name is required'),
    gender: yup
      .string()
      .typeError('Gender is required')
      .required('Gender is required'),
    phoneNumber: yup
      .string()
      .required('Phone Number is required')
      .matches(phoneRegExp, 'Phone Number is not valid')
      .min(10, 'Enter Valid Phone Number')
      .max(10, 'Enter Valid Phone Number'),

    alterNativeNumber: yup
      .string()
      .matches(phoneRegExp, 'Alternative Phone Number is not valid')
      .min(10, 'Enter valid Alternative Phone Number')
      .max(10, 'Enter valid Alternative Phone Number')
      .nullable('Enter valid Alternative Phone Number'),

    password: yup
      .string()
      .matches(
        '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])',
        'Password Should Contain Uppercase, Lowercase, Numbers and Special Characters',
      )
      .min(8, 'Password Required Minimum 8 characters')
      .required('Password is required'),
    // confirmPassword: yup
    //   .string()
    //   .oneOf([yup.ref('password'), null], 'Passwords must match')
    //   .matches(
    //     '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&])',
    //     'Confirm Password Should Contain Uppercase, Lowercase, Numbers and Special Characters',
    //   )
    //   .required('Confirm Password Is Required'),
    jobTitle: yup.string().required('Job Title is required'),
    address: yup.string().required('Address is required'),
    image: imageUrl
      ? null
      : imageUrl === ''
      ? yup.string().required('Image is required')
      : null,
    aadhar: yup
      .string()
      .matches(phoneRegExp, 'Enter Valid Aadhar Number')
      .required('Aadhar Number is required'),
    panCard: yup
      .string()
      .matches(regexPancard, 'Enter Valid Pan Number')
      .nullable(),
    gst: yup.string().required('GST Number is required'),
    tan: yup.string().required('TAN Number is required'),
    seal: yup.string().required('Seal is required'),
  });

  const passwordVisibility = () => {
    setPasswordShown(!passwordShown);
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
        Api.put('/api/v1/user/image/upload', {
          employeeId: aachariId,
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
        Api.put('/api/v1/user/image/upload', {
          employeeId: aachariId,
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
    Api.delete(`api/v1/user/image/remove/${aachariId}`).then(res => {
      setImageUrl('');
      setImageType('');
    });
  };

  const submit = values => {
    const userId = aachariId;
    if (values.phoneNumber === values.alterNativeNumber) {
      setAlertModalOpen(true);
    } else {
      Api.put(`api/v1/user/${userId}`, {
        name: values.name,
        email: values.email,
        gender: values.gender,
        phone: values.phoneNumber,
        alterNativeNumber: values.alterNativeNumber,
        password: values.password,
        // confirmPassword: values.confirmPassword,
        jobTitle: values.jobTitle,
        address: values.address,
        aadharCard: values.aadhar,
        panCard: values.panCard,
        gst: values.gst,
        tan: values.tan,
        seal: values.seal,
      }).then(res => {
        alert(res?.data?.message);
      });
    }
  };

  return (
    <View style={styles.mainView}>
      <Formik
        initialValues={{
          name: aachariDetails.name,
          email: aachariDetails.email,
          gender: aachariDetails.gender,
          phoneNumber: aachariDetails.phone,
          alterNativeNumber: aachariDetails.alterNativeNumber,
          password: aachariDetails.password,
          // confirmPassword: aachariDetails.confirmPassword,
          jobTitle: aachariDetails.jobTitle,
          address: aachariDetails.address,
          image: aachariDetails.imageUrl ? aachariDetails.imageUrl : '',
          aadhar: aachariDetails.aadharCard,
          panCard: aachariDetails.panCard,
          gst: aachariDetails.gst,
          tan: aachariDetails.tan,
          seal: aachariDetails.seal,
        }}
        validationSchema={errorHandlingSchema}
        onSubmit={values => {
          submit(values);
        }}>
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          isValid,
          setFieldValue,
          touched,
        }) => (
          <View>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View style={styles.topStyle}>
                <KeyboardAvoidingView enabled>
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

                  <Text style={styles.label}>Email</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Email"
                      name="email"
                      onChangeText={handleChange('email')}
                      onBlur={handleBlur('email')}
                      value={values.email}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.email}
                    style={styles.errorText}>
                    {touched.email && errors.email}
                  </HelperText>

                  <Text style={styles.label}>Gender</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Male',
                        value: 'Male',
                      }}
                      style={{placeholder: {color: 'black'}}}
                      items={[{label: 'Female', value: 'Female'}]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('gender', itemValue);
                      }}
                      name="gender"
                      value={values.gender}
                      useNativeAndroidPickerStyle={true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.gender}
                    style={styles.errorText}>
                    {touched.gender && errors.gender}
                  </HelperText>
                  <Text style={styles.label}>Phone Number</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Phone Number"
                      name="phoneNumber"
                      onChangeText={handleChange('phoneNumber')}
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

                  <Text style={styles.label}>Alternative Phone Number</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Alternative Phone Number"
                      name="alterNativeNumber"
                      onChangeText={handleChange('alterNativeNumber')}
                      onBlur={handleBlur('alterNativeNumber')}
                      value={values.alterNativeNumber}
                      keyboardType="numeric"
                      maxLength={10}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.alterNativeNumber}
                    style={styles.errorText}>
                    {touched.alterNativeNumber && errors.alterNativeNumber}
                  </HelperText>

                  <Text style={styles.label}>Password</Text>
                  <View style={styles.passwordSection}>
                    <TextInput
                      style={styles.passwordText}
                      name="password"
                      value={values.password}
                      placeholder="Password"
                      secureTextEntry={passwordShown ? false : true}
                      onChangeText={handleChange('password')}
                      onBlur={handleBlur('password')}
                    />
                    <EyeIcon
                      name={passwordShown ? 'eye-slash' : 'eye'}
                      size={22}
                      color={'black'}
                      onPress={() => passwordVisibility()}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.password}
                    style={styles.errorText}>
                    {touched.password && errors.password}
                  </HelperText>

                  <Text style={styles.label}>Job Title</Text>
                  <View style={styles.SectionStyle}>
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
                    style={styles.errorText}>
                    {touched.jobTitle && errors.jobTitle}
                  </HelperText>

                  <Text style={styles.addressLabel}>Address</Text>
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
                    style={styles.errorText}>
                    {touched.address && errors.address}
                  </HelperText>

                  <Text style={styles.label}>Upload Image</Text>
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
                            <Text style={styles.imageUpload}>Upload Image</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={styles.removeButton}
                            onPress={() => {
                              setOpenDeleteModal();
                            }}>
                            <Text style={styles.imageUpload}>Remove Image</Text>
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

                  <Text style={styles.label}>Aadhar Card</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      name="aadhar"
                      onChangeText={handleChange('aadhar')}
                      onBlur={handleBlur('aadhar')}
                      value={values.aadhar}
                      style={styles.inputStyle}
                      placeholder="Aadhar Card Number"
                      maxLength={12}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.aadhar}
                    style={styles.errorText}>
                    {touched.aadhar && errors.aadhar}
                  </HelperText>

                  <Text style={styles.label}>Pan Card</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      name="Pan Card Number"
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
                    style={styles.errorText}>
                    {touched.panCard && errors.panCard}
                  </HelperText>

                  <Text style={styles.label}>GST</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="GST"
                      name="gst"
                      onChangeText={handleChange('gst')}
                      onBlur={handleBlur('gst')}
                      value={values.gst}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.gst}
                    style={styles.errorText}>
                    {touched.gst && errors.gst}
                  </HelperText>

                  <Text style={styles.label}>TAN</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="TAN"
                      name="tan"
                      onChangeText={handleChange('tan')}
                      onBlur={handleBlur('tan')}
                      value={values.tan}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.tan}
                    style={styles.errorText}>
                    {touched.tan && errors.tan}
                  </HelperText>

                  <Text style={styles.label}>Seal</Text>
                  <View style={styles.SectionStyle}>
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
                    style={styles.errorText}>
                    {touched.seal && errors.seal}
                  </HelperText>

                  <View style={styles.createSectionStyle}>
                    <TouchableOpacity
                      style={styles.createButton}
                      onPress={handleSubmit}>
                      <Text style={styles.createButtonText}>Save Changes</Text>
                    </TouchableOpacity>
                  </View>
                </KeyboardAvoidingView>
              </View>
            </ScrollView>
          </View>
        )}
      </Formik>

      <Modal animationType="slide" transparent={true} visible={alertModalOpen}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={{color: 'black', fontSize: 14, fontWeight: 'bold'}}>
              "Phone Number" and "Alternative Phone Number" should not be
              same...!!!
            </Text>
            <View>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#0D59A9',
                  borderRadius: 10,
                  margin: 30,
                }}
                onPress={() => {
                  setAlertModalOpen(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Ok</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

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
  topStyle: {marginTop: 10},
  addressLabel: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
    marginBottom: -5,
  },
  passwordText: {width: 280},
  passwordSection: {
    borderWidth: 1,
    borderColor: 'black',
    height: 45,
    width: '90%',
    borderRadius: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
    paddingLeft: 8,
    paddingRight: 15,
    marginTop: 3,
  },
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
  },
  buttonSectionStyle: {
    width: '100%',
    borderRadius: 10,
    padding: 15,
    paddingTop: 10,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  dateInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  editButton: {
    backgroundColor: '#0D59A9',
    width: '70%',
    height: 40,
    borderRadius: 10,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textInput: {
    width: '90%',
    alignSelf: 'center',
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
  addressTextInput: {
    width: '100%',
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
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
  uploadImage: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingBottom: 0,
    paddingTop: 0,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  uploadImageStyle: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginTop: 5,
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
  eventImageText: {
    justifyContent: 'center',
    alignSelf: 'center',
    color: 'gray',
    padding: 10,
  },
  alignWidth: {width: '100%'},
  remarksSectionStyle: {
    width: '100%',
    borderRadius: 15,
    padding: 20,
    paddingTop: 5,
    paddingBottom: 0,
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  imageView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    padding: 16,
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
  imageUpload: {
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
