import {Formik} from 'formik';
import React, {useEffect, useState} from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
} from 'react-native';
import {Appbar, TextInput as Input, HelperText} from 'react-native-paper';
import Api from '../../../Api';
import * as yup from 'yup';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment-timezone';

export default function EditAttendance(props) {
  const [attendanceDetails, setAttendanceDetails] = useState(
    props?.route?.params?.attendanceDetails,
  );
  const [selectedDate, setSelectedDate] = useState();
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [selectedLoginTime, setSelectedLoginTime] = useState();
  const [isLoginTimePickerVisible, setLoginTimePickerVisibility] =
    useState(false);
  const [selectedLogoutTime, setSelectedLogoutTime] = useState();
  const [isLogoutTimePickerVisible, setLogoutTimePickerVisibility] =
    useState(false);
  const [employeeData, setEmployeeData] = useState([]);
  const [role, setRole] = useState(props?.route?.params?.role);
  const [userRole, setUserRole] = useState('');

  //Date
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    setSelectedDate(date);
    hideDatePicker();
  };

  //Login Time
  const showLoginTimePicker = () => {
    setLoginTimePickerVisibility(true);
  };

  const hideLoginTimePicker = () => {
    setLoginTimePickerVisibility(false);
  };

  const handleLoginTimeConfirm = time => {
    setSelectedLoginTime(time);
    hideLoginTimePicker();
  };

  //Logout Time
  const showLogoutTimePicker = () => {
    setLogoutTimePickerVisibility(true);
  };

  const hideLogoutTimePicker = () => {
    setLogoutTimePickerVisibility(false);
  };

  const handleLogoutTimeConfirm = time => {
    setSelectedLogoutTime(time);
    hideLogoutTimePicker();
  };

  const submitAttendance = values => {
    const loginTime = moment(selectedLoginTime).format('hh:mm A');
    const logoutTime = moment(selectedLogoutTime).format('hh:mm A');
    const userAttendanceId = attendanceDetails?.id;
    const userId = attendanceDetails.userId._id;

    const newDate = moment(selectedDate).tz('Asia/Kolkata').format('ll');
    Api.put('api/v1/attendance/update', {
      id: userAttendanceId,
      date: newDate,
      loginTime: selectedLoginTime ? loginTime : values.selectedLoginTime,
      logoutTime: selectedLogoutTime ? logoutTime : values.selectedLogoutTime,
      type: values.type,
      userId: userId,
    }).then(res => {
      alert(res?.data?.message);
    });
  };

  const getUserRole = async () => {
    const userRole = await AsyncStorage.getItem('role');
    setUserRole(userRole);
  };

  useEffect(() => {
    getUserRole();
  }, []);

  return (
    <View style={styles.mainView}>
      <Formik
        initialValues={{
          user: attendanceDetails?.userId?.name
            ? attendanceDetails?.userId?.name
            : '',
          selectedDate: attendanceDetails?.date ? attendanceDetails?.date : '',
          selectedLoginTime: attendanceDetails?.loginTime
            ? attendanceDetails?.loginTime
            : '',
          selectedLogoutTime: attendanceDetails?.logoutTime
            ? attendanceDetails?.logoutTime
            : '',
          type: attendanceDetails?.type,
        }}
        enableReinitialize={true}
        onSubmit={(values, {resetForm}) => {
          submitAttendance(values, {resetForm});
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
          <View style={{flex: 1}}>
            <KeyboardAvoidingView enabled>
              <View style={{height: '100%', justifyContent: 'space-around'}}>
                <View>
                  <Text style={styles.label}>User</Text>
                  <View style={styles.SectionStyle}>
                    <TextInput
                      style={styles.inputStyleDis}
                      placeholder="user"
                      name="user"
                      value={values.user}
                      editable={false}
                    />
                  </View>

                  <Text style={styles.label}>Date</Text>
                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.inputStyle}
                      onPress={showDatePicker}>
                      <IconCalendar name="calendar" size={22} color="#0D59A9" />
                      <Text
                        style={{
                          paddingLeft: 10,
                          color: 'black',
                          fontSize: 15,
                        }}>
                        {` ${
                          selectedDate
                            ? moment(selectedDate).format('DD MMM YYYY')
                            : values.selectedDate
                            ? moment(values.selectedDate).format('DD MMM YYYY')
                            : 'Select Date'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isDatePickerVisible}
                        mode="date"
                        minimumDate={role === 'admin' ? Date.now() : null}
                        maximumDate={new Date()}
                        onConfirm={handleDateConfirm}
                        onCancel={hideDatePicker}
                        value={values.selectedDate}
                      />
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.label}>Status</Text>
                  <View style={styles.pickerSelectView}>
                    <RNPickerSelect
                      placeholder={{
                        label: 'Select Status',
                        value: null,
                      }}
                      style={{placeholder: {color: 'gray'}}}
                      items={[
                        {label: 'Present', value: 'present'},
                        {label: 'Absent', value: 'absent'},
                      ]}
                      onValueChange={(itemValue, itemIndex) => {
                        setFieldValue('type', itemValue);
                      }}
                      name="type"
                      value={values.type}
                      useNativeAndroidPickerStyle={true}
                    />
                  </View>

                  <Text style={styles.label}>Login Time</Text>
                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.inputStyle}
                      onPress={showLoginTimePicker}>
                      <IconCalendar name="clock-o" size={22} color="#0D59A9" />
                      <Text
                        style={{
                          paddingLeft: 10,
                          color: 'black',
                          fontSize: 15,
                        }}>
                        {` ${
                          selectedLoginTime
                            ? moment(selectedLoginTime).format('hh:mm A')
                            : attendanceDetails?.loginTime
                            ? attendanceDetails?.loginTime
                            : 'Select Login Time'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isLoginTimePickerVisible}
                        mode="time"
                        onConfirm={handleLoginTimeConfirm}
                        onCancel={hideLoginTimePicker}
                        value={values.selectedLoginTime}
                      />
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.label}>Logout Time</Text>
                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.inputStyle}
                      onPress={showLogoutTimePicker}>
                      <IconCalendar name="clock-o" size={22} color="#0D59A9" />
                      <Text
                        style={{
                          paddingLeft: 10,
                          color: 'black',
                          fontSize: 15,
                        }}>
                        {` ${
                          selectedLogoutTime
                            ? moment(selectedLogoutTime).format('hh:mm A')
                            : attendanceDetails?.logoutTime
                            ? attendanceDetails?.logoutTime
                            : 'Select Logout Time'
                        }`}
                      </Text>
                      <DateTimePickerModal
                        isVisible={isLogoutTimePickerVisible}
                        mode="time"
                        onConfirm={handleLogoutTimeConfirm}
                        onCancel={hideLogoutTimePicker}
                        value={values.selectedLogoutTime}
                        minimumDate={userRole === 'admin' ? Date.now() : null}
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                <View>
                  <View style={styles.SectionStyle}>
                    <TouchableOpacity
                      style={styles.createButton}
                      onPress={handleSubmit}>
                      <Text style={styles.createButtonText}>Save Changes</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </KeyboardAvoidingView>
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

  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    paddingTop: 0,
    paddingBottom: 5,
  },
  pickerSelectView: {
    width: '90%',
    borderRadius: 5,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderWidth: 1,
    height: 45,
    marginTop: 2,
    marginBottom: 20,
  },
  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 20,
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
