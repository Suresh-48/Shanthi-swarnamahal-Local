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
  Card,
  ActivityIndicator,
} from 'react-native';
import {TextInput as Input, HelperText} from 'react-native-paper';
import moment from 'moment';
import Icon from 'react-native-vector-icons/FontAwesome';
import * as yup from 'yup';
import {styles} from '../../CascadingStyleSheet/commonStyles';
import Api from '../../Api';
import {useIsFocused} from '@react-navigation/native';

const errorHandlingSchema = yup.object().shape({
  agnecyName: yup.string().required('Agnecy Name is required'),
  typeOfService: yup.string().required('Type pf Service is required'),
  phoneNumber: yup.number().required('Phone Number is required'),
  alterNativePhoneNum: yup
    .number()
    .required('Alter Native Phone Number is required'),
});

function MasterCreate() {
  const [imageUrl, setImageUrl] = useState();
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);
  const [view, setView] = useState(false);
  const isFocused = useIsFocused();



  const submit = async (values, {resetForm}) => {
    setIsLoading(true);
    await Api.post('/api/v1/master/', {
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
      imageType: imageType,
    }).then(res => {
      console.log('res create', res);
      resetForm({values: ''});
      setIsLoading(false);
      setView(false);
      alert('Master Created Successfully');
    });
  };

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


  return (
    <View>
      <Formik
        initialValues={{
          agnecyName: '',
          email: '',
          phoneNumber: '',
          alterNativePhoneNum: '',
          remarks: '',
          address: '',
          aadhar: '',
          panCard: '',
          gstNum: '',
          tanCard: '',
          jobTitle: '',
          seal: '',
          typeOfService: '',
          image: '',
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
            <ScrollView keyboardShouldPersistTaps="handled">
              <View>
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
                    style={styles.errorText}>
                    {touched.agnecyName && errors.agnecyName}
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
                    />
                  </View>

                  <Text style={style.labels}>Phone Number</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Phone Number"
                      name="phoneNumber"
                      onChangeText={handleChange('phoneNumber')}
                      onBlur={handleBlur('phoneNumber')}
                      value={values.phoneNumber}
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
                      onChangeText={handleChange('alterNativePhoneNum')}
                      onBlur={handleBlur('alterNativePhoneNum')}
                      value={values.alterNativePhoneNum}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.alterNativePhoneNum}
                    style={styles.errorText}>
                    {touched.alterNativePhoneNum && errors.alterNativePhoneNum}{' '}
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

                  <Text style={style.labels}>Upload Image</Text>
                  <View style={styles.uploadImage}>
                    {imageUrl === '' ? (
                      <TouchableOpacity
                        name="image"
                        onPress={() => {
                          setLaunchModalOpen(true);
                        }}
                        style={styles.eventImage}>
                        <Icon name="cloud-upload" size={40} color="#0D59A9" />
                        <Text style={styles.eventImageText}>Upload Image</Text>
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
                            <Text style={styles.imageUpload}>Upload Image</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={styles.removeButton}
                            onPress={() => setImageUrl('')}>
                            <Text style={styles.imageUpload}>Remove Image</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    )}
                  </View>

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

                  <View style={styles.createSectionStyle}>
                    <TouchableOpacity
                      style={style.createButton}
                      onPress={handleSubmit}>
                      <Text style={styles.createButtonText}>Create Master</Text>
                    </TouchableOpacity>
                  </View>
                </KeyboardAvoidingView>
              </View>
            </ScrollView>
          </View>
        )}
      </Formik>
    </View>
  );
}

export default MasterCreate;
