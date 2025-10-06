import moment from 'moment';
import React, {useEffect, useState} from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {TextInput as Input, HelperText} from 'react-native-paper';
import {Formik} from 'formik';
import * as yup from 'yup';
import Icon from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Api from '../../Api';
import AsyncStorage from '@react-native-async-storage/async-storage';

function ExpensesEdit(props) {
  const [getDetails, setGetDetails] = useState(props?.route.params);
  const [date, setDate] = useState('');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [dueDate, setDueDate] = useState('');
  const [isDueDatePickerVisible, setDueDatePickerVisibility] = useState(false);
  const [userRole, setUserRole] = useState('');

  const validation = yup.object().shape({
    name: yup.string().required('Name is required'),
    // id: yup.string().required('Id is required'),
    amount: yup.string().required('Amount is required'),
    // remarks: yup.string().required('Remarks is required'),
  });

  // Update date

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    const changeDate = moment(date).format('DD MMM YYYY');
    setDate(changeDate);
    hideDatePicker();
  };

  // update Due Date

  const showDueDatePicker = () => {
    setDueDatePickerVisibility(true);
  };

  const hideDueDatePicker = () => {
    setDueDatePickerVisibility(false);
  };

  const handleDueDateConfirm = date => {
    const changeDate = moment(date).format('DD MMM YYYY');
    setDueDate(changeDate);
    hideDueDatePicker();
  };

  const updateDetails = values => {
    const id = getDetails?.id;
    Api.put(`/api/v1/expenses/bill/${id}`, {
      headerId: getDetails?.headerId?._id,
      name: values.name,
      date: date ? date : values.date,
      amount: values.amount,
      // dueDate: dueDate ? dueDate : values.dueDate,
      remarks: values.remarks,
    }).then(res => {
      alert('Update Successfully');
    });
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
  }, []);

  return (
    <View style={styles.mainDiv}>
      <View style={{padding: 20, paddingBottom: 0}}>
        <Formik
          validationSchema={validation}
          initialValues={{
            headerName: getDetails?.headerId?.expensesHeaderName,
            name: getDetails?.name,
            // id: getDetails?.billId,
            date: date ? date : getDetails?.date,
            amount: getDetails?.amount,
            // dueDate: dueDate ? dueDate : getDetails?.dueDate,
            remarks: getDetails?.remarks,
          }}
          onSubmit={values => updateDetails(values)}>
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
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}>
              <KeyboardAvoidingView enabled>
                <View style={{width: '100%'}}>
                  <Text style={styles.label}>Date</Text>
                  <View style={styles.panSectionStyle}>
                    <TouchableOpacity
                      style={styles.dateInputStyle}
                      onPress={showDatePicker}>
                      <Icon name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={
                          !date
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
                          date
                            ? moment(date).format('DD MMM YYYY')
                            : values?.date
                            ? moment(values?.date).format('DD MMM YYYY')
                            : 'Select date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isDatePickerVisible}
                        mode="date"
                        onConfirm={handleDateConfirm}
                        onCancel={hideDatePicker}
                        value={values.date}
                        maximumDate={new Date()}
                        minimumDate={
                          userRole === 'super_admin' ? null : new Date()
                        }
                      />
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.label}>Header Name</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyleDis}
                      placeholder="Header Name"
                      name="headerName"
                      onChangeText={handleChange('headerName')}
                      onBlur={handleBlur('headerName')}
                      value={values.headerName}
                      editable={false}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.headerName}
                    style={styles.errorText}>
                    {touched.headerName && errors.headerName}
                  </HelperText>
                  <Text style={styles.label}>Name</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Enter Name"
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

                  {/* <Text style={styles.label}>Id</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Enter Id"
                      name="id"
                      onChangeText={handleChange('id')}
                      onBlur={handleBlur('id')}
                      value={values.id}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.id}
                    style={styles.errorText}>
                    {touched.id && errors.id}
                  </HelperText> */}

                  <Text style={styles.label}>Amount</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Enter Amount"
                      name="amount"
                      onChangeText={text => {
                        // Remove commas and dots from the input
                        const cleanedText = text.replace(/[,\.]/g, '');
                        handleChange('amount')(cleanedText);
                      }}
                      onBlur={handleBlur('amount')}
                      value={values.amount.toString()}
                      keyboardType="numeric"
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.amount}
                    style={styles.errorText}>
                    {touched.amount && errors.amount}
                  </HelperText>

                  {/* <Text style={styles.label}>Due Date</Text>
                  <View style={styles.panSectionStyle}>
                    <TouchableOpacity
                      style={styles.dateInputStyle}
                      onPress={showDueDatePicker}>
                      <Icon name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={
                          !dueDate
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
                          dueDate
                            ? moment(dueDate).format('DD MMM YYYY')
                            : values?.dueDate
                            ? moment(values?.dueDate).format('DD MMM YYYY')
                            : 'Select Due date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isDueDatePickerVisible}
                        mode="date"
                        onConfirm={handleDueDateConfirm}
                        onCancel={hideDueDatePicker}
                        value={values.dueDate}
                        // maximumDate={new Date()}
                      />
                    </TouchableOpacity>
                  </View> */}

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

                  <View style={styles.createSectionStyle}>
                    <TouchableOpacity
                      style={styles.createButton}
                      onPress={handleSubmit}>
                      <Text style={styles.createButtonText}>Save Changes</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </KeyboardAvoidingView>
            </ScrollView>
          )}
        </Formik>
      </View>
    </View>
  );
}

export default ExpensesEdit;

const styles = StyleSheet.create({
  mainDiv: {flex: 1, backgroundColor: '#fff'},
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
    width: '100%',
    paddingLeft: 0,
  },
  SectionStyle: {
    width: '100%',
    paddingLeft: 0,
    paddingRight: 0,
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
    color: 'black',
  },
  inputStyleDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    color: 'black',
    backgroundColor: '#dddddd',
  },
  panSectionStyle: {
    width: '100%',
    paddingTop: 3,
    paddingBottom: 20,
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
  createSectionStyle: {
    width: '100%',
    borderRadius: 15,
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
  createButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
