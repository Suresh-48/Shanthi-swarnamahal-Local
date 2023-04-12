import React, {useState, useEffect} from 'react';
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
  Modal,
  FlatList,
  Pressable,
} from 'react-native';
import IconUser from 'react-native-vector-icons/FontAwesome5';
import {useIsFocused} from '@react-navigation/native';
import Api from '../../Api';
import CancelIcon from 'react-native-vector-icons/Feather';
import Triangle from 'react-native-vector-icons/Octicons';
import {Formik} from 'formik';
import * as yup from 'yup';
import {HelperText, Checkbox} from 'react-native-paper';

function UsersCreate() {
  const [searchValue, setSearchValue] = useState('');
  const [data, setData] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [filterData, setFilterData] = useState([]);
  const [user, setUser] = useState('');
  const [errUser, setErrUser] = useState(false);
  const [empView, setEmpView] = useState(false);
  const [empCreate, setEmpCreate] = useState(false);
  const [empEdit, setEmpEdit] = useState(false);
  const [empDelete, setEmpDelete] = useState(false);
  const [empReportView, setEmpReportView] = useState(false);
  const [empReportCreate, setEmpReportCreate] = useState(false);
  const [empReportEdit, setEmpReportEdit] = useState(false);
  const [empReportDelete, setEmpReportDelete] = useState(false);
  const [usersView, setUsersView] = useState(false);
  const [usersCreate, setUsersCreate] = useState(false);
  const [usersEdit, setUsersEdit] = useState(false);
  const [usersDelete, setUsersDelete] = useState(false);
  const [masterView, setMasterView] = useState(false);
  const [masterCreate, setMasterCreate] = useState(false);
  const [masterEdit, setMasterEdit] = useState(false);
  const [masterDelete, setMasterDelete] = useState(false);
  const [attendanceView, setAttendanceView] = useState(false);
  const [attendanceCreate, setAttendanceCreate] = useState(false);
  const [attendanceEdit, setAttendanceEdit] = useState(false);
  const [attendanceDelete, setAttendanceDelete] = useState(false);
  const [attendanceReportView, setAttendanceReportView] = useState(false);
  const [attendanceReportCreate, setAttendanceReportCreate] = useState(false);
  const [attendanceReportEdit, setAttendanceReportEdit] = useState(false);
  const [attendanceReportDelete, setAttendanceReportDelete] = useState(false);
  const [inwardView, setInwardView] = useState(false);
  const [inwardCreate, setInwardCreate] = useState(false);
  const [inwardEdit, setInwardEdit] = useState(false);
  const [inwardDelete, setInwardDelete] = useState(false);
  const [outwardView, setOutwardView] = useState(false);
  const [outwardCreate, setOutwardCreate] = useState(false);
  const [outwardEdit, setOutwardEdit] = useState(false);
  const [outwardDelete, setOutwardDelete] = useState(false);

  const isFocused = useIsFocused();

  const errorHandling = yup.object().shape({
    password: yup
      .string()
      .matches(
        '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])',
        'Password Should Contain Uppercase, Lowercase, Numbers and Special Characters',
      )
      .min(8, 'Password Required Minimum 8 Characters')
      .required('Password is required'),
  });

  const getUserEmployee = values => {
    Api.get(`api/v1/user/employee/list`).then(res => {
      const employeeData = res?.data?.userData;
      setData(employeeData);
      setFilterData(employeeData);
    });
  };

  const searchFilterFunction = text => {
    const newData = filterData.filter(item => {
      const itemData = `${item.name.toUpperCase()}
       ${item.phone.toUpperCase()}`;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setData(newData);
  };

  const submitForm = values => {
    Api.post('api/v1/specialUser/permission/details', {
      userId: user.id,
      password: values.password,
      empView: empView,
      empCreate: empCreate,
      empEdit: empEdit,
      empDelete: empDelete,
      empReportView: empReportView,
      empReportCreate: empReportCreate,
      empReportEdit: empReportEdit,
      empReportDelete: empReportDelete,
      usersView: usersView,
      usersCreate: usersCreate,
      usersEdit: usersEdit,
      usersDelete: usersDelete,
      masterView: masterView,
      masterCreate: masterCreate,
      masterEdit: masterEdit,
      masterDelete: masterDelete,
      attendanceView: attendanceView,
      attendanceCreate: attendanceCreate,
      attendanceEdit: attendanceEdit,
      attendanceDelete: attendanceDelete,
      attendanceReportView: attendanceReportView,
      attendanceReportCreate: attendanceReportCreate,
      attendanceReportEdit: attendanceReportEdit,
      attendanceReportDelete: attendanceReportDelete,
      inwardView: inwardView,
      inwardCreate: inwardCreate,
      inwardEdit: inwardEdit,
      inwardDelete: inwardDelete,
      outwardView: outwardView,
      outwardCreate: outwardCreate,
      outwardEdit: outwardEdit,
      outwardDelete: outwardDelete,
    }).then(res => {
      if (res?.status === 200) {
        alert('Created Successfully');
      } else {
        alert('User already exist');
      }
    });
  };

  const renderFlatList = renderData => {
    return (
      <View>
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
                  justifyContent: 'center',
                }}>
                <Pressable
                  onPress={() => {
                    setUser(item);
                    setOpenModal(false);
                  }}>
                  <Text style={{color: 'black'}}>{item.name}</Text>
                </Pressable>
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
            }}>
            <Text style={{color: '#fff', fontSize: 14, fontWeight: 'bold'}}>
              Done
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  useEffect(() => {
    if (isFocused) {
      getUserEmployee();
    }
  }, [isFocused]);

  return (
    <View style={styles.mainView}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Formik
          initialValues={{
            id: '',
            password: '',
          }}
          onSubmit={values => (user ? submitForm(values) : null)}
          validationSchema={errorHandling}>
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
              <View style={styles.userView}>
                <Text style={styles.label}>Users</Text>
                <TouchableOpacity
                  style={styles.userViewSec}
                  onPress={() => setOpenModal(true)}>
                  <Text
                    style={{
                      color: 'black',
                    }}>
                    {user ? user.name : 'Select User'}
                  </Text>
                  <Triangle name="triangle-down" size={25} color="gray" />
                </TouchableOpacity>
              </View>
              <Text style={{color: 'red', paddingLeft: 20}}>
                {errUser ? 'Select User' : ''}
              </Text>
              <Text style={styles.label}>Id</Text>
              <View style={styles.SectionStyle}>
                <TextInput
                  style={styles.inputStyleDis}
                  placeholder="Id"
                  name="id"
                  value={user.empId}
                  editable={false}
                />
              </View>
              <Text style={{color: 'red', paddingLeft: 20}}>{''}</Text>
              <Text style={styles.label}>Password</Text>
              <View style={styles.SectionStyle}>
                <TextInput
                  style={styles.inputStyle}
                  placeholder="Enter Password"
                  name="password"
                  value={values.password}
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                />
                <HelperText
                  type="error"
                  visible={errors.password}
                  style={{
                    color: 'red',
                    paddingLeft: 0,
                  }}>
                  {touched.password && errors.password}
                </HelperText>
              </View>
              <View>
                <View style={styles.checkBoxAlign}>
                  <View style={{paddingBottom: 10}}>
                    <Text style={{fontWeight: 'bold'}}>Employees</Text>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-evenly',
                    }}>
                    <View>
                      <Text>View</Text>
                      <Checkbox
                        status={empView ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setEmpView(!empView);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Create</Text>
                      <Checkbox
                        status={empCreate ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setEmpCreate(!empCreate);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Edit</Text>
                      <Checkbox
                        status={empEdit ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setEmpEdit(!empEdit);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Delete</Text>
                      <Checkbox
                        status={empDelete ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setEmpDelete(!empDelete);
                        }}
                      />
                    </View>
                  </View>
                </View>

                <View style={styles.checkBoxAlign}>
                  <View style={{paddingBottom: 10}}>
                    <Text style={{fontWeight: 'bold'}}>Employees Report</Text>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-evenly',
                    }}>
                    <View>
                      <Text>View</Text>
                      <Checkbox
                        status={empReportView ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setEmpReportView(!empReportView);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Create</Text>
                      <Checkbox
                        status={empReportCreate ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setEmpReportCreate(!empReportCreate);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Edit</Text>
                      <Checkbox
                        status={empReportEdit ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setEmpReportEdit(!empReportEdit);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Delete</Text>
                      <Checkbox
                        status={empReportDelete ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setEmpReportDelete(!empReportDelete);
                        }}
                      />
                    </View>
                  </View>
                </View>

                <View style={styles.checkBoxAlign}>
                  <View style={{paddingBottom: 10}}>
                    <Text style={{fontWeight: 'bold'}}>Users</Text>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-evenly',
                    }}>
                    <View>
                      <Text>View</Text>
                      <Checkbox
                        status={usersView ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setUsersView(!usersView);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Create</Text>
                      <Checkbox
                        status={usersCreate ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setUsersCreate(!usersCreate);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Edit</Text>
                      <Checkbox
                        status={usersEdit ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setUsersEdit(!usersEdit);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Delete</Text>
                      <Checkbox
                        status={usersDelete ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setUsersDelete(!usersDelete);
                        }}
                      />
                    </View>
                  </View>
                </View>

                <View style={styles.checkBoxAlign}>
                  <View style={{paddingBottom: 10}}>
                    <Text style={{fontWeight: 'bold'}}>Master</Text>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-evenly',
                    }}>
                    <View>
                      <Text>View</Text>
                      <Checkbox
                        status={masterView ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setMasterView(!masterView);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Create</Text>
                      <Checkbox
                        status={masterCreate ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setMasterCreate(!masterCreate);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Edit</Text>
                      <Checkbox
                        status={masterEdit ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setMasterEdit(!masterEdit);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Delete</Text>
                      <Checkbox
                        status={masterDelete ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setMasterDelete(!masterDelete);
                        }}
                      />
                    </View>
                  </View>
                </View>

                <View style={styles.checkBoxAlign}>
                  <View style={{paddingBottom: 10}}>
                    <Text style={{fontWeight: 'bold'}}>Attendance</Text>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-evenly',
                    }}>
                    <View>
                      <Text>View</Text>
                      <Checkbox
                        status={attendanceView ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setAttendanceView(!attendanceView);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Create</Text>
                      <Checkbox
                        status={attendanceCreate ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setAttendanceCreate(!attendanceCreate);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Edit</Text>
                      <Checkbox
                        status={attendanceEdit ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setAttendanceEdit(!attendanceEdit);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Delete</Text>
                      <Checkbox
                        status={attendanceDelete ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setAttendanceDelete(!attendanceDelete);
                        }}
                      />
                    </View>
                  </View>
                </View>

                <View style={styles.checkBoxAlign}>
                  <View style={{paddingBottom: 10}}>
                    <Text style={{fontWeight: 'bold'}}>Attendance Report</Text>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-evenly',
                    }}>
                    <View>
                      <Text>View</Text>
                      <Checkbox
                        status={attendanceReportView ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setAttendanceReportView(!attendanceReportView);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Create</Text>
                      <Checkbox
                        status={
                          attendanceReportCreate ? 'checked' : 'unchecked'
                        }
                        color={'#0D59A9'}
                        onPress={() => {
                          setAttendanceReportCreate(!attendanceReportCreate);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Edit</Text>
                      <Checkbox
                        status={attendanceReportEdit ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setAttendanceReportEdit(!attendanceReportEdit);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Delete</Text>
                      <Checkbox
                        status={
                          attendanceReportDelete ? 'checked' : 'unchecked'
                        }
                        color={'#0D59A9'}
                        onPress={() => {
                          setAttendanceReportDelete(!attendanceReportDelete);
                        }}
                      />
                    </View>
                  </View>
                </View>

                <View style={styles.checkBoxAlign}>
                  <View style={{paddingBottom: 10}}>
                    <Text style={{fontWeight: 'bold'}}>Inward</Text>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-evenly',
                    }}>
                    <View>
                      <Text>View</Text>
                      <Checkbox
                        status={inwardView ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setInwardView(!inwardView);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Create</Text>
                      <Checkbox
                        status={inwardCreate ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setInwardCreate(!inwardCreate);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Edit</Text>
                      <Checkbox
                        status={inwardEdit ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setInwardEdit(!inwardEdit);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Delete</Text>
                      <Checkbox
                        status={inwardDelete ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setInwardDelete(!inwardDelete);
                        }}
                      />
                    </View>
                  </View>
                </View>

                <View style={styles.checkBoxAlign}>
                  <View style={{paddingBottom: 10}}>
                    <Text style={{fontWeight: 'bold'}}>Outward</Text>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-evenly',
                    }}>
                    <View>
                      <Text>View</Text>
                      <Checkbox
                        status={outwardView ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setOutwardView(!outwardView);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Create</Text>
                      <Checkbox
                        status={outwardCreate ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setOutwardCreate(!outwardCreate);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Edit</Text>
                      <Checkbox
                        status={outwardEdit ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setOutwardEdit(!outwardEdit);
                        }}
                      />
                    </View>
                    <View>
                      <Text>Delete</Text>
                      <Checkbox
                        status={outwardDelete ? 'checked' : 'unchecked'}
                        color={'#0D59A9'}
                        onPress={() => {
                          setOutwardDelete(!outwardDelete);
                        }}
                      />
                    </View>
                  </View>
                </View>
              </View>
              <View style={styles.createSectionStyle}>
                <TouchableOpacity
                  style={styles.createButton}
                  onPress={() => {
                    handleSubmit();
                    setErrUser(user ? false : true);
                  }}>
                  <Text style={styles.createButtonText}>Create</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </Formik>
      </ScrollView>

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
                }}
              />
            </View>
            <View style={styles.container}>
              <View style={{flex: 1}}>{renderFlatList(data)}</View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default UsersCreate;

const styles = StyleSheet.create({
  mainView: {flex: 1, backgroundColor: '#fff'},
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
  card: {
    padding: 10,
    paddingLeft: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f4f4f4',
  },
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
    width: '100%',
  },
  userView: {
    width: '100%',
    alignItems: 'center',
    paddingTop: 20,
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
  centeredView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
  },
  modalView: {
    width: 340,
    height: 450,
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
  iconStyle: {
    backgroundColor: 'gray',
    borderRadius: 100,
    color: 'white',
  },
  container: {
    justifyContent: 'center',
    width: '100%',
    flex: 1,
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
  checkBoxAlign: {
    justifyContent: 'space-between',
    padding: 20,
    paddingRight: 10,
    paddingBottom: 10,
  },
});
