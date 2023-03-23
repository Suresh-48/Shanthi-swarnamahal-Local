import React, {useEffect, useState} from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Modal,
  ActivityIndicator,
} from 'react-native';
import {Appbar, TextInput as Input, HelperText} from 'react-native-paper';
import IconUser from 'react-native-vector-icons/FontAwesome';
import moment from 'moment';
import IconCalendar from 'react-native-vector-icons/FontAwesome';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {Card} from 'react-native-paper';
import Api from '../../../Api';
import Trash from 'react-native-vector-icons/FontAwesome';
import {Formik} from 'formik';
import * as yup from 'yup';
import Icon from 'react-native-vector-icons/FontAwesome';
import CancelIcon from 'react-native-vector-icons/Feather';
import {useIsFocused} from '@react-navigation/native';

function DailyExpensesList(props) {
  const [selectedOverallFromDate, setSelectedOverallFromDate] = useState('');
  const [overallFromDatePicker, setOverallFromDatePicker] = useState(false);
  const [selectedOverallToDate, setSelectedOverallToDate] = useState('');
  const [overallToDatePicker, setOverallToDatePicker] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [date, setDate] = useState('');
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [dueDate, setDueDate] = useState('');
  const [isDueDatePickerVisible, setDueDatePickerVisibility] = useState(false);
  const [getDetails, setGetDetails] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const isFocused = useIsFocused();

  // Update date

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleDateConfirm = date => {
    const changeDate = moment(date).format('DD MMM YYYY');
    setDate(changeDate);
    hideDatePicker();
  };

  // update Due Date

  const showDueDatePicker = () => {
    setDueDatePickerVisibility(true);
  };

  const hideDueDatePicker = () => {
    setDueDatePickerVisibility(false);
  };

  const handleDueDateConfirm = date => {
    const changeDate = moment(date).format('DD MMM YYYY');
    setDueDate(changeDate);
    hideDueDatePicker();
  };

  // From Date
  const showOverallFromDate = () => {
    setOverallFromDatePicker(true);
  };

  const hideOverallFromDate = () => {
    setOverallFromDatePicker(false);
  };

  const handleOverallFromDateConfirm = date => {
    setSelectedOverallFromDate(date);
    hideOverallFromDate();
  };

  // To Date
  const showOverallToDate = () => {
    setOverallToDatePicker(true);
  };

  const hideOverallToDate = () => {
    setOverallToDatePicker(false);
  };

  const handleOverallToDateConfirm = date => {
    setSelectedOverallToDate(date);
    hideOverallToDate();
  };

  const getDailyExpenseBilldetails = () => {
    setIsLoading(true);
    Api.get('/api/v1/daily/expenses/bill').then(res => {
      const data = res?.data?.getDetails;
      setData(data);
      setFilterData(data);
      setRefreshing(false);
      setIsLoading(false);
    });
  };

  const searchFilterFunction = text => {
    const newData = filterData.filter(item => {
      const itemData = `${item.headerId.dailyExpensesHeaderName.toUpperCase()}
       ${item.billId.toUpperCase()}
       `;
      const textData = text.toUpperCase();

      return itemData.indexOf(textData) > -1;
    });
    setData(newData);
  };

  const validation = yup.object().shape({
    name: yup.string().required('Name is required'),
    id: yup.string().required('Id is required'),
    amount: yup.string().required('Amount is required'),
    remarks: yup.string().required('Remarks is required'),
  });

  const updateDetails = values => {
    const id = getDetails?.item?.id;
    Api.put(`/api/v1/daily/expenses/bill/${id}`, {
      name: values.name,
      date: date ? date : values.date,
      amount: values.amount,
      dueDate: dueDate ? dueDate : values.dueDate,
      remarks: values.remarks,
    }).then(res => {
      getDailyExpenseBilldetails();
      setOpenEditModal(false);
      setDate('');
      setDueDate('');
      alert('Update Successfully');
    });
  };

  const deleteBill = () => {
    const id = getDetails?.item?.id;
    Api.delete(`/api/v1/daily/expenses/bill/${id}`).then(res => {
      getDailyExpenseBilldetails();
      alert('Deleted Successfully');
    });
  };

  const getOverallFilterdate = () => {
    Api.get('/api/v1/daily/expenses/filter', {
      params: {
        fromDate: selectedOverallFromDate,
        toDate: selectedOverallToDate,
      },
    }).then(res => {
      const data = res?.data?.filter;
      setData(data);
    });
  };

  useEffect(() => {
    if (isFocused) {
      getDailyExpenseBilldetails();
    }
    return () => {
      setIsLoading(true);
    };
  }, [isFocused]);

  return (
    <View style={styles.mainDiv}>
      {isLoading ? (
        <View style={{flex: 1, justifyContent: 'center'}}>
          <ActivityIndicator size={38} color={'#0D59A9'} />
        </View>
      ) : (
        <View style={styles.secDiv}>
          <View style={{padding: 20}}>
            <View style={styles.topSec}>
              <IconUser name="search" size={18} color={'#0D59A9'} />
              <TextInput
                placeholder="Search By Name Or ID"
                style={styles.textStyle}
                onChangeText={values => {
                  searchFilterFunction(values);
                  setSearchValue(values);
                }}
                value={searchValue}
              />
            </View>
            <View
              style={{
                flexDirection: 'row',
                width: '100%',
                justifyContent: 'space-between',
                paddingBottom: 10,
                paddingTop: 20,
              }}>
              <View style={{width: '48%'}}>
                <TouchableOpacity
                  style={styles.overallInputStyle}
                  onPress={showOverallFromDate}>
                  <IconCalendar name="calendar" size={18} color="#0D59A9" />
                  <Text
                    style={
                      selectedOverallFromDate
                        ? {paddingLeft: 10, color: 'black', fontSize: 15}
                        : {paddingLeft: 10, color: 'gray', fontSize: 13}
                    }>
                    {` ${
                      selectedOverallFromDate
                        ? moment(selectedOverallFromDate).format('DD MMM YYYY')
                        : 'Select From Date'
                    }`}
                  </Text>
                  <DateTimePickerModal
                    isVisible={overallFromDatePicker}
                    mode="date"
                    onConfirm={handleOverallFromDateConfirm}
                    onCancel={hideOverallFromDate}
                    value={selectedOverallFromDate}
                  />
                </TouchableOpacity>
              </View>
              <View style={{width: '48%'}}>
                <TouchableOpacity
                  style={styles.overallInputStyle}
                  onPress={showOverallToDate}>
                  <IconCalendar name="calendar" size={18} color="#0D59A9" />
                  <Text
                    style={
                      selectedOverallToDate
                        ? {paddingLeft: 10, color: 'black', fontSize: 15}
                        : {paddingLeft: 10, color: 'gray', fontSize: 13}
                    }>
                    {` ${
                      selectedOverallToDate
                        ? moment(selectedOverallToDate).format('DD MMM YYYY')
                        : 'Select To Date'
                    }`}
                  </Text>
                  <DateTimePickerModal
                    isVisible={overallToDatePicker}
                    mode="date"
                    onConfirm={handleOverallToDateConfirm}
                    onCancel={hideOverallToDate}
                    value={selectedOverallToDate}
                  />
                </TouchableOpacity>
              </View>
            </View>
            <View
              style={{
                alignItems: 'center',
                paddingBottom: 10,
                flexDirection: 'row',
                justifyContent: 'flex-end',
              }}>
              <TouchableOpacity
                onPress={() => {
                  getDailyExpenseBilldetails();
                  setSelectedOverallFromDate('');
                  setSelectedOverallToDate('');
                }}
                style={{
                  height: 40,
                  width: 120,
                  backgroundColor: '#0D59A9',
                  borderRadius: 5,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 20,
                }}>
                <Text style={styles.applyText}>Refresh</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => getOverallFilterdate()}
                style={{
                  height: 40,
                  width: 120,
                  backgroundColor:
                    selectedOverallFromDate && selectedOverallToDate
                      ? '#0D59A9'
                      : 'gray',
                  borderRadius: 5,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                disabled={
                  selectedOverallFromDate && selectedOverallToDate
                    ? false
                    : true
                }>
                <Text style={styles.applyText}>Search</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.containerView}>
            {data?.length > 0 ? (
              <FlatList
                // data={data.slice(0, limit)}
                data={data}
                keyExtractor={(item, index) => {
                  index.toString();
                }}
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={() => {
                      setRefreshing(true);
                      getDailyExpenseBilldetails();
                      setSelectedOverallFromDate('');
                      setSelectedOverallToDate('');
                      setSearchValue('');
                    }}
                  />
                }
                renderItem={item => {
                  return (
                    <View style={styles.cardContent}>
                      <Card style={styles.cardStyle}>
                        <View
                          style={{
                            justifyContent: 'center',
                            alignItems: 'flex-end',
                            paddingRight: 10,
                            paddingTop: 10,
                          }}>
                          <TouchableOpacity
                            onPress={() => {
                              setOpenDeleteModal(true);
                              setGetDetails(item);
                            }}>
                            <Trash name="trash" color={'#D22B2B'} size={20} />
                          </TouchableOpacity>
                        </View>

                        <TouchableOpacity
                          style={styles.cardBtn}
                          onPress={() => {
                            setOpenEditModal(true);
                            setGetDetails(item);
                          }}>
                          <View>
                            <Text style={styles.cardLeftText}>Header Name</Text>
                            <Text style={styles.cardLeftText}>Name</Text>
                            <Text style={styles.cardLeftText}>id</Text>
                            <Text style={styles.cardLeftText}>Date</Text>
                            <Text style={styles.cardLeftText}>Amount</Text>
                            <Text style={styles.cardLeftText}>Due Date</Text>
                            <Text style={styles.cardLeftText}>Remarks</Text>
                          </View>
                          <View style={{padding: 10}}>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                            <Text style={styles.colonStyle}> :</Text>
                          </View>
                          <View style={{width: '50%'}}>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.item?.headerId?.dailyExpensesHeaderName}
                            </Text>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.item?.name}
                            </Text>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.item?.billId}
                            </Text>

                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {moment(item?.item?.date).format('DD MMM YYYY')}
                            </Text>

                            <Text style={styles.cardRightText}>
                              {item?.item?.amount}
                            </Text>
                            <Text style={styles.cardRightText}>
                              {item?.item?.dueDate}
                            </Text>
                            <Text
                              style={styles.cardRightText}
                              numberOfLines={1}>
                              {item?.item?.remarks}
                            </Text>
                          </View>
                        </TouchableOpacity>
                      </Card>
                    </View>
                  );
                }}
                // ListFooterComponent={renderLoader}
                // onEndReached={getLoader}
                onEndReachedThreshold={0.5}
              />
            ) : (
              <View style={styles.noContentView}>
                <Text style={styles.noContentText}>
                  Daily Expenses Yet To Be Created...!
                </Text>
              </View>
            )}
          </View>
        </View>
      )}
      <Modal animationType="slide" transparent={true} visible={openDeleteModal}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio}>
            <Text style={{color: 'black', fontSize: 18, fontWeight: 'bold'}}>
              Are you sure want to Delete ?
            </Text>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'gray',
                  borderRadius: 10,
                  margin: 30,
                  marginRight: 10,
                }}
                onPress={() => {
                  setOpenDeleteModal(false);
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  width: 80,
                  height: 40,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#D22B2B',
                  borderRadius: 10,
                  margin: 30,
                  marginLeft: 10,
                }}
                onPress={() => {
                  setOpenDeleteModal(false);
                  deleteBill();
                }}>
                <Text style={{color: '#fff', fontWeight: 'bold'}}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      <Modal
        animationType="slide"
        transparent={true}
        visible={openEditModal}
        onRequestClose={() => {
          setOpenEditModal(false);
          setDate('');
          setDueDate('');
        }}>
        <View style={styles.centeredViewAudio}>
          <View style={styles.modalViewAudio2}>
            <View style={{width: '100%'}}>
              <Formik
                validationSchema={validation}
                initialValues={{
                  headerName:
                    getDetails?.item?.headerId?.dailyExpensesHeaderName,
                  name: getDetails?.item?.name,
                  id: getDetails?.item?.billId,
                  date: date ? date : getDetails?.item?.date,
                  amount: getDetails?.item?.amount,
                  dueDate: dueDate ? dueDate : getDetails?.item?.dueDate,
                  remarks: getDetails?.item?.remarks,
                }}
                onSubmit={values => updateDetails(values)}>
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
                  <ScrollView
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}>
                    <KeyboardAvoidingView enabled>
                      <View style={styles.iconMainStyle}>
                        <CancelIcon
                          name="x-circle"
                          size={30}
                          style={styles.iconStyle}
                          onPress={() => {
                            setOpenEditModal(false);
                          }}
                        />
                      </View>
                      <View style={{width: '100%'}}>
                        <Text style={styles.label}>Header Name</Text>
                        <View style={styles.SectionStyle}>
                          <TextInput
                            style={styles.inputStyleDis}
                            placeholder="Header Name"
                            name="headerName"
                            onChangeText={handleChange('headerName')}
                            onBlur={handleBlur('headerName')}
                            value={values.headerName}
                            editable={false}
                          />
                        </View>
                        <HelperText
                          type="error"
                          visible={errors.headerName}
                          style={styles.errorText}>
                          {touched.headerName && errors.headerName}
                        </HelperText>
                        <Text style={styles.label}>Name</Text>
                        <View style={styles.SectionStyle}>
                          <TextInput
                            style={styles.inputStyle}
                            placeholder="Enter Name"
                            name="name"
                            onChangeText={handleChange('name')}
                            onBlur={handleBlur('name')}
                            value={values.name}
                          />
                        </View>
                        <HelperText
                          type="error"
                          visible={errors.name}
                          style={styles.errorText}>
                          {touched.name && errors.name}
                        </HelperText>

                        <Text style={styles.label}>Id</Text>
                        <View style={styles.SectionStyle}>
                          <TextInput
                            style={styles.inputStyle}
                            placeholder="Enter Id"
                            name="id"
                            onChangeText={handleChange('id')}
                            onBlur={handleBlur('id')}
                            value={values.id}
                          />
                        </View>
                        <HelperText
                          type="error"
                          visible={errors.id}
                          style={styles.errorText}>
                          {touched.id && errors.id}
                        </HelperText>

                        <Text style={styles.label}>Date</Text>
                        <View style={styles.panSectionStyle}>
                          <TouchableOpacity
                            style={styles.dateInputStyle}
                            onPress={showDatePicker}>
                            <Icon name="calendar" size={22} color="#0D59A9" />
                            <Text
                              style={
                                !date
                                  ? {
                                      paddingLeft: 10,
                                      color: 'black',
                                      fontSize: 15,
                                    }
                                  : {
                                      paddingLeft: 10,
                                      color: 'black',
                                      fontSize: 15,
                                    }
                              }>
                              {` ${
                                date
                                  ? moment(date).format('DD MMM YYYY')
                                  : values?.date
                                  ? moment(values?.date).format('DD MMM YYYY')
                                  : 'Select date'
                              }`}
                            </Text>
                            <DateTimePickerModal
                              isVisible={isDatePickerVisible}
                              mode="date"
                              onConfirm={handleDateConfirm}
                              onCancel={hideDatePicker}
                              value={values.date}
                              maximumDate={new Date()}
                            />
                          </TouchableOpacity>
                        </View>

                        <Text style={styles.label}>Amount</Text>
                        <View style={styles.SectionStyle}>
                          <TextInput
                            style={styles.inputStyle}
                            placeholder="Enter Amount"
                            name="amount"
                            onChangeText={handleChange('amount')}
                            onBlur={handleBlur('amount')}
                            value={values.amount}
                          />
                        </View>
                        <HelperText
                          type="error"
                          visible={errors.amount}
                          style={styles.errorText}>
                          {touched.amount && errors.amount}
                        </HelperText>

                        <Text style={styles.label}>Due Date</Text>
                        <View style={styles.panSectionStyle}>
                          <TouchableOpacity
                            style={styles.dateInputStyle}
                            onPress={showDueDatePicker}>
                            <Icon name="calendar" size={22} color="#0D59A9" />
                            <Text
                              style={
                                !dueDate
                                  ? {
                                      paddingLeft: 10,
                                      color: 'black',
                                      fontSize: 15,
                                    }
                                  : {
                                      paddingLeft: 10,
                                      color: 'black',
                                      fontSize: 15,
                                    }
                              }>
                              {` ${
                                dueDate
                                  ? moment(dueDate).format('DD MMM YYYY')
                                  : values?.dueDate
                                  ? moment(values?.dueDate).format(
                                      'DD MMM YYYY',
                                    )
                                  : 'Select Due date'
                              }`}
                            </Text>
                            <DateTimePickerModal
                              isVisible={isDueDatePickerVisible}
                              mode="date"
                              onConfirm={handleDueDateConfirm}
                              onCancel={hideDueDatePicker}
                              value={values.dueDate}
                              // maximumDate={new Date()}
                            />
                          </TouchableOpacity>
                        </View>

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
                          type="error"
                          visible={errors.remarks}
                          style={styles.errorText}>
                          {touched.remarks && errors.remarks}
                        </HelperText>

                        <View style={styles.createSectionStyle}>
                          <TouchableOpacity
                            style={styles.createButton}
                            onPress={handleSubmit}>
                            <Text style={styles.createButtonText}>
                              Save Changes
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </KeyboardAvoidingView>
                  </ScrollView>
                )}
              </Formik>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default DailyExpensesList;

const styles = StyleSheet.create({
  mainDiv: {flex: 1, backgroundColor: '#fff'},
  label: {
    fontWeight: '500',
    fontSize: 15,
    paddingLeft: 20,
    color: '#0D59A9',
    width: '100%',
    paddingLeft: 0,
  },
  SectionStyle: {
    width: '100%',
    paddingLeft: 0,
    paddingRight: 0,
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
    color: 'black',
  },
  inputStyleDis: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    color: 'black',
    backgroundColor: 'gray',
  },
  secDiv: {paddingBottom: 0, flex: 1},
  topSec: {
    backgroundColor: 'white',
    width: '100%',
    height: 45,
    borderRadius: 5,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
  },
  textStyle: {
    width: '90%',
    paddingLeft: 15,
  },
  overallInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  applyText: {color: 'white', fontSize: 15, fontWeight: 'bold'},
  cardStyle: {
    borderRadius: 10,
    elevation: 10,
    width: '90%',
    margin: 5,
    marginLeft: 0,
    marginRight: 0,
    backgroundColor: '#fff',
  },
  cardBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  containerView: {flex: 1},
  cardContent: {
    // width: '100%',
    alignItems: 'center',
  },
  cardLeftText: {
    padding: 7,
    paddingLeft: 15,
    fontSize: 14,
    fontWeight: 'bold',
    paddingTop: 0,
  },
  colonStyle: {padding: 7, fontSize: 15, fontWeight: 'bold', paddingTop: 0},
  cardRightText: {padding: 7.8, paddingLeft: 10, fontSize: 14, paddingTop: 0},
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
  modalViewAudio2: {
    width: '90%',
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
    paddingBottom: 20,
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    paddingLeft: 0,
    paddingTop: 0,
    paddingBottom: 5,
  },
  centeredViewAudio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'gray',
    opacity: 0.9,
  },
  noContentText: {fontSize: 16},
  noContentView: {
    height: 500,
    width: '100%',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  panSectionStyle: {
    width: '100%',
    paddingTop: 3,
    paddingBottom: 20,
  },
  dateInputStyle: {
    borderRadius: 5,
    borderWidth: 1,
    width: '100%',
    height: 45,
    padding: 10,
    flexDirection: 'row',
  },
  addressTextInput: {
    width: '100%',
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
  iconMainStyle: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    alignSelf: 'flex-end',
  },
  iconStyle: {
    backgroundColor: 'gray',
    borderRadius: 100,
    color: 'white',
  },
});
