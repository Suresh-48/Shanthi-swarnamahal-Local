import {Formik} from 'formik';
import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import {HelperText} from 'react-native-paper';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import * as yup from 'yup';
import Api from '../../Api';
import {AACHARI} from '../../Constants/role'

export default function JewelMaking(props) {
  const [selectedDate, setSelectedDate] = useState('');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [data, setData] = useState([]);
  const [aachariData,setAachariData] = useState([]);

  const role = AACHARI;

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

  const errorHandlingSchema = yup.object().shape({
    type: yup
      .string()
      .typeError('Status is required')
      .required('Status is required'),
    jewelModel: yup.string().required('Jewel Modal is required'),
    aachari: yup
      .string()
      .typeError('Aachari is required')
      .required('Aachari is required'),
    netRate: yup.string().required('Net Rate is required'),
    selectedDate: yup.string().required('Selected Date is required'),
    typeOfGold: yup.string().required('Type Of Gold is required'),
    status: yup
      .string()
      .typeError('Status is required')
      .required('Status is required'),
  });

  const submit = (values, {resetForm}) => {
    Api.post('api/v1/jewel/create', {
      type: values.type,
      jewelModel: values.jewelModel,
      aachariId: values.aachari,
      netRate: values.netRate,
      typeOfGold: values.typeOfGold,
      deliveryDate: values.selectedDate,
      status: values.status,
    }).then(res => {
      const data = res?.data?.jewelMakingData;
      setData(data);
      alert('Jewel Making Created Successfully');
      resetForm({values: ''});
      setSelectedDate('');
      props.navigation.navigate('jewel_makings_list');
    });
  };

  const getUserEmployee = values => {
    Api.get(`api/v1/user/employee/list`, {
      params: {
        role: role,
      },
    }).then(res => {
      const aachariData = res?.data?.userData;
      setAachariData(...aachariData);
    });
  };

  useEffect(()=>{
    getUserEmployee();
  },[])

  return (
    <View style={styles.mainView}>
      <Formik
        initialValues={{
          type: '',
          jewelModel: '',
          aachari: '',
          netRate: '',
          selectedDate: '',
          typeOfGold: '',
          status: 'Open',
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
          <View style={styles.mainViewSec}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View>
                <KeyboardAvoidingView enabled>
                  <Text style={styles.label}>Type</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Select Type',
                        value: null,
                        color: 'gray',
                      }}
                      style={{placeholder: {color: 'gray'}}}
                      items={[
                        {label: 'Jewel Making', value: 'Jewel Making'},
                        {label: 'Repair', value: 'Repair'},
                      ]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('type', itemValue);
                      }}
                      name="type"
                      value={values.type}
                      useNativeAndroidPickerStyle={true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.type}
                    style={styles.errorText}>
                    {touched.type && errors.type}
                  </HelperText>

                  <Text style={styles.label}>Jewel Model</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Jewel Model"
                      name="jewelModel"
                      onChangeText={handleChange('jewelModel')}
                      onBlur={handleBlur('jewelModel')}
                      value={values.jewelModel}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.jewelModel}
                    style={styles.errorText}>
                    {touched.jewelModel && errors.jewelModel}
                  </HelperText>

                  <Text style={styles.label}>Select Aachari</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Select Aachari',
                        value: null,
                      }}
                      style={{placeholder: {color: 'gray'}}}
                      items={aachariData?.map(list => ({
                        label: list?.name,
                        value: list?.id,
                      }))}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('aachari', itemValue);
                      }}
                      name="aachari"
                      value={values.aachari}
                      useNativeAndroidPickerStyle={true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.aachari}
                    style={styles.errorText}>
                    {touched.aachari && errors.aachari}
                  </HelperText>

                  <Text style={styles.label}>Net Rate</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Net Rate"
                      name="netRate"
                      onChangeText={handleChange('netRate')}
                      onBlur={handleBlur('netRate')}
                      value={values.netRate}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.netRate}
                    style={styles.errorText}>
                    {touched.netRate && errors.netRate}
                  </HelperText>

                  <Text style={styles.label}>Delivery Date</Text>
                  <View style={styles.sectionStyle}>
                    <TouchableOpacity
                      style={styles.dateInputStyle}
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
                            : 'Select date'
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

                  <Text style={styles.label}>Type Of Gold</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Type Of Gold"
                      name="typeOfGold"
                      onChangeText={handleChange('typeOfGold')}
                      onBlur={handleBlur('typeOfGold')}
                      value={values.typeOfGold}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.typeOfGold}
                    style={styles.errorText}>
                    {touched.typeOfGold && errors.typeOfGold}
                  </HelperText>

                  <Text style={styles.label}>Status</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Open',
                        value: 'Open',
                        color: 'gray',
                      }}
                      style={{placeholder: {color: 'black'}}}
                      items={[
                        {label: 'Inprogress', value: 'Inprogress'},
                        {label: 'Review', value: 'Review'},
                      ]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('status', itemValue);
                      }}
                      name="status"
                      value={values.status}
                      useNativeAndroidPickerStyle={true}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.status}
                    style={styles.errorText}>
                    {touched.status && errors.status}
                  </HelperText>

                  <View style={styles.sectionStyle}>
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
  mainView: {flex: 1},
  mainViewSec: {paddingTop: 10,paddingBottom:5},
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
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
  sectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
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
});
