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
  Button,
  Dimensions,
} from 'react-native';
import {Appbar, TextInput as Input, HelperText} from 'react-native-paper';
import Api from '../../Api';
import * as yup from 'yup';
import RNPickerSelect, {defaultStyles} from 'react-native-picker-select';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import MultiSelect from 'react-native-multiple-select';
import moment from 'moment-timezone';
import {useIsFocused} from '@react-navigation/native';
import {EMPLOYEE} from '../../Constants/role';

export default function CreateAttendance({navigation}) {
  const [selectedDate, setSelectedDate] = useState('');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [selectedLoginTime, setSelectedLoginTime] = useState();
  const [isLoginTimePickerVisible, setLoginTimePickerVisibility] =
    useState(false);
  const [selectedLogoutTime, setSelectedLogoutTime] = useState();
  const [isLogoutTimePickerVisible, setLogoutTimePickerVisibility] =
    useState(false);
  const [data, setData] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [userError, setUserError] = useState(false);

  const onSelectedItemsChange = selectedItems => {
    selectedItems.length > 0 ? setUserError(false) : setUserError(true);
    setSelectedItems(selectedItems);
  };

  const selectAllUsers = () => {
    setSelectedItems(userEmployeeData);
  };

  const clearAllUsers = () => {
    setSelectedItems();
  };

  const role = EMPLOYEE;

  const isFocused = useIsFocused();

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
    setSelectedLoginTime(moment(time).format('hh:mm A'));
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
    setSelectedLogoutTime(moment(time).format('hh:mm A'));
    hideLogoutTimePicker();
  };

  const errorHandlingSchema = yup.object().shape({
    // user: yup
    //   .string()
    //   .typeError('User is required')
    //   .required('User is required'),
    selectedDate: yup.string().required('Date is required'),
    selectedLoginTime: yup.string().required('Login time is required'),
    selectedLogoutTime: yup.string().required('Logout time is required'),
  });

  const submitAttendance = (values, {resetForm}) => {
    const date = values.selectedDate;
    const newDate = moment(date).tz('Asia/Kolkata').format('ll');

    Api.post('api/v1/attendance/create', {
      userId: selectedItems,
      date: newDate,
      loginTime: values.selectedLoginTime,
      logoutTime: values.selectedLogoutTime,
    }).then(res => {
      resetForm({values: ''});
      setSelectedDate('');
      setSelectedLoginTime('');
      setSelectedLogoutTime('');
      if (res?.data?.status == 'Created') {
        alert(res.data.message);
        navigation.navigate('attendance');
      } else {
        alert(res.data.message);
      }
    });
  };

  const getUserEmployee = values => {
    Api.get(`api/v1/user/employee/list`, {
      params: {
        role: role,
        text: values,
      },
    }).then(res => {
      const employeeData = res?.data?.userData;

      setData(employeeData);
    });
  };

  useEffect(() => {
    if (isFocused) {
      getUserEmployee();
    }
  }, [isFocused]);

  let userEmployeeData = data?.map(list => {
    return {id: list?.id, name: list?.name};
  });

  return (
    <View style={styles.mainView}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <Formik
          initialValues={{
            user: '',
            selectedDate: '',
            selectedLoginTime:
              selectedLoginTime === undefined || selectedLoginTime === ''
                ? '09.00 AM'
                : '',
            selectedLogoutTime:
              selectedLogoutTime === undefined || selectedLogoutTime === ''
                ? '09.00 PM'
                : '',
          }}
          validationSchema={errorHandlingSchema}
          onSubmit={(values, {resetForm}) => {
            selectedItems.length > 0
              ? submitAttendance(values, {resetForm})
              : null;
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
            <View>
              <View>
                <View style={{height: 663, justifyContent: 'space-around'}}>
                  <View>
                    <View style={styles.selectAllButtonView}>
                      <TouchableOpacity
                        style={styles.selectAllButton}
                        onPress={clearAllUsers}>
                        <Text style={styles.createButtonText}>Clear</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.selectAllButton}
                        onPress={selectAllUsers}>
                        <Text style={styles.createButtonText}>Select All</Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.label}>Users</Text>
                    <View style={styles.pickerSelectView}>
                      <MultiSelect
                        hideTags
                        items={userEmployeeData}
                        uniqueKey="id"
                        onSelectedItemsChange={onSelectedItemsChange}
                        selectedItems={selectedItems}
                        selectText="Select Users"
                        searchInputPlaceholderText="Select Users.."
                        tagRemoveIconColor="#000000"
                        tagBorderColor="#000000"
                        tagTextColor="#000000"
                        selectedItemTextColor="green"
                        selectedItemIconColor="green"
                        itemTextColor="red"
                        displayKey="name"
                        searchInputStyle={{color: '#000000'}}
                        submitButtonColor="#0D59A9"
                        submitButtonText="Done"
                        styleInputGroup={{
                          borderWidth: 1,
                          borderColor: 'black',
                          borderRadius: 5,
                          height: 45,
                          paddingRight: 15,
                          backgroundColor: '#f2f2f2',
                        }}
                        styleDropdownMenuSubsection={{
                          borderWidth: 1,
                          borderColor: 'black',
                          borderRadius: 5,
                          height: 45,
                          paddingLeft: 15,
                          backgroundColor: '#f2f2f2',
                        }}
                        styleItemsContainer={{
                          backgroundColor: '#D3D3D3',
                          borderRadius: 5,
                          borderWidth: 1,
                          marginBottom: 10,
                          height: 170,
                        }}
                      />
                    </View>
                    <Text style={styles.userErrorText}>
                      {userError ? 'Please Select User' : ''}
                    </Text>

                    <Text style={styles.label}>Date</Text>
                    <View style={styles.SectionStyle}>
                      <TouchableOpacity
                        style={styles.inputStyle}
                        onPress={showDatePicker}>
                        <IconCalendar
                          name="calendar"
                          size={22}
                          color="#0D59A9"
                        />
                        <Text
                          style={
                            !selectedDate
                              ? {paddingLeft: 10, color: 'gray', fontSize: 15}
                              : {
                                  paddingLeft: 10,
                                  color: 'black',
                                  fontSize: 15,
                                }
                          }>
                          {` ${
                            selectedDate
                              ? moment(selectedDate).format('DD MMM YYYY')
                              : 'Select date'
                          }`}
                        </Text>
                        <DateTimePickerModal
                          isVisible={isDatePickerVisible}
                          mode="date"
                          onConfirm={handleDateConfirm}
                          onCancel={hideDatePicker}
                          value={(values.selectedDate = selectedDate)}
                        />
                      </TouchableOpacity>
                    </View>
                    <HelperText
                      type="error"
                      visible={!selectedDate ? errors.selectedDate : null}
                      style={styles.errorText}>
                      {touched.selectedDate && errors.selectedDate}
                    </HelperText>

                    <Text style={styles.label}>Login Time</Text>
                    <View style={styles.SectionStyle}>
                      <TouchableOpacity
                        style={styles.inputStyle}
                        onPress={showLoginTimePicker}>
                        <IconCalendar
                          name="clock-o"
                          size={22}
                          color="#0D59A9"
                        />
                        <Text
                          style={{
                            paddingLeft: 10,
                            color: 'black',
                            fontSize: 15,
                          }}>
                          {` ${
                            selectedLoginTime ? selectedLoginTime : '09.00 AM'
                          }`}
                        </Text>
                        <DateTimePickerModal
                          isVisible={isLoginTimePickerVisible}
                          mode="time"
                          onConfirm={handleLoginTimeConfirm}
                          onCancel={hideLoginTimePicker}
                          value={
                            (values.selectedLoginTime = selectedLoginTime
                              ? selectedLoginTime
                              : values.selectedLoginTime)
                          }
                        />
                      </TouchableOpacity>
                    </View>

                    <HelperText
                      type="error"
                      visible={
                        !selectedLoginTime ? errors.selectedLoginTime : null
                      }
                      style={styles.errorText}>
                      {touched.selectedLoginTime && errors.selectedLoginTime}
                    </HelperText>

                    <Text style={styles.label}>Logout Time</Text>
                    <View style={styles.SectionStyle}>
                      <TouchableOpacity
                        style={styles.inputStyle}
                        onPress={showLogoutTimePicker}>
                        <IconCalendar
                          name="clock-o"
                          size={22}
                          color="#0D59A9"
                        />
                        <Text
                          style={{
                            paddingLeft: 10,
                            color: 'black',
                            fontSize: 15,
                          }}>
                          {` ${
                            selectedLogoutTime ? selectedLogoutTime : '09.00 PM'
                          }`}
                        </Text>
                        <DateTimePickerModal
                          isVisible={isLogoutTimePickerVisible}
                          mode="time"
                          onConfirm={handleLogoutTimeConfirm}
                          onCancel={hideLogoutTimePicker}
                          value={
                            (values.selectedLogoutTime = selectedLogoutTime
                              ? selectedLogoutTime
                              : values.selectedLogoutTime)
                          }
                        />
                      </TouchableOpacity>
                    </View>
                    <HelperText
                      type="error"
                      visible={
                        !selectedLogoutTime ? errors.selectedLogoutTime : null
                      }
                      style={styles.errorText}>
                      {touched.selectedLogoutTime && errors.selectedLogoutTime}
                    </HelperText>
                  </View>

                  <View>
                    <View style={styles.SectionStyle}>
                      <TouchableOpacity
                        style={styles.createButton}
                        onPress={() => {
                          handleSubmit();
                          selectedItems.length > 0
                            ? setUserError(false)
                            : setUserError(true);
                        }}>
                        <Text style={styles.createButtonText}>
                          Create Attendance
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          )}
        </Formik>
      </ScrollView>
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
  userErrorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 20,
    marginTop: -7,
    paddingBottom: 5,
  },
  pickerSelectView: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
    marginTop: 2,
  },

  SectionStyle: {
    width: '100%',
    padding: 20,
    paddingTop: 3,
    paddingBottom: 0,
  },
  inputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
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
  selectAllButtonView: {
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    flexDirection: 'row',
  },
  selectAllButton: {
    width: '20%',
    backgroundColor: '#0D59A9',
    height: 40,
    borderRadius: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 20,
    marginLeft: 0,
  },
});
