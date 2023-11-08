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
} from 'react-native';
import {View} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Icon from 'react-native-vector-icons/FontAwesome';
import {Appbar, TextInput as Input, HelperText} from 'react-native-paper';
import * as yup from 'yup';
import Api from '../../Api';
import {Dropdown} from 'react-native-element-dropdown';

function EditHoardingsBill(props) {
  const [getDetails, setGetDetails] = useState(props?.route?.params);
  const [fromDatePickerVisibility, setFromDatePickerVisibility] =
    useState(false);
  const [fromDate, setFromDate] = useState(
    moment(props?.route?.params?.fromDate).format('DD MMM YYYY'),
  );
  const [toDatePickerVisibility, setToDatePickerVisibility] = useState(false);
  const [toDate, setToDate] = useState(
    moment(props?.route?.params?.toDate).format('DD MMM YYYY'),
  );
  // const [dealerData, setDealerData] = useState([]);

  const amt = getDetails?.amount?.toString();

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
    const convertDate = moment(date).format('DD MMM YYYY');
    setFromDate(convertDate);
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
    const convertDate = moment(date).format('DD MMM YYYY');
    setToDate(convertDate);
    hideToDatePicker();
  };

  const updateDetails = values => {
    const id = getDetails?.id;
    Api.put(`/api/v1/hoardings/bill/${id}`, {
      headerId: getDetails?.headerId?._id,
      dealer: values.dealer,
      name: values?.name,
      fromDate: values?.fromDate,
      toDate: values?.toDate,
      amount: values?.amount,
      remarks: values?.remarks,
      size: values?.size,
      units: values?.units,
    }).then(res => {
      alert('Update');
      props.navigation.navigate('specific_hoardings_bill_screen');
    });
  };

  // const getAllMasterData = () => {
  //   Api.get('/api/v1/master/').then(res => {
  //     const data = res?.data?.data;
  //     const hoardingDealer = data.filter(
  //       item => item.category === 'Hoarding Dealer',
  //     );
  //     setDealerData(hoardingDealer);
  //   });
  // };

  // const dealearsList = dealerData?.map(item => ({
  //   label: item.agencyName,
  //   value: item.agencyName,
  // }));

  // useEffect(() => {
  //   getAllMasterData();
  // }, []);

  return (
    <View style={styles.mainDiv}>
      <View style={{flex: 1}}>
        <View style={styles.secDiv}>
          <View>
            <Formik
              // validateOnChange={false}
              validateOnBlur={false}
              initialValues={{
                fromDate: fromDate,
                toDate: toDate,
                headerName: getDetails?.headerId?.hoardingsHeaderName,
                dealer: getDetails.dealer,
                name: getDetails?.name,
                size: getDetails?.size,
                amount: amt,
                remarks: getDetails?.remarks,
                units: getDetails?.units,
              }}
              validationSchema={validation}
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
                <View style={{height: '100%'}}>
                  <View style={{height: '85%', padding: 20, paddingBottom: 0}}>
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
                                          fontSize: 12,
                                        }
                                  }>
                                  {` ${
                                    fromDate
                                      ? moment(fromDate).format('DD MMM YYYY')
                                      : 'Select From date'
                                  }`}
                                </Text>
                                <DateTimePickerModal
                                  isVisible={fromDatePickerVisibility}
                                  mode="date"
                                  onConfirm={FromDateConfirm}
                                  onCancel={hideFromDatePicker}
                                  value={(values.fromDate = fromDate)}
                                  // maximumDate={Date.now()}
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
                                          fontSize: 12,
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
                                  // maximumDate={Date.now()}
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
                          {/* <View style={styles.pickerSelectView}>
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
                          </View> */}
                          <View style={styles.SectionStyle}>
                            <TextInput
                              style={styles.inputStyleDis}
                              placeholder="Enter Header Name"
                              name="dealer"
                              onChangeText={handleChange('dealer')}
                              onBlur={handleBlur('dealer')}
                              value={values.dealer}
                              editable={false}
                            />
                          </View>
                          <HelperText
                            type="error"
                            visible={errors.dealer}
                            style={styles.errorText}>
                            {touched.dealer && errors.dealer}
                          </HelperText>

                          <Text style={styles.label}>Header Name</Text>
                          <View style={styles.SectionStyle}>
                            <TextInput
                              style={styles.inputStyleDis}
                              placeholder="Enter Header Name"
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
                      <Text style={styles.createButtonText}>Save Changes</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </Formik>
          </View>
        </View>
      </View>
    </View>
  );
}

export default EditHoardingsBill;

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
  inputStyleDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    backgroundColor: '#dddddd',
    color: 'black',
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
