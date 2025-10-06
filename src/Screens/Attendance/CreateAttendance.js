import {Formik} from 'formik';
import React, {useEffect, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  Modal,
  FlatList,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import {TextInput as Input, HelperText, Card} from 'react-native-paper';
import Api from '../../Api';
import * as yup from 'yup';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import Triangle from 'react-native-vector-icons/Octicons';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment-timezone';
import {useIsFocused} from '@react-navigation/native';
import {EMPLOYEE} from '../../Constants/role';
import CancelIcon from 'react-native-vector-icons/Feather';
import CheckBox from 'react-native-vector-icons/MaterialCommunityIcons';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
  const [filterData, setFilterData] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [userRole, setUserRole] = useState('');
  const [existUserModal, setExistUserModal] = useState(false);
  const [existUserList, setExistUserList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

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
    selectedDate: yup.string().required('Date is required'),
    selectedLoginTime: yup.string().required('Login Time is required'),
    selectedLogoutTime: yup.string().required('Logout Time is required'),
  });

  const demo = data.map(x => x.id);
  const selected = data.filter(product => product.isChecked);
  const selectedId = selected.map(x => x.id);

  const submitAttendance = (values, {resetForm}) => {
    setIsLoading(true);
    const date = values.selectedDate;
    const newDate = moment(date).tz('Asia/Kolkata').format('ll');

    Api.post('api/v1/attendance/create', {
      userId: selectedId,
      date: newDate,
      loginTime: values.selectedLoginTime,
      logoutTime: values.selectedLogoutTime,
    }).then(res => {
      setExistUserList(res?.data?.existUser);
      resetForm({values: ''});
      setSelectedDate('');
      setSelectedLoginTime('');
      setSelectedLogoutTime('');
      setIsLoading(false);
      if (res?.data?.status == 'Created') {
        alert(res.data.message);
        navigation.navigate('attendance');
      } else {
        setExistUserModal(true);
      }
      handleChange();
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
      setFilterData(employeeData);
    });
  };

  const handleChange = id => {
    let temp = data.map(product => {
      if (typeof id === 'string') {
        if (id === product.id) {
          return {
            ...product,
            isChecked: product.isChecked === true ? false : true,
          };
        }
      } else if (typeof id === 'undefined') {
        return {...product, isChecked: false};
      } else {
        return {
          ...product,
          isChecked:
            typeof id === 'object'
              ? true
              : product.isChecked === false
              ? true
              : false,
        };
      }
      return product;
    });
    setData(temp);
  };

  const searchFilterFunction = text => {
    const newData = filterData.filter(item => {
      const itemData = `${item.name.toUpperCase()} ${item.phone.toUpperCase()} ${item.department.toUpperCase()} ${item.jobTitle.toUpperCase()}`;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setData(newData);
  };

  const getUserRole = async () => {
    const userRole = await AsyncStorage.getItem('role');
    setUserRole(userRole);
  };

  useEffect(() => {
    if (isFocused) {
      getUserEmployee();
      getUserRole();
    }
  }, [isFocused]);

  const renderFlatList = renderData => {
    return (
      <View>
        <View
          style={{
            width: '100%',
            alignItems: 'flex-end',
            padding: 20,
            paddingBottom: 0,
            flexDirection: 'row',
            justifyContent: 'flex-end',
          }}>
          <TouchableOpacity
            style={{
              width: '30%',
              height: 40,
              backgroundColor: '#e7eaed',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 5,
              borderWidth: 1,
              marginRight: 10,
            }}
            onPress={() => handleChange()}>
            <Text style={{color: 'black', fontSize: 14, fontWeight: 'bold'}}>
              Clear
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              width: '33%',
              height: 40,
              backgroundColor: '#0D59A9',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 5,
            }}
            onPress={() => handleChange(demo)}>
            <Text style={{color: '#fff', fontSize: 14, fontWeight: 'bold'}}>
              Select All
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.topMain}>
          <View style={styles.topSec}>
            <IconUser
              name="search"
              size={18}
              color={'#0D59A9'}
              style={{backgroundColor: '#f4f4f4'}}
            />
            <TextInput
              placeholder="Search Users..."
              onChangeText={values => {
                searchFilterFunction(values);
                setSearchValue(values);
              }}
              value={searchValue}
              style={styles.textStyle}
            />
          </View>
        </View>
        <FlatList
          style={{height: '62%', borderBottomWidth: 1}}
          data={renderData}
          renderItem={({item}) => (
            <View style={styles.card}>
              <View
                style={{
                  flexDirection: 'row',
                  flex: 1,
                  alignItems: 'center',
                }}>
                <Pressable onPress={() => handleChange(item.id)}>
                  <CheckBox
                    name={
                      item.isChecked
                        ? 'checkbox-marked'
                        : 'checkbox-blank-outline'
                    }
                    size={24}
                    color="#0D59A9"
                  />
                </Pressable>
                <Text
                  style={{paddingLeft: 20}}
                  onPress={() => handleChange(item.id)}>
                  {item.name}
                </Text>
              </View>
            </View>
          )}
        />
        <View
          style={{
            width: '100%',
            alignItems: 'center',
            padding: 20,
            paddingBottom: 0,
          }}>
          <TouchableOpacity
            style={{
              width: '45%',
              height: 40,
              backgroundColor: '#0D59A9',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 5,
            }}
            onPress={() => {
              setOpenModal(false);
              setErrorMsg(selectedId.length > 0 ? false : true);
            }}>
            <Text style={{color: '#fff', fontSize: 14, fontWeight: 'bold'}}>
              Done
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.mainView}>
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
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
              selectedId.length > 0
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
                      <Text style={styles.label}>Users</Text>
                      <View style={styles.userView}>
                        <TouchableOpacity
                          style={styles.userViewSec}
                          onPress={() => setOpenModal(true)}>
                          <Text
                            style={{
                              color: selectedId.length > 0 ? 'black' : 'gray',
                            }}>
                            {selectedId.length > 0
                              ? `Selected Users (${selectedId.length})`
                              : 'Select Users'}
                          </Text>
                          <Triangle
                            name="triangle-down"
                            size={25}
                            color="gray"
                          />
                        </TouchableOpacity>
                      </View>
                      <Text style={styles.userErrorText}>
                        {errorMsg ? 'Please Select User' : ''}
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
                                : 'Select Date'
                            }`}
                          </Text>
                          <DateTimePickerModal
                            isVisible={isDatePickerVisible}
                            mode="date"
                            minimumDate={
                              userRole === 'admin' ? Date.now() : null
                            }
                            maximumDate={new Date()}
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
                              selectedLogoutTime
                                ? selectedLogoutTime
                                : '09.00 PM'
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
                        {touched.selectedLogoutTime &&
                          errors.selectedLogoutTime}
                      </HelperText>
                    </View>

                    <View>
                      <View style={styles.SectionStyle}>
                        <TouchableOpacity
                          style={styles.createButton}
                          onPress={() => {
                            handleSubmit();
                            selectedId.length > 0 ? null : setErrorMsg(true);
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
      )}
      <Modal
        animationType="fade"
        transparent={true}
        visible={openModal}
        onRequestClose={() => setOpenModal(false)}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.iconMainStyle}>
              <CancelIcon
                name="x-circle"
                size={30}
                style={styles.iconStyle}
                onPress={() => {
                  setOpenModal(false);
                  setErrorMsg(selectedId.length > 0 ? false : true);
                }}
              />
            </View>
            <View style={styles.container}>
              <View style={{flex: 1}}>{renderFlatList(data)}</View>
            </View>
          </View>
        </View>
      </Modal>

      <Modal animationType="fade" transparent={true} visible={existUserModal}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            {existUserList?.map(list => (
              <View>
                <Text
                  style={{
                    color: 'black',
                    fontSize: 14,
                    fontWeight: 'bold',
                    flexDirection: 'row',
                  }}>
                  {list.empName}
                </Text>
              </View>
            ))}
            <Text style={{color: '#D22B2B'}}>
              Above users are already taken "Leave" Today, please check and
              submit again!!
            </Text>

            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#D22B2B',
                  borderRadius: 10,
                  margin: 30,
                  marginBottom: 0,
                }}
                onPress={() => {
                  setExistUserModal(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>ok</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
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
    marginTop: 0,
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
  userView: {
    width: '100%',
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userViewSec: {
    width: '90%',
    height: 45,
    borderRadius: 5,
    borderWidth: 1,
    padding: 10,
    paddingRight: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconMainStyle: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
    paddingRight: 10,
  },
  iconStyle: {
    backgroundColor: 'gray',
    borderRadius: 100,
    color: 'white',
  },
  centeredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
  },
  modalView: {
    width: 340,
    height: 610,
    backgroundColor: 'white',
    borderRadius: 10,
    paddingTop: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  container: {
    justifyContent: 'center',
    width: '100%',
    flex: 1,
  },
  card: {
    padding: 10,
    paddingLeft: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f4f4f4',
  },
  text: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
  topMain: {
    padding: 20,
    paddingBottom: 0,
    paddingTop: 5,
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
  },
  topSec: {
    backgroundColor: '#f4f4f4',
    width: '100%',
    height: 45,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    margin: 15,
  },
  textStyle: {
    width: '90%',
    paddingLeft: 15,
    backgroundColor: '#f4f4f4',
  },
  centeredViewAudio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
  },
  modalViewAudio: {
    width: 300,
    // height: 200,
    backgroundColor: 'white',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: '#dfe0e2',
    padding: 30,
  },
});
