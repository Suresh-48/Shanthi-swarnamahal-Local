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
  Modal,
  ActivityIndicator,
} from 'react-native';
import {TextInput as Input, HelperText} from 'react-native-paper';
import Icon from 'react-native-vector-icons/FontAwesome';
import {Formik} from 'formik';
import * as yup from 'yup';
import Api from '../../Api';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';

export default function CreateTechnician({navigation}) {
  const [nextDueDate, setNextDueDate] = useState('');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [openCreateModal, setOpenCreateModal] = useState(false);

  const phoneRegExp =
    /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

  const errorHandlingSchema = yup.object().shape({
    agencyName: yup.string().required('Agency Name is required'),
    name: yup.string().required('Technician Name is required'),
    phone: yup
      .string()
      .required('Phone Number is required')
      .matches(phoneRegExp, 'Phone Number is not valid')
      .min(10, 'Enter valid Phone Number')
      .max(10, 'Enter valid Phone Number'),
    alternativeNumber: yup
      .string()
      .matches(phoneRegExp, 'Phone Number is not valid')
      .min(10, 'Enter valid Phone Number')
      .max(10, 'Enter valid Phone Number')
      .nullable('Enter valid Phone Number'),
    // address: yup.string().required('Address is required'),
    typeOfService: yup.string().required('Type Of Service is required'),
    warranty: yup.string().required('Warranty is required'),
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

  const submit = (values, {resetForm}) => {
    setOpenCreateModal(true);
    if (values.phone === values.alternativeNumber) {
      setOpenCreateModal(false);
      setAlertModalOpen(true);
    } else {
      Api.post(`api/v1/technician/create`, {
        agencyName: values.agencyName,
        name: values.name,
        phone: values.phone,
        alterNativeNumber: values.alternativeNumber,
        typeOfService: values.typeOfService,
        nextDueDate: values.nextDueDate,
        warranty: values.warranty,
        // address: values.address,
        remarks: values.remarks,
      }).then(response => {
        setOpenCreateModal(false);
        const data = response?.data;
        const technicianId = response?.data?.technicianData?.id;

        if (data.status == 'Created') {
          resetForm({values: ''});
          setNextDueDate('');
          alert(data.message);
          navigation.navigate('technician_list');
        } else {
          alert(data.message);
        }
      });
    }
  };

  return (
    <View style={styles.mainView}>
      <Formik
        // validateOnChange={false}
        validateOnBlur={false}
        initialValues={{
          agencyName: '',
          name: '',
          phone: '',
          alternativeNumber: '',
          typeOfService: '',
          nextDueDate: '',
          warranty: '',
          // address: '',
          remarks: '',
        }}
        validationSchema={errorHandlingSchema}
        onSubmit={(values, {resetForm}) => {
          submit(values, {resetForm});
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
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}>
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
                      onChangeText={text => {
                        // Remove commas and dots from the input
                        const cleanedText = text.replace(/[,\.]/g, '');
                        handleChange('phone')(cleanedText);
                      }}
                      onBlur={handleBlur('phone')}
                      value={values.phone}
                      keyboardType="numeric"
                      maxLength={10}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.phone}
                    style={styles.errorText}>
                    {touched.phone && errors.phone}
                  </HelperText>

                  <Text style={styles.label}> Alternative Phone Number</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder=" Alternative Phone Number"
                      name="alternativeNumber"
                      onChangeText={text => {
                        // Remove commas and dots from the input
                        const cleanedText = text.replace(/[,\.]/g, '');
                        handleChange('alternativeNumber')(cleanedText);
                      }}
                      onBlur={handleBlur('alternativeNumber')}
                      value={values.alternativeNumber}
                      keyboardType="numeric"
                      maxLength={10}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.alternativeNumber}
                    style={styles.errorText}>
                    {touched.alternativeNumber && errors.alternativeNumber}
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
                  <View style={styles.SectionStyle}>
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
                            : 'Select Date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isDatePickerVisible}
                        mode="date"
                        onConfirm={handleDateConfirm}
                        onCancel={hideDatePicker}
                        value={(values.nextDueDate = nextDueDate)}
                        maximumDate={Date.now()}
                      />
                    </TouchableOpacity>
                  </View>
                  <HelperText
                    type="error"
                    visible={!nextDueDate ? errors.nextDueDate : null}
                    style={styles.errorText}>
                    {touched.nextDueDate && errors.nextDueDate}
                  </HelperText>

                  <Text style={styles.label}>Warranty/Insurance</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Warranty/Insurance"
                      name="warranty"
                      onChangeText={handleChange('warranty')}
                      onBlur={handleBlur('warranty')}
                      value={values.warranty}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.warranty}
                    style={styles.errorText}>
                    {touched.warranty && errors.warranty}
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
                      <Text style={styles.createButtonText}>Create</Text>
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
  mainView: {flex: 1, backgroundColor: '#fff'},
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
  sectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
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
  dateInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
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
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
  },
  modalViewAudio: {
    width: 300,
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
    paddingTop: 30,
    padding: 10,
    paddingBottom: 0,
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
