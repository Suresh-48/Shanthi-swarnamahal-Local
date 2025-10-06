import {Formik} from 'formik';
import * as yup from 'yup';
import React, {useEffect, useState} from 'react';
import {
  KeyboardAvoidingView,
  TextInput,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {Appbar, TextInput as Input, HelperText} from 'react-native-paper';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import Icon from 'react-native-vector-icons/FontAwesome';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from '../../Api';

function ExpensesBill() {
  const [data, setData] = useState([]);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [headerDate, setHeaderDate] = useState(new Date());
  const [isDueDatePickerVisible, setDueDatePickerVisibility] = useState(false);
  const [headerDueDate, setDueHeaderDate] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [userRole, setUserRole] = useState('');
  const [dataAccess, setDataAccess] = useState('');

  const isFocused = useIsFocused();

  // Header Date
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    setFilterDate(date);
    setHeaderDate(date);
    hideDatePicker();
  };

  // Due Date
  const showDueDatePicker = () => {
    setDueDatePickerVisibility(true);
  };

  const hideDueDatePicker = () => {
    setDueDatePickerVisibility(false);
  };

  const handleDueDateConfirm = date => {
    setDueHeaderDate(date);
    hideDueDatePicker();
  };

  const validation = yup.object().shape({
    headerName: yup
      .string()
      .typeError('Header Name is required')
      .required('Header Name is required'),
    name: yup.string().required('Name is required'),
    // id: yup.string().required('Id is required'),
    // headerDate: yup.string().required('Date is required'),
    amount: yup.string().required('Amount is required'),
    // headerDueDate: yup.string().required('Due Date is required'),
    // remarks: yup.string().required('Remarks is required'),
  });

  const getHeaderName = () => {
    Api.get('/api/v1/expenses/data').then(res => {
      const data = res?.data?.data;
      setData(data);
      setIsLoading(false);
    });
  };

  const postBilldata = (values, {resetForm}) => {
    Api.post('/api/v1/expenses/bill', {
      headerId: values.headerName,
      name: values.name,
      date: moment(values.headerDate).format('DD MMM YYYY'),
      amount: values.amount,
      // dueDate: moment(values.headerDueDate).format('DD MMM YYYY'),
      remarks: values.remarks,
      // filterDate: filterDate,
    }).then(res => {
      alert('Created Successfully');
      resetForm({values: ''});
      // setHeaderDate('');
      setDueHeaderDate('');
    });
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const value = await AsyncStorage.getItem('dataAccess');
        if (value !== null) {
          // The value previously saved in AsyncStorage as a string
          const dataAccess = JSON.parse(value);
          // Do something with the retrieved dataAccess object
          setDataAccess(dataAccess);
        }

        const userRole = await AsyncStorage.getItem('role');
        setUserRole(userRole);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
    if (isFocused) {
      getHeaderName();
    }
    return () => {
      setIsLoading(true);
    };
  }, [isFocused]);

  return (
    <View style={styles.mainDiv}>
      {userRole === 'super_admin' || dataAccess[0]?.expensesCreate ? (
        <View style={{flex: 1}}>
          {isLoading ? (
            <View style={{flex: 1, justifyContent: 'center'}}>
              <ActivityIndicator size={38} color={'#0D59A9'} />
            </View>
          ) : (
            <View style={styles.secDiv}>
              <View>
                <Formik
                  // validateOnChange={false}
                  validateOnBlur={false}
                  initialValues={{
                    headerName: '',
                    name: '',
                    // id: '',
                    headerDate: '',
                    amount: '',
                    // headerDueDate: '',
                    remarks: '',
                  }}
                  validationSchema={validation}
                  onSubmit={(values, {resetForm}) =>
                    postBilldata(values, {resetForm})
                  }>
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
                      <ScrollView
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}>
                        <KeyboardAvoidingView enabled>
                          <Text style={styles.label}>Date</Text>
                          <View style={styles.SectionStyle}>
                            <TouchableOpacity
                              style={styles.dateInputStyle}
                              onPress={showDatePicker}>
                              <Icon name="calendar" size={22} color="#0D59A9" />
                              <Text
                                style={
                                  !headerDate
                                    ? {
                                        paddingLeft: 10,
                                        color: 'gray',
                                        fontSize: 15,
                                      }
                                    : {
                                        paddingLeft: 10,
                                        color: 'black',
                                        fontSize: 15,
                                      }
                                }>
                                {` ${
                                  headerDate
                                    ? moment(headerDate).format('DD MMM YYYY')
                                    : 'Select Date'
                                }`}
                              </Text>
                              <DateTimePickerModal
                                isVisible={isDatePickerVisible}
                                mode="date"
                                onConfirm={handleDateConfirm}
                                onCancel={hideDatePicker}
                                value={(values.headerDate = headerDate)}
                                maximumDate={Date.now()}
                              />
                            </TouchableOpacity>
                          </View>
                          <HelperText
                            type="error"
                            visible={!headerDate ? errors.headerDate : null}
                            style={styles.errorText}>
                            {touched.headerDate && errors.headerDate}
                          </HelperText>

                          <Text style={styles.label}>Header Name</Text>
                          <View style={styles.pickerSelectView}>
                            <RNPickerSelect
                              placeholder={{
                                label: 'Select Header Name',
                                value: null,
                                color: 'gray',
                              }}
                              style={{placeholder: {color: 'gray'}}}
                              items={data?.map(list => ({
                                label: list?.expensesHeaderName,
                                value: list?.id,
                              }))}
                              onValueChange={(itemValue, itemIndex) => {
                                setFieldValue('headerName', itemValue);
                              }}
                              name="headerName"
                              value={values.headerName}
                              useNativeAndroidPickerStyle={true}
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
                              value={values.amount}
                              keyboardType="numeric"
                            />
                          </View>
                          <HelperText
                            type="error"
                            visible={errors.amount}
                            style={styles.errorText}>
                            {touched.amount && errors.amount}
                          </HelperText>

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
                          </HelperText>

                          <Text style={styles.label}>Due Date</Text>
                          <View style={styles.SectionStyle}>
                            <TouchableOpacity
                              style={styles.dateInputStyle}
                              onPress={showDueDatePicker}>
                              <Icon name="calendar" size={22} color="#0D59A9" />
                              <Text
                                style={
                                  !headerDueDate
                                    ? {
                                        paddingLeft: 10,
                                        color: 'gray',
                                        fontSize: 15,
                                      }
                                    : {
                                        paddingLeft: 10,
                                        color: 'black',
                                        fontSize: 15,
                                      }
                                }>
                                {` ${
                                  headerDueDate
                                    ? moment(headerDueDate).format(
                                        'DD MMM YYYY',
                                      )
                                    : 'Select Date'
                                }`}
                              </Text>
                              <DateTimePickerModal
                                isVisible={isDueDatePickerVisible}
                                mode="date"
                                onConfirm={handleDueDateConfirm}
                                onCancel={hideDueDatePicker}
                                value={(values.headerDueDate = headerDueDate)}
                                // maximumDate={new Date()}
                              />
                            </TouchableOpacity>
                          </View>
                          <HelperText
                            type="error"
                            visible={
                              !headerDueDate ? errors.headerDueDate : null
                            }
                            style={styles.errorText}>
                            {touched.headerDueDate && errors.headerDueDate}
                          </HelperText> */}

                          <View style={styles.createSectionStyle}>
                            <TouchableOpacity
                              style={styles.createButton}
                              onPress={handleSubmit}>
                              <Text style={styles.createButtonText}>
                                Create
                              </Text>
                            </TouchableOpacity>
                          </View>
                        </KeyboardAvoidingView>
                      </ScrollView>
                    </View>
                  )}
                </Formik>
              </View>
            </View>
          )}
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text>No Permission!</Text>
        </View>
      )}
    </View>
  );
}

export default ExpensesBill;

const styles = StyleSheet.create({
  mainDiv: {flex: 1, backgroundColor: '#fff'},
  secDiv: {padding: 20, flex: 1, paddingBottom: 0},
  pickerSelectView: {
    width: '100%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 45,
    marginTop: 2,
  },
  dropdown: {
    height: 45,
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    width: '100%',
  },
  placeholderStyle: {
    fontSize: 14,
    color: 'gray',
  },
  selectedTextStyle: {
    fontSize: 16,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    color: '#0D59A9',
  },
  SectionStyle: {
    width: '100%',
    paddingTop: 3,
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingTop: 0,
    paddingBottom: 5,
    paddingLeft: 0,
  },
  dateInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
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
