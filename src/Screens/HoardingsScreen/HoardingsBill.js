import {Formik} from 'formik';
import moment from 'moment';
import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import {View} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import Icon from 'react-native-vector-icons/FontAwesome';
import {Appbar, TextInput as Input, HelperText} from 'react-native-paper';
import * as yup from 'yup';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from '../../Api';

function HoardingsBill() {
  const [fromDatePickerVisibility, setFromDatePickerVisibility] =
    useState(false);
  const [fromDate, setFromDate] = useState('');
  const [toDatePickerVisibility, setToDatePickerVisibility] = useState(false);
  const [toDate, setToDate] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [dataAccess, setDataAccess] = useState('');
  const [data, setData] = useState([]);

  const isFocused = useIsFocused();

  const validation = yup.object().shape({
    fromDate: yup.string().required('From Date is required'),
    toDate: yup.string().required('To Date is required'),
    headerName: yup
      .string()
      .typeError('Header Name is required')
      .required('Header Name is required'),
    name: yup.string().required('Name is required'),
    // size: yup.string().required('Size is required'),
    amount: yup.string().required('Amount is required'),
  });

  // From Date
  const hideFromDatePicker = () => {
    setFromDatePickerVisibility(false);
  };

  const showFromDatePicker = () => {
    setFromDatePickerVisibility(true);
  };

  const FromDateConfirm = date => {
    setFromDate(date);
    hideFromDatePicker();
  };

  // To Date
  const hideToDatePicker = () => {
    setToDatePickerVisibility(false);
  };

  const showToDatePicker = () => {
    setToDatePickerVisibility(true);
  };

  const ToDateConfirm = date => {
    setToDate(date);
    hideToDatePicker();
  };

  const getHeaderName = () => {
    Api.get('/api/v1/hoardings/data').then(res => {
      const data = res?.data?.data;
      setData(data);
      setIsLoading(false);
    });
  };

  const postBilldata = (values, {resetForm}) => {
    Api.post('/api/v1/hoardings/bill', {
      headerId: values.headerName,
      name: values.name,
      fromDate: moment(values.fromDate).format('DD MMM YYYY'),
      toDate: moment(values.toDate).format('DD MMM YYYY'),
      amount: values.amount,
      remarks: values.remarks,
      size: values.size,
    }).then(res => {
      alert('Created Successfully');
      resetForm({values: ''});
      setFromDate('');
      setToDate('');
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
      setIsLoading(false);
      setFromDate('');
      setToDate('');
    };
  }, [isFocused]);

  return (
    <View style={styles.mainDiv}>
      {userRole === 'super_admin' || dataAccess[0]?.hoardingsCreate ? (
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
                    fromDate: fromDate,
                    toDate: toDate,
                    headerName: '',
                    name: '',
                    size: '',
                    amount: '',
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
                    <View style={{height: '100%'}}>
                      <View
                        style={{height: '85%', padding: 20, paddingBottom: 0}}>
                        <ScrollView
                          keyboardShouldPersistTaps="handled"
                          showsVerticalScrollIndicator={false}>
                          <KeyboardAvoidingView enabled>
                            <View>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  justifyContent: 'space-between',
                                }}>
                                <View style={{width: '47%'}}>
                                  <TouchableOpacity
                                    style={styles.dateInputStyle}
                                    onPress={showFromDatePicker}>
                                    <Icon
                                      name="calendar"
                                      size={18}
                                      color="#0D59A9"
                                    />
                                    <Text
                                      style={
                                        !fromDate
                                          ? {
                                              paddingLeft: 10,
                                              color: 'gray',
                                              fontSize: 12,
                                            }
                                          : {
                                              paddingLeft: 10,
                                              color: 'black',
                                              fontSize: 15,
                                            }
                                      }>
                                      {` ${
                                        fromDate
                                          ? moment(fromDate).format(
                                              'DD MMM YYYY',
                                            )
                                          : 'Select From date'
                                      }`}
                                    </Text>
                                    <DateTimePickerModal
                                      isVisible={fromDatePickerVisibility}
                                      mode="date"
                                      onConfirm={FromDateConfirm}
                                      onCancel={hideFromDatePicker}
                                      value={(values.fromDate = fromDate)}
                                      maximumDate={Date.now()}
                                    />
                                  </TouchableOpacity>
                                  <HelperText
                                    type="error"
                                    visible={errors.fromDate}
                                    style={styles.errorText}>
                                    {!fromDate
                                      ? touched.fromDate && errors.fromDate
                                      : null}
                                  </HelperText>
                                </View>
                                <View style={{width: '47%'}}>
                                  <TouchableOpacity
                                    style={styles.dateInputStyle}
                                    onPress={showToDatePicker}>
                                    <Icon
                                      name="calendar"
                                      size={18}
                                      color="#0D59A9"
                                    />
                                    <Text
                                      style={
                                        !toDate
                                          ? {
                                              paddingLeft: 10,
                                              color: 'gray',
                                              fontSize: 12,
                                            }
                                          : {
                                              paddingLeft: 10,
                                              color: 'black',
                                              fontSize: 15,
                                            }
                                      }>
                                      {` ${
                                        toDate
                                          ? moment(toDate).format('DD MMM YYYY')
                                          : 'Select To date'
                                      }`}
                                    </Text>
                                    <DateTimePickerModal
                                      isVisible={toDatePickerVisibility}
                                      mode="date"
                                      onConfirm={ToDateConfirm}
                                      onCancel={hideToDatePicker}
                                      value={(values.toDate = toDate)}
                                    />
                                  </TouchableOpacity>
                                  <HelperText
                                    type="error"
                                    visible={errors.toDate}
                                    style={styles.errorText}>
                                    {!toDate
                                      ? touched.toDate && errors.toDate
                                      : null}
                                  </HelperText>
                                </View>
                              </View>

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
                                    label: list?.hoardingsHeaderName,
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
                                    const cleanedText = text.replace(
                                      /[,\.]/g,
                                      '',
                                    );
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

                              <Text style={styles.label}>Size</Text>
                              <View style={styles.SectionStyle}>
                                <TextInput
                                  style={styles.inputStyle}
                                  placeholder="Enter Size"
                                  name="size"
                                  onChangeText={handleChange('size')}
                                  onBlur={handleBlur('size')}
                                  value={values.size}
                                  keyboardType="numeric"
                                />
                              </View>
                              <HelperText
                                type="error"
                                visible={errors.size}
                                style={styles.errorText}>
                                {touched.size && errors.size}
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
                            </View>
                          </KeyboardAvoidingView>
                        </ScrollView>
                      </View>
                      <View style={styles.createSectionStyle}>
                        <TouchableOpacity
                          style={styles.createButton}
                          onPress={handleSubmit}>
                          <Text style={styles.createButtonText}>Create</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}
                </Formik>
              </View>
            </View>
          )}
        </View>
      ) : null}
    </View>
  );
}

export default HoardingsBill;

const styles = StyleSheet.create({
  mainDiv: {flex: 1, backgroundColor: '#fff'},
  secDiv: {flex: 1},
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
    height: 40,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  createSectionStyle: {
    height: '15%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 20,
    paddingRight: 20,
    backgroundColor: '#dddddd',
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
});
