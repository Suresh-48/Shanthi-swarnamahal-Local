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
import {styles} from '../../CascadingStyleSheet/commonStyles';
import Api from '../../Api';

const errorHandlingSchema = yup.object().shape({
  googlePay: yup
    .number()
    .typeError('Enter Numbers Only')
    .required('Googlepay Number is required'),
  phonepay: yup
    .number()
    .typeError('Enter Numbers Only')
    .required('Phonepay Number is required'),
  debitcard: yup.number().required('Debit card Number is required'),
  others: yup.string().required('Other details required'),
  total: yup.number().required('Total is required'),
  remarks: yup.string().required('Remarks is required'),
  fromDate: yup.string().required('From date is required'),
  // toDate: yup.string().required('To date is required'),
});

function OnlinePaymentCreate() {
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [fromDate, setFromDate] = useState('');
  const [datePickerVisible, setDatePickerVisisble] = useState(false);
  const [toDate, setToDate] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [date, setDate] = useState();
  const submit = async (values, {resetForm}) => {
    setIsLoading(true);
    await Api.post('/api/v1/online/payment/', {
      googlePay: values.googlePay,
      phonePay: values.phonepay,
      debitCardNumber: values.debitcard,
      others: values.others,
      total: values.total,
      billDate: values.fromDate,
      date: date,
      // toDate: values.toDate,
      remarks: values.remarks,
    }).then(res => {
      resetForm({values: ''});
      setToDate('');
      setFromDate('');
      setIsLoading(false);
      alert('Payment Created Successfully');
    });
  };

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    const formatDate = moment(date).format('DD MMM YYYY');
    setDate(date);
    setFromDate(formatDate);
    hideDatePicker();
  };

  const showedDatePicker = () => {
    setDatePickerVisisble(true);
  };

  const hidedDatePicker = () => {
    setDatePickerVisisble(false);
  };

  const handledDateConfirm = date => {
    const formatDate = moment(date).format('DD MMM YYYY');
    setToDate(formatDate);
    hidedDatePicker();
  };

  return (
    <View>
      {/* {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : ( */}
      <Formik
        initialValues={{
          googlePay: '',
          phonepay: '',
          debitcard: '',
          others: '',
          total: '',
          remarks: '',
          fromDate: '',
          // toDate: '',
        }}
        validationSchema={errorHandlingSchema}
        onSubmit={(values, {resetForm}) => {
          submit(values, {resetForm});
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
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}>
              <View>
                <KeyboardAvoidingView enabled>
                  <Text style={styles.label}>Date</Text>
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

                  {/* <Text style={styles.label}>To Date</Text>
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
                  </HelperText> */}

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
                      placeholder="others"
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
                    style={styles.errorText}
                    type="error"
                    visible={errors.remarks}>
                    {touched.remarks && errors.remarks}
                  </HelperText>

                  <View style={styles.createSectionStyle}>
                    <TouchableOpacity
                      style={style.createButton}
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
      {/* )} */}
    </View>
  );
}

export default OnlinePaymentCreate;

const style = StyleSheet.create({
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
  SectionStyle: {
    width: '100%',
    paddingTop: 3,
  },
});
