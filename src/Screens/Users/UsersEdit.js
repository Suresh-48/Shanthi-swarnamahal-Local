import React, {useState, useEffect} from 'react';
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
import IconUser from 'react-native-vector-icons/FontAwesome5';
import {useIsFocused} from '@react-navigation/native';
import Api from '../../Api';
import CancelIcon from 'react-native-vector-icons/Feather';
import Triangle from 'react-native-vector-icons/Octicons';
import {Formik} from 'formik';
import * as yup from 'yup';
import {HelperText, Checkbox} from 'react-native-paper';

function UsersEdit(props) {
  const [isUsersDetails, setIsUsersDetails] = useState(
    props.route.params.usersDetails,
  );
  const [searchValue, setSearchValue] = useState('');
  const [data, setData] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [filterData, setFilterData] = useState([]);
  const [user, setUser] = useState('');
  const [empView, setEmpView] = useState(
    isUsersDetails.userSpecialPermission[0].empView,
  );
  const [empCreate, setEmpCreate] = useState(
    isUsersDetails.userSpecialPermission[0].empCreate,
  );
  const [empEdit, setEmpEdit] = useState(
    isUsersDetails.userSpecialPermission[0].empEdit,
  );
  const [empDelete, setEmpDelete] = useState(
    isUsersDetails.userSpecialPermission[0].empDelete,
  );
  const [empBankDetailsView, setEmpBankDetailsView] = useState(
    isUsersDetails.userSpecialPermission[0].empBankDetailsView,
  );
  const [empBankDetailsCreate, setEmpBankDetailsCreate] = useState(
    isUsersDetails.userSpecialPermission[0].empBankDetailsCreate,
  );
  const [empBankDetailsEdit, setEmpBankDetailsEdit] = useState(
    isUsersDetails.userSpecialPermission[0].empBankDetailsEdit,
  );
  const [empAttachmentsView, setEmpAttachmentsView] = useState(
    isUsersDetails.userSpecialPermission[0].empAttachmentsView,
  );
  const [empAttachmentsCreate, setEmpAttachmentsCreate] = useState(
    isUsersDetails.userSpecialPermission[0].empAttachmentsCreate,
  );
  const [empAttachmentsDelete, setEmpAttachmentsDelete] = useState(
    isUsersDetails.userSpecialPermission[0].empAttachmentsDelete,
  );
  const [empReportView, setEmpReportView] = useState(
    isUsersDetails.userSpecialPermission[0].empReportView,
  );
  const [empReportCreate, setEmpReportCreate] = useState(
    isUsersDetails.userSpecialPermission[0].empReportCreate,
  );
  const [empReportEdit, setEmpReportEdit] = useState(
    isUsersDetails.userSpecialPermission[0].empReportEdit,
  );
  const [empReportDelete, setEmpReportDelete] = useState(
    isUsersDetails.userSpecialPermission[0].empReportDelete,
  );
  const [usersView, setUsersView] = useState(
    isUsersDetails.userSpecialPermission[0].usersView,
  );
  const [usersCreate, setUsersCreate] = useState(
    isUsersDetails.userSpecialPermission[0].usersCreate,
  );
  const [usersEdit, setUsersEdit] = useState(
    isUsersDetails.userSpecialPermission[0].usersEdit,
  );
  const [usersDelete, setUsersDelete] = useState(
    isUsersDetails.userSpecialPermission[0].usersDelete,
  );
  const [masterView, setMasterView] = useState(
    isUsersDetails.userSpecialPermission[0].masterView,
  );
  const [masterCreate, setMasterCreate] = useState(
    isUsersDetails.userSpecialPermission[0].masterCreate,
  );
  const [masterEdit, setMasterEdit] = useState(
    isUsersDetails.userSpecialPermission[0].masterEdit,
  );
  const [masterDelete, setMasterDelete] = useState(
    isUsersDetails.userSpecialPermission[0].masterDelete,
  );
  const [attendanceView, setAttendanceView] = useState(
    isUsersDetails.userSpecialPermission[0].attendanceView,
  );
  const [attendanceCreate, setAttendanceCreate] = useState(
    isUsersDetails.userSpecialPermission[0].attendanceCreate,
  );
  const [attendanceEdit, setAttendanceEdit] = useState(
    isUsersDetails.userSpecialPermission[0].attendanceEdit,
  );
  const [attendanceDelete, setAttendanceDelete] = useState(
    isUsersDetails.userSpecialPermission[0].attendanceDelete,
  );
  const [attendanceReportView, setAttendanceReportView] = useState(
    isUsersDetails.userSpecialPermission[0].attendanceReportView,
  );
  const [attendanceReportCreate, setAttendanceReportCreate] = useState(
    isUsersDetails.userSpecialPermission[0].attendanceReportCreate,
  );
  const [attendanceReportEdit, setAttendanceReportEdit] = useState(
    isUsersDetails.userSpecialPermission[0].attendanceReportEdit,
  );
  const [attendanceReportDelete, setAttendanceReportDelete] = useState(
    isUsersDetails.userSpecialPermission[0].attendanceReportDelete,
  );
  const [inwardView, setInwardView] = useState(
    isUsersDetails.userSpecialPermission[0].inwardView,
  );
  const [inwardCreate, setInwardCreate] = useState(
    isUsersDetails.userSpecialPermission[0].inwardCreate,
  );
  const [inwardEdit, setInwardEdit] = useState(
    isUsersDetails.userSpecialPermission[0].inwardEdit,
  );
  const [inwardDelete, setInwardDelete] = useState(
    isUsersDetails.userSpecialPermission[0].inwardDelete,
  );
  const [outwardView, setOutwardView] = useState(
    isUsersDetails.userSpecialPermission[0].outwardView,
  );
  const [outwardCreate, setOutwardCreate] = useState(
    isUsersDetails.userSpecialPermission[0].outwardCreate,
  );
  const [outwardEdit, setOutwardEdit] = useState(
    isUsersDetails.userSpecialPermission[0].outwardEdit,
  );
  const [outwardDelete, setOutwardDelete] = useState(
    isUsersDetails.userSpecialPermission[0].outwardDelete,
  );
  const [expensesView, setExpensesView] = useState(
    isUsersDetails.userSpecialPermission[0].expensesView,
  );
  const [expensesCreate, setExpensesCreate] = useState(
    isUsersDetails.userSpecialPermission[0].expensesCreate,
  );
  const [expensesEdit, setExpensesEdit] = useState(
    isUsersDetails.userSpecialPermission[0].expensesEdit,
  );
  const [expensesDelete, setExpensesDelete] = useState(
    isUsersDetails.userSpecialPermission[0].expensesDelete,
  );
  const [empMain, setEmpMain] = useState(
    isUsersDetails.userSpecialPermission[0].empMain,
  );
  const [empReportMain, setEmpReportMain] = useState(
    isUsersDetails.userSpecialPermission[0].empReportMain,
  );
  const [usersMain, setUsersMain] = useState(
    isUsersDetails.userSpecialPermission[0].usersMain,
  );
  const [masterMain, setMasterMain] = useState(
    isUsersDetails.userSpecialPermission[0].masterMain,
  );
  const [attendanceMain, setAttendanceMain] = useState(
    isUsersDetails.userSpecialPermission[0].attendanceMain,
  );
  const [attendanceReportMain, setAttendanceReportMain] = useState(
    isUsersDetails.userSpecialPermission[0].attendanceReportMain,
  );
  const [inwardMain, setInwardMain] = useState(
    isUsersDetails.userSpecialPermission[0].inwardMain,
  );
  const [outwardMain, setOutwardMain] = useState(
    isUsersDetails.userSpecialPermission[0].outwardMain,
  );
  const [expensesMain, setExpensesMain] = useState(
    isUsersDetails.userSpecialPermission[0].expensesMain,
  );
  const [hoardingsMain, setHoardingsMain] = useState(
    isUsersDetails.userSpecialPermission[0].hoardingsMain,
  );
  const [servicesMain, setServicesMain] = useState(
    isUsersDetails.userSpecialPermission[0].servicesMain,
  );
  const [hallMarkMain, setHallMarkMain] = useState(
    isUsersDetails.userSpecialPermission[0].hallMarkMain,
  );
  const [socialMediaMain, setSocialMediaMain] = useState(
    isUsersDetails.userSpecialPermission[0].socialMediaMain,
  );
  const [foodAndSnacksMain, setFoodAndSnacksMain] = useState(
    isUsersDetails.userSpecialPermission[0].foodAndSnacksMain,
  );
  const [hoardingsView, setHoardingsView] = useState(
    isUsersDetails.userSpecialPermission[0].hoardingsView,
  );
  const [hoardingsCreate, setHoardingsCreate] = useState(
    isUsersDetails.userSpecialPermission[0].hoardingsCreate,
  );
  const [hoardingsEdit, setHoardingsEdit] = useState(
    isUsersDetails.userSpecialPermission[0].hoardingsEdit,
  );
  const [hoardingsDelete, setHoardingsDelete] = useState(
    isUsersDetails.userSpecialPermission[0].hoardingsDelete,
  );
  const [servicesView, setServicesView] = useState(
    isUsersDetails.userSpecialPermission[0].servicesView,
  );
  const [servicesCreate, setServicesCreate] = useState(
    isUsersDetails.userSpecialPermission[0].servicesCreate,
  );
  const [servicesEdit, setServicesEdit] = useState(
    isUsersDetails.userSpecialPermission[0].servicesEdit,
  );
  const [servicesDelete, setServicesDelete] = useState(
    isUsersDetails.userSpecialPermission[0].servicesDelete,
  );
  const [hallMarkView, setHallMarkView] = useState(
    isUsersDetails.userSpecialPermission[0].hallMarkView,
  );
  const [hallMarkCreate, setHallMarkCreate] = useState(
    isUsersDetails.userSpecialPermission[0].hallMarkCreate,
  );
  const [hallMarkEdit, setHallMarkEdit] = useState(
    isUsersDetails.userSpecialPermission[0].hallMarkEdit,
  );
  const [hallMarkDelete, setHallMarkDelete] = useState(
    isUsersDetails.userSpecialPermission[0].hallMarkDelete,
  );
  const [socialMediaView, setSocialMediaView] = useState(
    isUsersDetails.userSpecialPermission[0].socialMediaView,
  );
  const [socialMediaCreate, setSocialMediaCreate] = useState(
    isUsersDetails.userSpecialPermission[0].socialMediaCreate,
  );
  const [socialMediaEdit, setSocialMediaEdit] = useState(
    isUsersDetails.userSpecialPermission[0].socialMediaEdit,
  );
  const [socialMediaDelete, setSocialMediaDelete] = useState(
    isUsersDetails.userSpecialPermission[0].socialMediaDelete,
  );
  const [foodAndSnacksView, setFoodAndSnacksView] = useState(
    isUsersDetails.userSpecialPermission[0].foodAndSnacksView,
  );
  const [foodAndSnacksCreate, setFoodAndSnacksCreate] = useState(
    isUsersDetails.userSpecialPermission[0].foodAndSnacksCreate,
  );
  const [foodAndSnacksEdit, setFoodAndSnacksEdit] = useState(
    isUsersDetails.userSpecialPermission[0].foodAndSnacksEdit,
  );
  const [foodAndSnacksDelete, setFoodAndSnacksDelete] = useState(
    isUsersDetails.userSpecialPermission[0].foodAndSnacksDelete,
  );
  const [wipeDataPermission, setWipeDataPermission] = useState(
    isUsersDetails.userSpecialPermission[0].wipeDataPermission,
  );
  const [rewardsPermission, setRewardsPermission] = useState(
    isUsersDetails.userSpecialPermission[0].rewardsPermission,
  );
  const [OGcalcMain, setOGcalcMain] = useState(
    isUsersDetails.userSpecialPermission[0].OGcalcMain,
  );
  // const [CRM, setCRM] = useState(isUsersDetails.userSpecialPermission[0].CRM);
  const [isLoading, setIsLoading] = useState(false);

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
    setIsLoading(true);
    Api.patch(`api/v1/specialUser/permission/get/${isUsersDetails?.id}`, {
      password: values.password,
      empView: empView,
      empCreate: empCreate,
      empEdit: empEdit,
      empDelete: empDelete,
      empBankDetailsView: empBankDetailsView,
      empBankDetailsCreate: empBankDetailsCreate,
      empBankDetailsEdit: empBankDetailsEdit,
      empAttachmentsView: empAttachmentsView,
      empAttachmentsCreate: empAttachmentsCreate,
      empAttachmentsDelete: empAttachmentsDelete,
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
      expensesView: expensesView,
      expensesCreate: expensesCreate,
      expensesEdit: expensesEdit,
      expensesDelete: expensesDelete,
      empMain: empMain,
      empReportMain: empReportMain,
      attendanceMain: attendanceMain,
      usersMain: usersMain,
      attendanceReportMain: attendanceReportMain,
      masterMain: masterMain,
      inwardMain: inwardMain,
      outwardMain: outwardMain,
      expensesMain: expensesMain,
      hoardingsMain: hoardingsMain,
      hoardingsView: hoardingsView,
      hoardingsCreate: hoardingsCreate,
      hoardingsEdit: hoardingsEdit,
      hoardingsDelete: hoardingsDelete,
      servicesMain: servicesMain,
      servicesView: servicesView,
      servicesCreate: servicesCreate,
      servicesEdit: servicesEdit,
      servicesDelete: servicesDelete,
      hallMarkMain: hallMarkMain,
      hallMarkView: hallMarkView,
      hallMarkCreate: hallMarkCreate,
      hallMarkEdit: hallMarkEdit,
      hallMarkDelete: hallMarkDelete,
      socialMediaMain: socialMediaMain,
      socialMediaView: socialMediaView,
      socialMediaCreate: socialMediaCreate,
      socialMediaEdit: socialMediaEdit,
      socialMediaDelete: socialMediaDelete,
      foodAndSnacksMain: foodAndSnacksMain,
      foodAndSnacksView: foodAndSnacksView,
      foodAndSnacksCreate: foodAndSnacksCreate,
      foodAndSnacksEdit: foodAndSnacksEdit,
      foodAndSnacksDelete: foodAndSnacksDelete,
      wipeDataPermission: wipeDataPermission,
      rewardsPermission: rewardsPermission,
      OGcalcMain: OGcalcMain,
      // CRM: CRM,
    }).then(res => {
      setIsLoading(false);
      alert('Updated');
      props.navigation.navigate('users_list');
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
                  <Text style={{paddingLeft: 20, color: 'black'}}>
                    {item.name}
                  </Text>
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
      {isLoading ? (
        <ActivityIndicator size={38} color={'#0D59A9'} />
      ) : (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <Formik
            enableReinitialize={true}
            initialValues={{
              id: '',
              password: isUsersDetails?.password
                ? isUsersDetails?.password
                : '',
            }}
            onSubmit={values => submitForm(values)}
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
                    disabled={true}
                    style={styles.userViewSec}
                    onPress={() => setOpenModal(true)}>
                    <Text
                      style={{
                        color: 'black',
                      }}>
                      {isUsersDetails?.userId?.name}
                    </Text>
                    <Triangle name="triangle-down" size={25} color="gray" />
                  </TouchableOpacity>
                </View>
                <Text style={{color: 'red', paddingLeft: 20}}>{null}</Text>
                <Text style={styles.label}>Id</Text>
                <View style={styles.SectionStyle}>
                  <TextInput
                    style={styles.inputStyleDis}
                    placeholder="Id"
                    name="id"
                    value={isUsersDetails?.userId?.empId}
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
                  {/* <View style={styles.checkBoxAlign}>
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        CRM
                      </Text>
                      <Checkbox
                        status={CRM ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setCRM(!CRM);
                        }}
                      />
                    </View>
                  </View> */}

                  <View style={styles.checkBoxAlign}>
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        Employees
                      </Text>
                      <Checkbox
                        status={empMain ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setEmpMain(!empMain);
                          setEmpView(false);
                          setEmpCreate(false);
                          setEmpEdit(false);
                          setEmpDelete(false);
                        }}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                        paddingBottom: 10,
                      }}>
                      <View>
                        <Text>View</Text>
                        <Checkbox
                          disabled={empMain ? false : true}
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
                          disabled={empMain ? false : true}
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
                          disabled={empMain ? false : true}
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
                          disabled={empMain ? false : true}
                          status={empDelete ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setEmpDelete(!empDelete);
                          }}
                        />
                      </View>
                    </View>
                    <View style={{flexDirection: 'column'}}>
                      <View>
                        <Text
                          style={{
                            fontWeight: 'bold',
                            marginLeft: 30,
                          }}>
                          i.) Employee Bank Details
                        </Text>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-evenly',
                            marginTop: 10,
                            paddingBottom: 10,
                          }}>
                          <View
                            style={{
                              alignItems: 'center',
                            }}>
                            <Text>View</Text>
                            <Checkbox
                              disabled={empMain ? false : true}
                              status={
                                empBankDetailsView ? 'checked' : 'unchecked'
                              }
                              color={'#0D59A9'}
                              onPress={() => {
                                setEmpBankDetailsView(!empBankDetailsView);
                              }}
                            />
                          </View>
                          <View
                            style={{
                              alignItems: 'center',
                            }}>
                            <Text>Create</Text>
                            <Checkbox
                              disabled={empMain ? false : true}
                              status={
                                empBankDetailsCreate ? 'checked' : 'unchecked'
                              }
                              color={'#0D59A9'}
                              onPress={() => {
                                setEmpBankDetailsCreate(!empBankDetailsCreate);
                              }}
                            />
                          </View>
                          <View
                            style={{
                              alignItems: 'center',
                            }}>
                            <Text>Edit</Text>
                            <Checkbox
                              disabled={empMain ? false : true}
                              status={
                                empBankDetailsEdit ? 'checked' : 'unchecked'
                              }
                              color={'#0D59A9'}
                              onPress={() => {
                                setEmpBankDetailsEdit(!empBankDetailsEdit);
                              }}
                            />
                          </View>
                        </View>
                      </View>

                      <View>
                        <Text
                          style={{
                            fontWeight: 'bold',
                            marginLeft: 30,
                          }}>
                          ii.) Employee Attachments
                        </Text>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-evenly',
                            marginTop: 10,
                          }}>
                          <View
                            style={{
                              alignItems: 'center',
                            }}>
                            <Text>View</Text>
                            <Checkbox
                              disabled={empMain ? false : true}
                              status={
                                empAttachmentsView ? 'checked' : 'unchecked'
                              }
                              color={'#0D59A9'}
                              onPress={() => {
                                setEmpAttachmentsView(!empAttachmentsView);
                              }}
                            />
                          </View>
                          <View
                            style={{
                              alignItems: 'center',
                            }}>
                            <Text>Create</Text>
                            <Checkbox
                              disabled={empMain ? false : true}
                              status={
                                empAttachmentsCreate ? 'checked' : 'unchecked'
                              }
                              color={'#0D59A9'}
                              onPress={() => {
                                setEmpAttachmentsCreate(!empAttachmentsCreate);
                              }}
                            />
                          </View>
                          <View
                            style={{
                              alignItems: 'center',
                            }}>
                            <Text>Delete</Text>
                            <Checkbox
                              disabled={empMain ? false : true}
                              status={
                                empAttachmentsDelete ? 'checked' : 'unchecked'
                              }
                              color={'#0D59A9'}
                              onPress={() => {
                                setEmpAttachmentsDelete(!empAttachmentsDelete);
                              }}
                            />
                          </View>
                        </View>
                      </View>
                    </View>
                  </View>

                  <View style={styles.checkBoxAlign}>
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        Employees Report
                      </Text>
                      <Checkbox
                        status={empReportMain ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setEmpReportMain(!empReportMain);
                          setEmpReportView(false);
                          setEmpReportCreate(false);
                          setEmpReportEdit(false);
                          setEmpReportDelete(false);
                        }}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                      }}>
                      <View>
                        <Text>View</Text>
                        <Checkbox
                          disabled={empReportMain ? false : true}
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
                          disabled={empReportMain ? false : true}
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
                          disabled={empReportMain ? false : true}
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
                          disabled={empReportMain ? false : true}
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
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        Users
                      </Text>
                      <Checkbox
                        status={usersMain ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setUsersMain(!usersMain);
                          setUsersView(false);
                          setUsersCreate(false);
                          setUsersEdit(false);
                          setUsersDelete(false);
                        }}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                      }}>
                      <View>
                        <Text>View</Text>
                        <Checkbox
                          disabled={usersMain ? false : true}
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
                          disabled={usersMain ? false : true}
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
                          disabled={usersMain ? false : true}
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
                          disabled={usersMain ? false : true}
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
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        Master
                      </Text>
                      <Checkbox
                        status={masterMain ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setMasterMain(!masterMain);
                          setMasterView(false);
                          setMasterCreate(false);
                          setMasterEdit(false);
                          setMasterDelete(false);
                        }}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                      }}>
                      <View>
                        <Text>View</Text>
                        <Checkbox
                          disabled={masterMain ? false : true}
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
                          disabled={masterMain ? false : true}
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
                          disabled={masterMain ? false : true}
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
                          disabled={masterMain ? false : true}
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
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold'}}>Attendance</Text>
                      <Checkbox
                        status={attendanceMain ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setAttendanceMain(!attendanceMain);
                          setAttendanceView(false);
                          setAttendanceCreate(false);
                          setAttendanceEdit(false);
                          setAttendanceDelete(false);
                        }}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                      }}>
                      <View>
                        <Text>View</Text>
                        <Checkbox
                          disabled={attendanceMain ? false : true}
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
                          disabled={attendanceMain ? false : true}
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
                          disabled={attendanceMain ? false : true}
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
                          disabled={attendanceMain ? false : true}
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
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        Attendance Report
                      </Text>
                      <Checkbox
                        status={attendanceReportMain ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setAttendanceReportMain(!attendanceReportMain);
                          setAttendanceReportView(false);
                          setAttendanceReportCreate(false);
                          setAttendanceReportEdit(false);
                          setAttendanceReportDelete(false);
                        }}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                      }}>
                      <View>
                        <Text>View</Text>
                        <Checkbox
                          disabled={attendanceReportMain ? false : true}
                          status={
                            attendanceReportView ? 'checked' : 'unchecked'
                          }
                          color={'#0D59A9'}
                          onPress={() => {
                            setAttendanceReportView(!attendanceReportView);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Create</Text>
                        <Checkbox
                          disabled={attendanceReportMain ? false : true}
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
                          disabled={attendanceReportMain ? false : true}
                          status={
                            attendanceReportEdit ? 'checked' : 'unchecked'
                          }
                          color={'#0D59A9'}
                          onPress={() => {
                            setAttendanceReportEdit(!attendanceReportEdit);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Delete</Text>
                        <Checkbox
                          disabled={attendanceReportMain ? false : true}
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
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        Inward
                      </Text>
                      <Checkbox
                        status={inwardMain ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setInwardMain(!inwardMain);
                          setInwardView(false);
                          setInwardCreate(false);
                          setInwardEdit(false);
                          setInwardDelete(false);
                        }}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                      }}>
                      <View>
                        <Text>View</Text>
                        <Checkbox
                          disabled={inwardMain ? false : true}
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
                          disabled={inwardMain ? false : true}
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
                          disabled={inwardMain ? false : true}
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
                          disabled={inwardMain ? false : true}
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
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        Outward
                      </Text>
                      <Checkbox
                        status={outwardMain ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setOutwardMain(!outwardMain);
                          setOutwardView(false);
                          setOutwardCreate(false);
                          setOutwardEdit(false);
                          setOutwardDelete(false);
                        }}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                      }}>
                      <View>
                        <Text>View</Text>
                        <Checkbox
                          disabled={outwardMain ? false : true}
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
                          disabled={outwardMain ? false : true}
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
                          disabled={outwardMain ? false : true}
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
                          disabled={outwardMain ? false : true}
                          status={outwardDelete ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setOutwardDelete(!outwardDelete);
                          }}
                        />
                      </View>
                    </View>
                  </View>

                  <View style={styles.checkBoxAlign}>
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        Expenses
                      </Text>
                      <Checkbox
                        status={expensesMain ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setExpensesMain(!expensesMain);
                          setExpensesView(false);
                          setExpensesCreate(false);
                          setExpensesEdit(false);
                          setExpensesDelete(false);
                        }}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                      }}>
                      <View>
                        <Text>View</Text>
                        <Checkbox
                          disabled={expensesMain ? false : true}
                          status={expensesView ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setExpensesView(!expensesView);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Create</Text>
                        <Checkbox
                          disabled={expensesMain ? false : true}
                          status={expensesCreate ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setExpensesCreate(!expensesCreate);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Edit</Text>
                        <Checkbox
                          disabled={expensesMain ? false : true}
                          status={expensesEdit ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setExpensesEdit(!expensesEdit);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Delete</Text>
                        <Checkbox
                          disabled={expensesMain ? false : true}
                          status={expensesDelete ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setExpensesDelete(!expensesDelete);
                          }}
                        />
                      </View>
                    </View>
                  </View>

                  <View style={styles.checkBoxAlign}>
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        hoardings
                      </Text>
                      <Checkbox
                        status={hoardingsMain ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setHoardingsMain(!hoardingsMain);
                          setHoardingsView(false);
                          setHoardingsCreate(false);
                          setHoardingsEdit(false);
                          setHoardingsDelete(false);
                        }}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                      }}>
                      <View>
                        <Text>View</Text>
                        <Checkbox
                          disabled={hoardingsMain ? false : true}
                          status={hoardingsView ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setHoardingsView(!hoardingsView);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Create</Text>
                        <Checkbox
                          disabled={hoardingsMain ? false : true}
                          status={hoardingsCreate ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setHoardingsCreate(!hoardingsCreate);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Edit</Text>
                        <Checkbox
                          disabled={hoardingsMain ? false : true}
                          status={hoardingsEdit ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setHoardingsEdit(!hoardingsEdit);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Delete</Text>
                        <Checkbox
                          disabled={hoardingsMain ? false : true}
                          status={hoardingsDelete ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setHoardingsDelete(!hoardingsDelete);
                          }}
                        />
                      </View>
                    </View>
                  </View>

                  <View style={styles.checkBoxAlign}>
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        Services
                      </Text>
                      <Checkbox
                        status={servicesMain ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setServicesMain(!servicesMain);
                          setServicesView(false);
                          setServicesCreate(false);
                          setServicesEdit(false);
                          setServicesDelete(false);
                        }}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                      }}>
                      <View>
                        <Text>View</Text>
                        <Checkbox
                          disabled={servicesMain ? false : true}
                          status={servicesView ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setServicesView(!servicesView);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Create</Text>
                        <Checkbox
                          disabled={servicesMain ? false : true}
                          status={servicesCreate ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setServicesCreate(!servicesCreate);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Edit</Text>
                        <Checkbox
                          disabled={servicesMain ? false : true}
                          status={servicesEdit ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setServicesEdit(!servicesEdit);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Delete</Text>
                        <Checkbox
                          disabled={servicesMain ? false : true}
                          status={servicesDelete ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setServicesDelete(!servicesDelete);
                          }}
                        />
                      </View>
                    </View>
                  </View>

                  <View style={styles.checkBoxAlign}>
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        Hall Mark
                      </Text>
                      <Checkbox
                        status={hallMarkMain ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setHallMarkMain(!hallMarkMain);
                          setHallMarkView(false);
                          setHallMarkCreate(false);
                          setHallMarkEdit(false);
                          setHallMarkDelete(false);
                        }}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                      }}>
                      <View>
                        <Text>View</Text>
                        <Checkbox
                          disabled={hallMarkMain ? false : true}
                          status={hallMarkView ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setHallMarkView(!hallMarkView);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Create</Text>
                        <Checkbox
                          disabled={hallMarkMain ? false : true}
                          status={hallMarkCreate ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setHallMarkCreate(!hallMarkCreate);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Edit</Text>
                        <Checkbox
                          disabled={hallMarkMain ? false : true}
                          status={hallMarkEdit ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setHallMarkEdit(!hallMarkEdit);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Delete</Text>
                        <Checkbox
                          disabled={hallMarkMain ? false : true}
                          status={hallMarkDelete ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setHallMarkDelete(!hallMarkDelete);
                          }}
                        />
                      </View>
                    </View>
                  </View>

                  <View style={styles.checkBoxAlign}>
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        Social Media Promotion
                      </Text>
                      <Checkbox
                        status={socialMediaMain ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setSocialMediaMain(!socialMediaMain);
                          setSocialMediaView(false);
                          setSocialMediaCreate(false);
                          setSocialMediaEdit(false);
                          setSocialMediaDelete(false);
                        }}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                      }}>
                      <View>
                        <Text>View</Text>
                        <Checkbox
                          disabled={socialMediaMain ? false : true}
                          status={socialMediaView ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setSocialMediaView(!socialMediaView);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Create</Text>
                        <Checkbox
                          disabled={socialMediaMain ? false : true}
                          status={socialMediaCreate ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setSocialMediaCreate(!socialMediaCreate);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Edit</Text>
                        <Checkbox
                          disabled={socialMediaMain ? false : true}
                          status={socialMediaEdit ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setSocialMediaEdit(!socialMediaEdit);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Delete</Text>
                        <Checkbox
                          disabled={socialMediaMain ? false : true}
                          status={socialMediaDelete ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setSocialMediaDelete(!socialMediaDelete);
                          }}
                        />
                      </View>
                    </View>
                  </View>

                  <View style={styles.checkBoxAlign}>
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        Food And Snacks
                      </Text>
                      <Checkbox
                        status={foodAndSnacksMain ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setFoodAndSnacksMain(!foodAndSnacksMain);
                          setFoodAndSnacksView(false);
                          setFoodAndSnacksCreate(false);
                          setFoodAndSnacksEdit(false);
                          setFoodAndSnacksDelete(false);
                        }}
                      />
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-evenly',
                      }}>
                      <View>
                        <Text>View</Text>
                        <Checkbox
                          disabled={foodAndSnacksMain ? false : true}
                          status={foodAndSnacksView ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setFoodAndSnacksView(!foodAndSnacksView);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Create</Text>
                        <Checkbox
                          disabled={foodAndSnacksMain ? false : true}
                          status={foodAndSnacksCreate ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setFoodAndSnacksCreate(!foodAndSnacksCreate);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Edit</Text>
                        <Checkbox
                          disabled={foodAndSnacksMain ? false : true}
                          status={foodAndSnacksEdit ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setFoodAndSnacksEdit(!foodAndSnacksEdit);
                          }}
                        />
                      </View>
                      <View>
                        <Text>Delete</Text>
                        <Checkbox
                          disabled={foodAndSnacksMain ? false : true}
                          status={foodAndSnacksDelete ? 'checked' : 'unchecked'}
                          color={'#0D59A9'}
                          onPress={() => {
                            setFoodAndSnacksDelete(!foodAndSnacksDelete);
                          }}
                        />
                      </View>
                    </View>
                  </View>

                  <View style={styles.checkBoxAlign}>
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        WipeData Permission
                      </Text>
                      <Checkbox
                        status={wipeDataPermission ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setWipeDataPermission(!wipeDataPermission);
                        }}
                      />
                    </View>
                  </View>

                  <View style={styles.checkBoxAlign}>
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        Rewards
                      </Text>
                      <Checkbox
                        status={rewardsPermission ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setRewardsPermission(!rewardsPermission);
                        }}
                      />
                    </View>
                  </View>

                  <View style={styles.checkBoxAlign}>
                    <View
                      style={{
                        paddingBottom: 10,
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', paddingBottom: 5}}>
                        OG Calculator
                      </Text>
                      <Checkbox
                        status={OGcalcMain ? 'checked' : 'unchecked'}
                        color={'green'}
                        onPress={() => {
                          setOGcalcMain(!OGcalcMain);
                        }}
                      />
                    </View>
                  </View>
                </View>
                <View style={styles.createSectionStyle}>
                  <TouchableOpacity
                    style={styles.createButton}
                    onPress={handleSubmit}>
                    <Text style={styles.createButtonText}>Satftftfve Changes</Text>
                  </TouchableOpacity>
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

export default UsersEdit;

const styles = StyleSheet.create({
  mainView: {flex: 1, backgroundColor: '#fff', justifyContent: 'center'},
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
    backgroundColor: '#dddddd',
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
