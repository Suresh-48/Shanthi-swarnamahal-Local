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
import { Formik } from 'formik';

const errorHandlingSchema = yup.object().shape({
  fromDate: yup.string().required('From date is required'),
  toDate: yup.string().required('To date is required'),
});

const submit = (values, {resetForm}) => {
  console.log('values', values);
};

function OnlinePaymentList() {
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
          fromDate: '',
          toDate: '',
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

                  <View style={styles.createSectionStyle}>
                    <TouchableOpacity
                      style={styles.createButton}
                      onPress={handleSubmit}>
                      <Text style={styles.createButtonText}>Search</Text>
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

export default OnlinePaymentList;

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
