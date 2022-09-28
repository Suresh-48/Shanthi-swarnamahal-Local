import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Modal,
  TextInput,
} from 'react-native';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import {Formik} from 'formik';
import * as yup from 'yup';
import {Table, Row, Rows, TableWrapper} from 'react-native-table-component';
import Api from '../../../Api';
import CancelIcon from 'react-native-vector-icons/Feather';
import {useIsFocused} from '@react-navigation/native';
import {EMPLOYEE} from '../../../Constants/role';
import {Appbar, TextInput as Input, HelperText} from 'react-native-paper';

export default function EmployeeLeave(props) {
  const [attendanceDetails, setAttendanceDetails] = useState(
    props?.route?.params?.attendanceDetails,
  );
  const [employeeData, setEmployeeData] = useState([]);

  const isFocused = useIsFocused();
  const role = EMPLOYEE;

  const errorHandlingSchema = yup.object().shape({
    typeOfLeave: yup.string().required('Date is required'),
    reason: yup.string().required('Reason is required'),
    status: yup
      .string()
      .typeError('Status is required')
      .required('Status is required'),
  });

  return (
    <View style={styles.mainView}>
      <Formik
        initialValues={{
          user: attendanceDetails?.userId?.name
            ? attendanceDetails?.userId?.name
            : '',
          typeOfLeave: '',
          reason: '',
          status: 'Pending',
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
          <View style={styles.secView}>
            <Text style={styles.label}>User</Text>
            <View style={styles.pickerSelectView}>
              <RNPickerSelect
                disabled={true}
                placeholder={{
                  label: values.user,
                  value: null,
                }}
                style={{placeholder: {color: 'black'}}}
                items={employeeData.map(list => ({
                  label: list.name,
                  value: list.id,
                }))}
                onValueChange={(itemValue, itemIndex) => {
                  setFieldValue('user', itemValue);
                }}
                name="user"
                value={values.user}
                useNativeAndroidPickerStyle={true}
              />
            </View>
            <HelperText
              type="error"
              visible={errors.user}
              style={styles.errorText}>
              {touched.user && errors.user}
            </HelperText>

            <Text style={styles.label}>Type Of Leave</Text>
            <View style={styles.pickerSelectView}>
              <RNPickerSelect
                placeholder={{
                  label: 'Select Type Of Leave',
                  value: null,
                  color: 'gray',
                }}
                style={{placeholder: {color: 'gray'}}}
                items={[
                  {
                    label: '1 Hour',
                    value: '1 Hour',
                  },
                ]}
                onValueChange={(itemValue, itemIndex) => {
                  setFieldValue('typeOfLeave', itemValue);
                }}
                name="typeOfLeave"
                useNativeAndroidPickerStyle={true}
                value={values.typeOfLeave}
              />
            </View>
            <HelperText
              type="error"
              visible={errors.typeOfLeave}
              style={styles.errorText}>
              {touched.typeOfLeave && errors.typeOfLeave}
            </HelperText>

            <Text style={styles.addressLabel}>Reason</Text>
            <View style={styles.SectionStyle}>
              <Input
                name="reason"
                onChangeText={handleChange('reason')}
                onBlur={handleBlur('reason')}
                value={values.reason}
                mode="outlined"
                multiline
                numberOfLines={5}
                underlineColor="transparent"
                style={styles.addressTextInput}
                placeholder="reason"
                placeholderTextColor="gray"
                theme={{
                  roundness: 5,
                  colors: 'black',
                }}
              />
            </View>
            <HelperText
              type="error"
              visible={errors.reason}
              style={styles.errorText}>
              {touched.reason && errors.reason}
            </HelperText>

            <Text style={styles.label}>Status</Text>
            <View style={styles.pickerSelectView}>
              <RNPickerSelect
                placeholder={{
                  label: 'Pending',
                  value: 'Pending',
                }}
                style={{placeholder: {color: 'black'}}}
                items={[
                  {label: 'Approved', value: 'Approved'},
                  {label: 'Reject', value: 'Reject'},
                  {label: 'Cancelled', value: 'Cancelled'},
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

            <View style={styles.SectionStyle}>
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
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
  },
  secView: {paddingTop: 20},
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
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
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
  addressLabel: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
    marginBottom: -5,
  },
  addressTextInput: {
    width: '100%',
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
