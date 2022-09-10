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
} from 'react-native';
import {TextInput as Input, HelperText} from 'react-native-paper';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/FontAwesome';
import {Formik} from 'formik';
import * as yup from 'yup';
import {launchImageLibrary} from 'react-native-image-picker';
import Api from '../../../Api';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';

export default function EditTechnician(props) {
  const [imageUrl, setImageUrl] = useState('');
  const [imageType, setImageType] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [technicianData, setTechnicianData] = useState(
    props?.route?.params?.techData,
  );
  const [technicianId, setTechnicianId] = useState(
    props?.route?.params?.techData.id,
  );
  const [nextDueDate, setNextDueDate] = useState('');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const phoneRegExp =
    /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

  const errorHandlingSchema = yup.object().shape({
    agencyName: yup.string().required('Agency name is required'),
    name: yup.string().required('Technician name is required'),
    phone: yup
      .string()
      .required('Phone Number is required')
      .matches(phoneRegExp, 'Phone number is not valid')
      .min(10, 'Enter valid phone number')
      .max(10, 'Enter valid phone number'),
    // address: yup.string().required('Address is required'),
    typeOfService: yup.string().required('Service is required'),
    image: imageUrl ? null : yup.string().required('Image is required'),
    remarks: yup.string().required('Remarks is required'),
    nextDueDate: yup.string().required('Next due date is required'),
    warrenty: yup.string().required('Warrenty is required'),
  });
  
  //Date
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    setNextDueDate(date);
    hideDatePicker();
    };

  useEffect(() => {
    getTechniciansData();
  }, []);

  const getTechniciansData = () => {
    Api.get(`api/v1/technician/${technicianId}`).then(res => {
      const data = res.data.data.getOne;
      setTechnicianData(data);
      setImageUrl(data.imageUrl);
    });
  };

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

  const submit = values => {
    const userId = technicianId;
    Api.put(`api/v1/technician/${userId}`, {
      agencyName: values.agencyName,
      name: values.name,
      phone: values.phone,
      typeOfService: values.typeOfService,
      nextDueDate: values.nextDueDate,
      warrenty: values.warrenty,
      // address: values.address,
      billingImage: '',
      remarks: values.remarks,
    }).then(res => {
      Api.put('api/v1/technician/image/upload', {
        technicianId: technicianId,
        image: imageUrl,
        imageType: imageType,
      });
      alert(res?.data?.message);
    });
  };

  return (
    <View style={styles.mainView}>
      <Formik
        initialValues={{
          agencyName: technicianData?.agencyName,
          name: technicianData?.name,
          phone: technicianData?.phone,
          // address: technicianData?.address,
          typeOfService: technicianData?.typeOfService,
          nextDueDate: technicianData?.nextDueDate,
          warrenty:technicianData?.warrenty,
          image: technicianData?.imageUrl,
          remarks: technicianData?.remarks,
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
          <View style={styles.topView}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View>
                <KeyboardAvoidingView enabled>
                  <Text style={styles.label}>Agency Name</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Agency Name"
                      name="agencyName"
                      onChangeText={handleChange('agencyName')}
                      onBlur={handleBlur('agencyName')}
                      value={values.agencyName}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.agencyName}
                    style={styles.errorText}>
                    {touched.agencyName && errors.agencyName}
                  </HelperText>

                  <Text style={styles.label}>Technician Name</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Technician Name"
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

                  <Text style={styles.label}>Phone Number</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Phone Number"
                      name="phone"
                      onChangeText={handleChange('phone')}
                      onBlur={handleBlur('phone')}
                      value={values.phone}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.phone}
                    style={styles.errorText}>
                    {touched.phone && errors.phone}
                  </HelperText>

                  <Text style={styles.label}>Type Of Service</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Type Of Service"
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

                  <Text style={styles.label}>Next Due Date</Text>
                  <View style={styles.dateSectionStyle}>
                    <TouchableOpacity
                      style={styles.dateInputStyle}
                      onPress={showDatePicker}>
                      <Icon name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={
                          !nextDueDate
                            ? {paddingLeft: 10, color: 'gray', fontSize: 15}
                            : {
                                paddingLeft: 10,
                                color: 'black',
                                fontSize: 15,
                              }
                        }>
                        {` ${
                          nextDueDate
                            ? moment(nextDueDate).format('DD MMM YYYY')
                            : values.nextDueDate
                            ? moment(values.nextDueDate).format('DD MMM YYYY')
                            : 'Select date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isDatePickerVisible}
                        mode="date"
                        onConfirm={handleDateConfirm}
                        onCancel={hideDatePicker}
                        value={values.nextDueDate}
                      />
                    </TouchableOpacity>
                  </View>
                  <HelperText
                    type="error"
                    visible={!nextDueDate ? errors.nextDueDate : null}
                    style={styles.errorText}>
                    {touched.nextDueDate && errors.nextDueDate}
                  </HelperText>

                  <Text style={styles.label}>warrenty/Insurence</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="warrenty/Insurence"
                      name="warrenty"
                      onChangeText={handleChange('warrenty')}
                      onBlur={handleBlur('warrenty')}
                      value={values.warrenty}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.warrenty}
                    style={styles.errorText}>
                    {touched.warrenty && errors.warrenty}
                  </HelperText>

                  {/* <Text style={styles.addressLabel}>Address</Text>
                  <View style={styles.sectionStyle}>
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
                  </HelperText> */}

                  <Text style={styles.label}>Upload Image</Text>

                  <View style={styles.uploadImage}>
                    {imageUrl === '' || imageUrl === undefined ? (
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
                            onPress={() => imageUpload()}>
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
                  {imageUrl === '' ? (
                    <HelperText
                      type="error"
                      visible={errors.image}
                      style={styles.errorText}>
                      {touched.image && errors.image}
                    </HelperText>
                  ) : null}

                  <Text style={styles.addressLabel}>Remarks</Text>
                  <View style={styles.sectionStyle}>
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
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {flex: 1},
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  topView: {paddingTop: 10},
  addressLabel: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
    marginBottom: -5,
  },
  imageUpload: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
  sectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  dateSectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
  },
  dateInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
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
