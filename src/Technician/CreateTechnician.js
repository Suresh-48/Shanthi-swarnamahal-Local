import React, {useState} from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Image,
} from 'react-native';
import {Appbar, TextInput as Input, HelperText} from 'react-native-paper';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/FontAwesome';
import {Formik, Form} from 'formik';
import * as yup from 'yup';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import axios from 'axios';

export default function CreateTechnician({navigation: {goBack}}) {
  const [imageuri, setImageuri] = useState('');

  const errorHandlingSchema = yup.object().shape({
    technicianName: yup.string().required('Technician name is required'),
    phoneNumber: yup
      .number()
      .typeError('Enter Valid Number')
      .required('Phone number is required'),
    address: yup.string().required('Address is required'),
    typeOfService: yup.string().required('Service is required'),
    image: imageuri ? null : yup.string().required('Image is required'),
    remarks: yup.string().required('Remarks is required'),
  });

  const imageUpload = () => {
    let options = {
      storageOPtions: {
        path: 'images',
        mediaType: 'photo',
      },
      includeBase64: true,
    };
    launchImageLibrary(options, response => {
      if (response.didCancel) {
        null;
      } else {
        const source = {
          uri: 'data:image/jpeg;base64,' + response.assets[0].base64,
        };
        setImageuri(source);
      }
    });
  };

  const submit = values => {
    console.log('values', values);
    axios
      .post(`http://192.168.0.1:3004/api/v1/user/create`, {
        firstName: 'Suresh',
        lastName: 'S',
        email: 'suresh2@gmail.com',
        phone: '9994084370',
        password: 'Sure@123',
        lastLogin: '2021-11-20T12:05:45',
        lastLogout: '2021-11-20T12:06:45',
        sessiionId: 'SUR)9181891',
        role: 'super-admin',
      })
      .then(res => {
        console.log('res....', res.data);
      });
  };

  return (
    <View style={{flex: 1}}>
      <Formik
        initialValues={{
          technicianName: '',
          phoneNumber: '',
          address: '',
          typeOfService: '',
          image: imageuri ? null : '',
          remarks: '',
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
          <View style={{flex: 1}}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View style={{marginTop: 10}}>
                <KeyboardAvoidingView enabled>
                  <Text style={styles.label}>Technician Name</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Technician Name"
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

                  <Text style={styles.label}>Phone Number</Text>
                  <View style={styles.SectionStyle}>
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

                  <Text style={styles.label}>Type Of Service</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Choose Service...',
                        value: null,
                        color: '#9EA0A4',
                      }}
                      // items={this.state.users.map((user, id) => ({
                      //   label: user.User[0].firstName,
                      //   value: user.userId,
                      //   color: 'black',
                      // }))}
                      items={[
                        {label: 'A', value: 'A'},
                        {label: 'B', value: 'B'},
                        {label: 'C', value: 'C'},
                        {label: 'D', value: 'D'},
                        {label: 'E', value: 'E'},
                      ]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('typeOfService', itemValue);
                      }}
                      name="service"
                      value={values.typeOfService}
                      useNativeAndroidPickerStyle={true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.typeOfService}
                    style={styles.errorText}>
                    {touched.typeOfService && errors.typeOfService}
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
                    {imageuri === '' ? (
                      <TouchableOpacity
                        name="image"
                        onPress={() => {
                          imageUpload();
                        }}
                        style={styles.eventImage}>
                        <Icon name="cloud-upload" size={40} color="#0D59A9" />
                        <Text name="image" style={styles.eventImageText}>
                          Upload Image
                        </Text>
                      </TouchableOpacity>
                    ) : (
                      <View style={{width: '100%'}}>
                        <TouchableOpacity>
                          <Image
                            source={imageuri}
                            style={styles.uploadImageStyle}
                          />
                        </TouchableOpacity>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-evenly',
                            padding: 16,
                          }}>
                          <TouchableOpacity
                            style={styles.uploadButton}
                            onPress={() => imageUpload()}>
                            <Text
                              style={{
                                color: 'white',
                                fontWeight: 'bold',
                                fontSize: 13,
                              }}>
                              Upload Image
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={styles.removeButton}
                            onPress={() => setImageuri('')}>
                            <Text
                              style={{
                                color: 'white',
                                fontWeight: 'bold',
                                fontSize: 13,
                              }}>
                              Remove Image
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    )}
                  </View>
                  {imageuri === '' ? (
                    <HelperText
                      type="error"
                      visible={errors.image}
                      style={styles.errorText}>
                      {touched.image && errors.image}
                    </HelperText>
                  ) : null}

                  <Text style={styles.label}>Remarks</Text>
                  <View style={styles.remarksSectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Remarks"
                      name="remarks"
                      value={values.remarks}
                      onChangeText={handleChange('remarks')}
                      onBlur={handleBlur}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.remarks}
                    style={styles.errorText}>
                    {touched.remarks && errors.remarks}
                  </HelperText>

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
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  addressLabel: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
    marginBottom: -5,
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
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
  },
  addressTextInput: {
    width: '100%',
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
  createButton: {
    backgroundColor: '#0D59A9',
    width: '100%',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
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
    padding: 15,
    height: 200,
    borderRadius: 10,
  },
  uploadButton: {
    width: 100,
    backgroundColor: 'blue',
    height: 40,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  removeButton: {
    width: 100,
    backgroundColor: 'red',
    height: 40,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
});
