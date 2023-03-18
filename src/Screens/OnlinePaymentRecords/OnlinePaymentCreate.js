import {Formik} from 'formik';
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
import moment from 'moment';
import Icon from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import * as yup from 'yup';

const errorHandlingSchema = yup.object().shape({
  googlePay: yup.number().required('Googlepay Number is required'),
  phonepay: yup.number().required('Phonepay Number is required'),
  debitcard: yup.number().required('Debit card Number is required'),
  others: yup.string().required('Other details required'),
  total: yup.number().required('Total is required'),
  remarks: yup.string().required('Remarks is required'),
  fromDate: yup.string().required('From date is required'),
  toDate: yup.string().required('To date is required'),
});

const submit = (values, {resetForm}) => {
  console.log('values', values);
};

function OnlinePaymentCreate() {
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [fromDate, setFromDate] = useState('');
  const [datePickerVisible, setDatePickerVisisble] = useState(false);
  const [toDate, setToDate] = useState('');

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    setFromDate(date);
    hideDatePicker();
  };

  const showedDatePicker = () => {
    setDatePickerVisisble(true);
  };

  const hidedDatePicker = () => {
    setDatePickerVisisble(false);
  };

  const handledDateConfirm = date => {
    setToDate(date);
    hidedDatePicker();
  };

  return (
    <View>
      <Formik
        initialValues={{
          googlePay: '',
          phonepay: '',
          debitcard: '',
          others: '',
          total: '',
          remarks: '',
          fromDate: '',
          toDate: '',
        }}
        validationSchema={errorHandlingSchema}
        onSubmit={values => {
          // submit(values, {resetForm});
          console.log('values', values);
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
                  <Text style={styles.label}>From Date</Text>
                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.dateInputStyle}
                      onPress={showDatePicker}>
                      <Icon name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={
                          !fromDate
                            ? {paddingLeft: 10, color: 'gray', fontSize: 15}
                            : {
                                paddingLeft: 10,
                                color: 'black',
                                fontSize: 15,
                              }
                        }>
                        {` ${
                          fromDate
                            ? moment(fromDate).format('DD MMM YYYY')
                            : 'Select Date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isDatePickerVisible}
                        mode="date"
                        onConfirm={handleDateConfirm}
                        onCancel={hideDatePicker}
                        value={(values.fromDate = fromDate)}
                        maximumDate={new Date()}
                      />
                    </TouchableOpacity>
                  </View>
                  <HelperText
                    type="error"
                    visible={!fromDate ? errors.fromDate : null}
                    style={styles.errorText}>
                    {touched.fromDate && errors.fromDate}
                  </HelperText>

                  <Text style={styles.label}>To Date</Text>
                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.dateInputStyle}
                      onPress={showedDatePicker}>
                      <Icon name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={
                          !toDate
                            ? {paddingLeft: 10, color: 'gray', fontSize: 15}
                            : {
                                paddingLeft: 10,
                                color: 'black',
                                fontSize: 15,
                              }
                        }>
                        {` ${
                          toDate
                            ? moment(toDate).format('DD MMM YYYY')
                            : 'Select Date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={datePickerVisible}
                        mode="date"
                        onConfirm={handledDateConfirm}
                        onCancel={hidedDatePicker}
                        value={(values.toDate = toDate)}
                        maximumDate={new Date()}
                      />
                    </TouchableOpacity>
                  </View>
                  <HelperText
                    type="error"
                    visible={!toDate ? errors.toDate : null}
                    style={styles.errorText}>
                    {touched.toDate && errors.toDate}
                  </HelperText>

                  <Text style={styles.label}>Google Pay</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="googlepay number"
                      name="googlePay"
                      onChangeText={handleChange('googlePay')}
                      onBlur={handleBlur('googlePay')}
                      value={values.googlePay}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.googlePay}
                    style={styles.errorText}>
                    {touched.googlePay && errors.googlePay}
                  </HelperText>

                  <Text style={styles.label}>Phone Pay</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="phonepay number"
                      name="phonepay"
                      onChangeText={handleChange('phonepay')}
                      onBlur={handleBlur('phonepay')}
                      value={values.phonepay}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.phonepay}
                    style={styles.errorText}>
                    {touched.phonepay && errors.phonepay}
                  </HelperText>

                  <Text style={styles.label}>Debit Card</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="debit card number"
                      name="debitcard"
                      onChangeText={handleChange('debitcard')}
                      onBlur={handleBlur('debitcard')}
                      value={values.debitcard}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.debitcard}
                    style={styles.errorText}>
                    {touched.debitcard && errors.debitcard}
                  </HelperText>

                  <Text style={styles.label}>Others</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="others.."
                      name="others"
                      onChangeText={handleChange('others')}
                      onBlur={handleBlur('others')}
                      value={values.others}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.others}
                    style={styles.errorText}>
                    {touched.others && errors.others}{' '}
                  </HelperText>

                  <Text style={styles.label}>Total</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Total"
                      name="total"
                      onChangeText={handleChange('total')}
                      onBlur={handleBlur('total')}
                      value={values.total}
                    />
                  </View>
                  <HelperText
                    type="error"
                    visible={errors.total}
                    style={styles.errorText}>
                    {touched.total && errors.total}
                  </HelperText>

                  <Text style={styles.label}>Remarks</Text>
                  <View style={styles.sectionStyle}>
                    <TextInput
                      style={styles.inputStyle}
                      placeholder="Remarks"
                      name="remarks"
                      onChangeText={handleChange('remarks')}
                      onBlur={handleBlur('remarks')}
                      value={values.remarks}
                    />
                  </View>
                  <HelperText
                    style={styles.errorText}
                    type="error"
                    visible={errors.remarks}>
                    {touched.remarks && errors.remarks}
                  </HelperText>

                  <View style={styles.createSectionStyle}>
                    <TouchableOpacity
                      style={styles.createButton}
                      onPress={handleSubmit}>
                      <Text style={styles.createButtonText}>
                        Confirm Payment
                      </Text>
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

export default OnlinePaymentCreate;

const styles = StyleSheet.create({
  mainView: {flex: 1, backgroundColor: '#fff'},
  topView: {paddingTop: 10},
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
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
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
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
  SectionStyle: {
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
});
