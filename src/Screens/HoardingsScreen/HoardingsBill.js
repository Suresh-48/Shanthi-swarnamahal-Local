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
  View,
} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Icon from 'react-native-vector-icons/FontAwesome';
import {TextInput as Input, HelperText} from 'react-native-paper';
import * as yup from 'yup';
import {useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Api from '../../Api';
import {Dropdown} from 'react-native-element-dropdown';

function HoardingsBill() {
  const [fromDatePickerVisibility, setFromDatePickerVisibility] =
    useState(false);
  const [fromDate, setFromDate] = useState('');
  const [toDatePickerVisibility, setToDatePickerVisibility] = useState(false);
  const [toDate, setToDate] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [userRole, setUserRole] = useState('');
  const [dataAccess, setDataAccess] = useState('');
  const [data, setData] = useState([]);
  const [headerId, setHeaderId] = useState();
  const [dealerData, setDealerData] = useState([]);

  const isFocused = useIsFocused();

  const validation = yup.object().shape({
    fromDate: yup.string().required('From Date is required'),
    toDate: yup.string().required('To Date is required'),
    dealer: yup
      .string()
      .typeError('Dealer is required')
      .required('Dealer is required'),
    headerName: yup
      .string()
      .typeError('Header Name is required')
      .required('Header Name is required'),
    name: yup.string().required('Name is required'),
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
    setIsLoading(true);
    Api.post('/api/v1/hoardings/bill', {
      headerId: headerId,
      dealer: values.dealer,
      name: values.name,
      fromDate: moment(values.fromDate).format('DD MMM YYYY'),
      toDate: moment(values.toDate).format('DD MMM YYYY'),
      amount: values.amount,
      remarks: values.remarks,
      size: values.size,
      units: values.units,
    }).then(res => {
      setIsLoading(false);
      alert('Created Successfully');
      resetForm({values: ''});
      setFromDate('');
      setToDate('');
    });
  };

  const getAllMasterData = () => {
    Api.get('/api/v1/master/').then(res => {
      const data = res?.data?.data;
      const hoardingDealer = data.filter(
        item => item.category === 'Hoarding Dealer',
      );
      setDealerData(hoardingDealer);
    });
  };

  const dealearsList = dealerData?.map(item => ({
    label: item.agencyName,
    value: item.agencyName,
  }));

  const headerData = data?.map(item => ({
    label: item.hoardingsHeaderName,
    value: item.hoardingsHeaderName,
    id: item.id,
  }));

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
      getAllMasterData();
    }
    return () => {
      setIsLoading(true);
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
                    dealer: '',
                    headerName: '',
                    name: '',
                    size: '',
                    amount: '',
                    remarks: '',
                    units: '',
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
                                  <Text style={styles.label}>From Date</Text>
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
                                          : 'Select From Date'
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
                                  <Text style={styles.label}>To Date</Text>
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
                                          : 'Select To Date'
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

                              <Text style={styles.label}>Dealer</Text>
                              <View style={styles.pickerSelectView}>
                                <Dropdown
                                  style={styles.button1}
                                  dropdownPosition="vertical"
                                  placeholderStyle={styles.placeholderStyle1}
                                  selectedTextStyle={styles.selectedTextStyle1}
                                  itemTextStyle={styles.styleText}
                                  inputSearchStyle={styles.inputSearchStyle}
                                  containerStyle={styles.containerStyle}
                                  iconStyle={styles.iconStyle1}
                                  data={dealearsList ? dealearsList : null}
                                  search
                                  maxHeight={300}
                                  labelField="label"
                                  valueField="value"
                                  placeholder="Select Dealer"
                                  searchPlaceholder="Search..."
                                  value={values.dealer}
                                  onChange={value => {
                                    setFieldValue('dealer', value.value);
                                  }}
                                />
                              </View>
                              <HelperText
                                type="error"
                                visible={errors.dealer}
                                style={styles.errorText}>
                                {touched.dealer && errors.dealer}
                              </HelperText>

                              <Text style={styles.label}>Header Name</Text>
                              <View style={styles.pickerSelectView}>
                                <Dropdown
                                  style={styles.button1}
                                  dropdownPosition="vertical"
                                  placeholderStyle={styles.placeholderStyle1}
                                  selectedTextStyle={styles.selectedTextStyle1}
                                  itemTextStyle={styles.styleText}
                                  inputSearchStyle={styles.inputSearchStyle}
                                  containerStyle={styles.containerStyle}
                                  iconStyle={styles.iconStyle1}
                                  data={headerData ? headerData : null}
                                  search
                                  maxHeight={300}
                                  labelField="label"
                                  valueField="value"
                                  placeholder="Select Header Name"
                                  searchPlaceholder="Search..."
                                  value={values.headerName}
                                  onChange={value => {
                                    setFieldValue('headerName', value.value);
                                    setHeaderId(value.id);
                                  }}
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

                              <Text style={styles.label}>Units</Text>
                              <View style={styles.SectionStyle}>
                                <TextInput
                                  style={styles.inputStyle}
                                  placeholder="Enter Units"
                                  name="units"
                                  onChangeText={handleChange('units')}
                                  onBlur={handleBlur('units')}
                                  value={values.units}
                                />
                              </View>
                              <HelperText
                                type="error"
                                visible={errors.units}
                                style={styles.errorText}>
                                {touched.units && errors.units}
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
      ) : (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <Text>No Permission!</Text>
        </View>
      )}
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
    paddingBottom: 9,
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
  containerStyle: {
    borderWidth: 0.5,
    borderColor: 'black',
    borderRadius: 5,
  },
});
