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
  Modal,
  ActivityIndicator,
} from 'react-native';
import {
  TextInput as Input,
  HelperText,
  Card,
  Paragraph,
  List,
} from 'react-native-paper';
import moment from 'moment';
import Icon from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import * as yup from 'yup';
import {Formik} from 'formik';
import {styles} from '../../CascadingStyleSheet/commonStyles';
import IconUser from 'react-native-vector-icons/FontAwesome';
import CancelIcon from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Api from '../../Api';

const errorHandlingSchema = yup.object().shape({
  googlePay: yup.number().required('Googlepay Number is required'),
  phonepay: yup.number().required('Phonepay Number is required'),
  debitcard: yup.number().required('Debit card Number is required'),
  others: yup.string().required('Other details required'),
  total: yup.number().required('Total is required'),
  remarks: yup.string().required('Remarks is required'),
  fromDate: yup.string().required('From date is required'),
  // toDate: yup.string().required('To date is required'),
});

const showDatePicker = () => {
  setDatePickerVisibility(true);
};

function EditOnlinePayment(props) {
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [date, setDate] = useState(
    props?.route?.params?.paymentDetails?.billDate,
  );
  const [isLoading, setIsLoading] = useState(false);
  const paymentDetails = props?.route?.params?.paymentDetails;
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const handleDateConfirm = dates => {
    const formatDate = moment(dates).format('DD MMM YYYY');
    setDate(dates);
    setDate(formatDate);
    hideDatePicker();
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const submit = values => {
    let paymentId = paymentDetails?.id;
    Api.patch(`/api/v1/online/payment/${paymentId}`, {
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
      alert('updated successfully');
      props.navigation.goBack();
    });
  };

  return (
    <View style={styles.mainDiv}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <Formik
          enableReinitialize={true}
          initialValues={{
            googlePay: paymentDetails?.googlePay,
            phonepay: paymentDetails?.phonePay,
            debitcard: paymentDetails?.debitCardNumber,
            others: paymentDetails?.others,
            total: paymentDetails?.total,
            remarks: paymentDetails?.remarks,
            fromDate: paymentDetails?.billDate,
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
            values,
            errors,
            resetForm,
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
                            !date
                              ? {paddingLeft: 10, color: 'gray', fontSize: 15}
                              : {
                                  paddingLeft: 10,
                                  color: 'black',
                                  fontSize: 15,
                                }
                          }>
                          {` ${
                            date
                              ? moment(date).format('DD MMM YYYY')
                              : 'Select Date'
                          }`}
                        </Text>
                        <DateTimePickerModal
                          isVisible={isDatePickerVisible}
                          mode="date"
                          onConfirm={handleDateConfirm}
                          onCancel={hideDatePicker}
                          value={(values.fromDate = date)}
                          maximumDate={new Date()}
                        />
                      </TouchableOpacity>
                    </View>
                    <HelperText
                      type="error"
                      visible={!date ? errors.fromDate : null}
                      style={styles.errorText}>
                      {touched.fromDate && errors.fromDate}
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
      )}
    </View>
  );
}

export default EditOnlinePayment;
